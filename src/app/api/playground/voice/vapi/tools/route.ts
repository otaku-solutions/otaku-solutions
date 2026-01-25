/**
 * Vapi Server Webhook Handler with MCP Integration
 *
 * This endpoint receives ALL server events from Vapi including:
 * - tool-calls: Execute MCP tools using user's Google OAuth token
 * - status-update: Track call status (ringing, in-progress, ended)
 * - end-of-call-report: Get final transcript
 *
 * Tool calls are forwarded to the workspace-mcp server which handles
 * Google Workspace API integration (Calendar, Gmail, Drive, etc.)
 */

import { NextResponse } from "next/server";
import { setCallStatus } from "../call-status-store";

// VAPI sends tool calls in this format
interface VapiToolCall {
  id: string;
  // VAPI wraps the tool info in a 'function' object
  function?: {
    name: string;
    arguments?: Record<string, unknown> | string;
  };
  // Legacy format (fallback)
  name?: string;
  parameters?: Record<string, unknown>;
}

// Normalized tool call for internal use
interface ToolCall {
  id: string;
  name: string;
  parameters: Record<string, unknown>;
}

interface VapiMessage {
  type: string;
  call?: {
    id?: string;
    status?: string;
    endedReason?: string;
    metadata?: {
      googleAccessToken?: string;
    };
  };
  status?: string;
  endedReason?: string;
  toolCallList?: VapiToolCall[];
  artifact?: {
    transcript?: string;
    messages?: Array<{ role: string; content: string }>;
  };
}

interface VapiWebhookRequest {
  message: VapiMessage;
}

// MCP JSON-RPC response type
interface MCPResponse {
  jsonrpc: string;
  id: number;
  result?: {
    content?: Array<{ type: string; text?: string }>;
    isError?: boolean;
  };
  error?: {
    code: number;
    message: string;
    data?: unknown;
  };
}

/**
 * Normalize VAPI tool call to standard format
 * VAPI sends: { id, function: { name, arguments } }
 * We need: { id, name, parameters }
 */
function normalizeToolCall(vapiToolCall: VapiToolCall): ToolCall {
  // Handle VAPI's function-wrapped format
  if (vapiToolCall.function) {
    let parameters: Record<string, unknown> = {};

    // Arguments can be a string (JSON) or object
    if (typeof vapiToolCall.function.arguments === 'string') {
      try {
        parameters = JSON.parse(vapiToolCall.function.arguments);
      } catch {
        parameters = {};
      }
    } else if (vapiToolCall.function.arguments) {
      parameters = vapiToolCall.function.arguments;
    }

    return {
      id: vapiToolCall.id,
      name: vapiToolCall.function.name,
      parameters,
    };
  }

  // Legacy format fallback
  return {
    id: vapiToolCall.id,
    name: vapiToolCall.name || 'unknown',
    parameters: vapiToolCall.parameters || {},
  };
}

// Tool name mapping: VAPI tool names -> MCP tool names
// This allows backward compatibility with existing VAPI assistant configs
const TOOL_NAME_MAPPING: Record<string, string> = {
  // Calendar tools
  list_calendar_events: "get_events",
  get_event_details: "get_events",
  check_availability: "get_events",
  get_events: "get_events",
  list_calendars: "list_calendars",
  create_event: "create_event",
  // Gmail tools
  search_gmail_messages: "search_gmail_messages",
  search_emails: "search_gmail_messages",
  get_email: "get_gmail_message_content",
  get_gmail_message_content: "get_gmail_message_content",
  // Drive tools
  search_drive_files: "search_drive_files",
  list_drive_items: "list_drive_items",
};

/**
 * Call an MCP tool via direct HTTP POST (JSON-RPC format)
 * Handles both stateless mode and session-based mode
 */
async function callMCPTool(
  toolName: string,
  args: Record<string, unknown>,
  accessToken: string
): Promise<string> {
  // Try local MCP server first for development, then fall back to production
  const localMcpUrl = "http://localhost:8000/mcp";
  const productionMcpUrl = process.env.GOOGLE_WORKSPACE_MCP_URL;

  // Try local first, then production
  const urlsToTry = [localMcpUrl, productionMcpUrl].filter(Boolean) as string[];

  for (const mcpUrl of urlsToTry) {
    console.log(`[MCP] Trying server: ${mcpUrl}`);
    try {
      const result = await callMCPToolAtUrl(toolName, args, accessToken, mcpUrl);
      return result;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : String(error);
      console.log(`[MCP] Failed at ${mcpUrl}: ${errorMsg}`);
      // If it's a connection error, try next server
      if (errorMsg.includes("ECONNREFUSED") || errorMsg.includes("fetch failed") || errorMsg.includes("session")) {
        continue;
      }
      // For other errors (like auth errors), throw immediately
      throw error;
    }
  }

  throw new Error("All MCP servers unavailable");
}

/**
 * Call MCP tool at a specific URL
 * For streamable-http, we must initialize a session first (without sending a session ID),
 * then use the returned session ID for tool calls.
 */
async function callMCPToolAtUrl(
  toolName: string,
  args: Record<string, unknown>,
  accessToken: string,
  mcpUrl: string
): Promise<string> {
  console.log(`[MCP] Calling tool: ${toolName}`, { args, mcpUrl });

  // For streamable-http transport, always initialize first to get a valid session
  // The server creates the session, we don't make up session IDs
  return await callMCPToolWithInit(toolName, args, accessToken, mcpUrl);
}

/**
 * Parse SSE (Server-Sent Events) response to extract JSON data
 * MCP streamable-http returns responses in SSE format: "event: message\ndata: {...}\n\n"
 */
function parseSSEResponse(sseText: string): MCPResponse | null {
  const lines = sseText.split('\n');
  for (const line of lines) {
    if (line.startsWith('data: ')) {
      const jsonStr = line.slice(6); // Remove 'data: ' prefix
      try {
        return JSON.parse(jsonStr) as MCPResponse;
      } catch {
        console.error("[MCP] Failed to parse SSE data:", jsonStr.substring(0, 100));
      }
    }
  }
  return null;
}

/**
 * Initialize MCP session first, then call tool
 * For streamable-http transport:
 * 1. Send initialize WITHOUT session ID - server creates one
 * 2. Read session ID from response header
 * 3. Use that session ID for tool call
 *
 * Note: MCP streamable-http returns SSE format, not plain JSON
 */
async function callMCPToolWithInit(
  toolName: string,
  args: Record<string, unknown>,
  accessToken: string,
  mcpUrl: string
): Promise<string> {
  // Step 1: Initialize session - DO NOT send Mcp-Session-Id header
  // The server will create a session and return it in the response header
  console.log("[MCP] Initializing session (no session ID)...");
  const initResponse = await fetch(mcpUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      // NO Mcp-Session-Id header - server creates it
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        capabilities: {},
        clientInfo: {
          name: "otaku-vapi-webhook",
          version: "1.0.0",
        },
      },
    }),
  });

  if (!initResponse.ok) {
    const errorText = await initResponse.text();
    console.error("[MCP] Initialize failed:", errorText);
    throw new Error(`MCP initialization failed: ${errorText}`);
  }

  // Get session ID from response header - server MUST provide it
  const sessionId = initResponse.headers.get("Mcp-Session-Id");

  // Consume the init response body (SSE format)
  const initResponseText = await initResponse.text();
  // Parse to validate response (we don't use the init data, just need the session)
  parseSSEResponse(initResponseText);

  if (!sessionId) {
    console.log("[MCP] No session ID in response headers (may be stateless mode)");
    console.log("[MCP] Init response:", initResponseText.substring(0, 200));
  } else {
    console.log("[MCP] Session initialized:", sessionId);
  }

  // Step 2: Call the tool with the session ID (if we have one)
  const toolHeaders: Record<string, string> = {
    Authorization: `Bearer ${accessToken}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
  };
  if (sessionId) {
    toolHeaders["Mcp-Session-Id"] = sessionId;
  }

  const toolResponse = await fetch(mcpUrl, {
    method: "POST",
    headers: toolHeaders,
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: {
        name: toolName,
        arguments: args,
      },
    }),
  });

  if (!toolResponse.ok) {
    const errorText = await toolResponse.text();
    console.error("[MCP] Tool call failed after init:", errorText);
    throw new Error(`MCP tool call failed: ${errorText}`);
  }

  // Parse SSE response (MCP streamable-http returns SSE format)
  const toolResponseText = await toolResponse.text();
  const data = parseSSEResponse(toolResponseText);

  if (!data) {
    console.error("[MCP] Failed to parse tool response:", toolResponseText.substring(0, 200));
    throw new Error("Failed to parse MCP response");
  }

  if (data.error) {
    throw new Error(data.error.message || "MCP tool execution failed");
  }

  if (data.result?.content) {
    const textContent = data.result.content.find((c) => c.type === "text");
    if (textContent?.text) {
      return textContent.text;
    }
  }

  return JSON.stringify(data.result || {});
}

/**
 * Map VAPI tool parameters to MCP tool parameters
 * Handles differences in parameter naming between VAPI and MCP
 */
function mapToolParameters(
  vapiToolName: string,
  params: Record<string, unknown>
): Record<string, unknown> {
  switch (vapiToolName) {
    case "list_calendar_events":
    case "get_events":
      // Map VAPI parameter names to MCP parameter names
      return {
        calendar_id: params.calendar_id || "primary",
        time_min: params.timeMin || params.time_min,
        time_max: params.timeMax || params.time_max,
        max_results: params.maxResults || params.max_results || 10,
      };

    case "check_availability": {
      // Convert availability check to get_events with date range
      const { date, startTime, endTime } = params as {
        date?: string;
        startTime?: string;
        endTime?: string;
      };
      if (!date) {
        return params;
      }
      const timeMin = startTime
        ? new Date(`${date}T${startTime}:00`).toISOString()
        : new Date(`${date}T00:00:00`).toISOString();
      const timeMax = endTime
        ? new Date(`${date}T${endTime}:00`).toISOString()
        : new Date(`${date}T23:59:59`).toISOString();
      return {
        calendar_id: "primary",
        time_min: timeMin,
        time_max: timeMax,
        max_results: 50,
      };
    }

    case "get_event_details": {
      // For single event, we could use get_events with event ID filter
      // or this might need a different MCP tool
      return {
        calendar_id: params.calendar_id || "primary",
        event_id: params.eventId || params.event_id,
      };
    }

    case "search_gmail_messages":
    case "search_emails":
      return {
        query: params.query,
        page_size: params.maxResults || params.max_results || 10,
      };

    case "create_event":
      return {
        calendar_id: params.calendar_id || "primary",
        summary: params.summary,
        start_time: params.start_time,
        end_time: params.end_time,
        description: params.description,
        location: params.location,
      };

    default:
      // Pass through as-is
      return params;
  }
}

/**
 * Format MCP result for voice-friendly output
 */
function formatResultForVoice(
  toolName: string,
  result: string
): string {
  try {
    // Try to parse as JSON and format for voice
    const data = JSON.parse(result);

    // Handle calendar events
    if (Array.isArray(data) && data[0]?.summary !== undefined) {
      if (data.length === 0) {
        return "You have no events in the specified time range.";
      }
      const eventSummary = data
        .slice(0, 5) // Limit to 5 events for voice
        .map((e: { summary?: string; start?: { dateTime?: string } }) => {
          const title = e.summary || "Untitled Event";
          if (e.start?.dateTime) {
            const time = new Date(e.start.dateTime).toLocaleTimeString("en-US", {
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
            });
            return `${title} at ${time}`;
          }
          return title;
        })
        .join(", ");
      return `You have ${data.length} event${data.length > 1 ? "s" : ""}: ${eventSummary}`;
    }

    // Handle Gmail messages
    if (Array.isArray(data) && data[0]?.subject !== undefined) {
      if (data.length === 0) {
        return "No emails found matching your search.";
      }
      const emailSummary = data
        .slice(0, 3) // Limit to 3 emails for voice
        .map((e: { subject?: string; from?: string }) => {
          const subject = e.subject || "No subject";
          const from = e.from || "Unknown sender";
          return `"${subject}" from ${from}`;
        })
        .join("; ");
      return `Found ${data.length} email${data.length > 1 ? "s" : ""}: ${emailSummary}`;
    }

    // Handle created event response
    if (data.summary && (data.start || data.htmlLink)) {
      const title = data.summary;
      let timeInfo = "";
      if (data.start?.dateTime) {
        const startDate = new Date(data.start.dateTime);
        timeInfo = ` for ${startDate.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })} at ${startDate.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        })}`;
      }
      return `I've created the event "${title}"${timeInfo}.`;
    }

    // Default: return as JSON string
    return result;
  } catch {
    // Not JSON, return as-is
    return result;
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as VapiWebhookRequest;
    const { message } = body;
    const callId = message.call?.id;

    console.log(`[VAPI] Event: ${message.type}${callId ? ` for call ${callId}` : ""}`);

    // Handle different event types
    switch (message.type) {
      case "tool-calls":
        return handleToolCalls(message);

      case "status-update":
        if (callId) {
          const status = message.status || message.call?.status;
          if (status) {
            setCallStatus(callId, {
              status: status as "queued" | "ringing" | "in-progress" | "forwarding" | "ended",
              endedReason: message.endedReason || message.call?.endedReason,
            });
            console.log(`[VAPI] Call ${callId} status: ${status}`);
          }
        }
        return NextResponse.json({ received: true });

      case "end-of-call-report":
        if (callId) {
          const transcript = message.artifact?.transcript;
          setCallStatus(callId, {
            status: "ended",
            endedReason: message.endedReason || message.call?.endedReason,
            transcript,
          });
          console.log(`[VAPI] Call ${callId} ended, transcript length: ${transcript?.length || 0}`);
        }
        return NextResponse.json({ received: true });

      case "hang":
      case "speech-update":
      case "transcript":
      case "conversation-update":
      case "model-output":
        // Informational events - acknowledge but no action needed
        return NextResponse.json({ received: true });

      default:
        console.log(`[VAPI] Unhandled event type: ${message.type}`);
        return NextResponse.json({ received: true });
    }
  } catch (error) {
    console.error("[VAPI] Request processing failed:", error);
    return NextResponse.json(
      { error: "Failed to process webhook" },
      { status: 500 }
    );
  }
}

/**
 * Handle tool-calls event type using MCP
 */
async function handleToolCalls(message: VapiMessage) {
  const rawToolCalls = message.toolCallList || [];

  // Normalize VAPI tool calls to standard format
  const toolCalls = rawToolCalls.map(normalizeToolCall);

  // VAPI sends metadata under message.call.assistant.metadata (not message.call.metadata)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const assistant = (message.call as any)?.assistant;
  const assistantMetadata = assistant?.metadata || {};
  const googleAccessToken = assistantMetadata.googleAccessToken;

  // Debug logging
  console.log("[VAPI Tools] Token present:", !!googleAccessToken);
  console.log("[VAPI Tools] Raw tool calls:", JSON.stringify(rawToolCalls, null, 2));
  console.log(
    `[VAPI Tools] Normalized ${toolCalls.length} tool call(s):`,
    toolCalls.map((tc) => tc.name)
  );

  if (!googleAccessToken) {
    console.error("[VAPI Tools] No Google access token provided");
    return NextResponse.json({
      results: toolCalls.map((tc) => ({
        toolCallId: tc.id,
        result:
          "Error: Unable to access your Google services. Please sign out and sign back in to refresh your permissions.",
      })),
    });
  }

  // Process each tool call via MCP
  const results = await Promise.all(
    toolCalls.map(async (toolCall) => {
      const { id, name, parameters } = toolCall;

      try {
        // Map VAPI tool name to MCP tool name
        const mcpToolName = TOOL_NAME_MAPPING[name] || name;

        // Map parameters to MCP format
        const mcpParams = mapToolParameters(name, parameters);

        console.log(`[VAPI Tools] Executing ${name} -> MCP:${mcpToolName}`, mcpParams);

        // Call MCP tool
        const result = await callMCPTool(mcpToolName, mcpParams, googleAccessToken);

        // Format result for voice output
        const formattedResult = formatResultForVoice(mcpToolName, result);

        console.log(`[VAPI Tools] ${name} completed successfully`);
        return { toolCallId: id, result: formattedResult };
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error occurred";
        console.error(`[VAPI Tools] ${name} failed:`, errorMessage);

        // Provide user-friendly error messages for voice
        let userMessage = "I encountered an error accessing that information.";
        if (errorMessage.includes("401") || errorMessage.includes("unauthorized")) {
          userMessage = "Your session has expired. Please sign out and sign back in.";
        } else if (errorMessage.includes("404") || errorMessage.includes("not found")) {
          userMessage = "I couldn't find that information.";
        } else if (errorMessage.includes("rate") || errorMessage.includes("limit")) {
          userMessage = "I'm getting too many requests. Please try again in a moment.";
        }

        return { toolCallId: id, result: `Error: ${userMessage}` };
      }
    })
  );

  return NextResponse.json({ results });
}
