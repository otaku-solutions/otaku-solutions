import { NextRequest } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { auth } from "@/auth";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import {
  createMultiAgentExecutor,
  MultiAgentExecutor,
  initializeMastraStorage,
  type LLMProvider,
  type StreamEvent,
  type Message,
} from "@/mastra";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Convex client singleton
let convexClient: ConvexHttpClient | null = null;

function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}

// Initialize Mastra storage on first request (creates mastra_* tables)
let mastraStorageInitialized = false;
async function ensureMastraStorage() {
  if (!mastraStorageInitialized) {
    await initializeMastraStorage();
    mastraStorageInitialized = true;
  }
}

// Attachment metadata from client
interface AttachmentMeta {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  sendToAI: boolean;
}

// Content part types for multimodal messages
interface TextPart {
  type: "text";
  text: string;
}

interface ImagePart {
  type: "image";
  image: Buffer;
  mimeType?: string;
}

type ContentPart = TextPart | ImagePart;

// Types for chat API
interface ChatRequest {
  message: string;
  sessionId: string;
  llmProvider?: LLMProvider;
  attachments?: AttachmentMeta[];
}

// SSE Event type (compatible with StreamEvent from executor)
interface SSEEvent {
  type: "text" | "tool_call" | "tool_result" | "error" | "done" | "agent_handoff";
  content?: string;
  toolName?: string;
  toolCallId?: string;
  args?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  agentId?: string;
  agentName?: string;
}

/**
 * Convert executor StreamEvent to SSE event
 */
function streamEventToSSE(event: StreamEvent): SSEEvent {
  switch (event.type) {
    case "text":
      return { type: "text", content: event.content };
    case "tool_call":
      return {
        type: "tool_call",
        toolName: event.toolName,
        toolCallId: event.toolCallId,
        args: event.args,
      };
    case "tool_result":
      return {
        type: "tool_result",
        toolName: event.toolName,
        toolCallId: event.toolCallId,
        result: event.result,
      };
    case "error":
      return { type: "error", error: event.error };
    case "done":
      return { type: "done" };
    case "agent_handoff":
      return {
        type: "agent_handoff",
        agentId: event.toAgent,
        agentName: event.toAgent.charAt(0).toUpperCase() + event.toAgent.slice(1) + " Agent",
      };
    default:
      return { type: "error", error: "Unknown event type" };
  }
}

/**
 * Encode a stream event as SSE data
 */
function encodeSSE(event: SSEEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`;
}

/**
 * POST /api/playground/chat
 * Stream chat messages with multi-agent AI system using MCP tools
 */
export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return new Response(
        encodeSSE({ type: "error", error: "Unauthorized. Please sign in." }),
        {
          status: 401,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Initialize Mastra storage (creates mastra_* tables if needed)
    await ensureMastraStorage();

    // Check rate limit
    const rateLimitResult = checkRateLimit(
      `chat:${session.user.id}`,
      RATE_LIMITS.chat
    );
    if (!rateLimitResult.allowed) {
      return new Response(
        encodeSSE({
          type: "error",
          error: "Rate limit exceeded. Please wait before sending more messages.",
        }),
        {
          status: 429,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          },
        }
      );
    }

    // Check for access token
    if (!session.accessToken) {
      return new Response(
        encodeSSE({
          type: "error",
          error: "No access token available. Please re-authenticate.",
        }),
        {
          status: 401,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Parse request body
    let body: ChatRequest;
    try {
      body = await request.json();
    } catch {
      return new Response(
        encodeSSE({ type: "error", error: "Invalid request body" }),
        {
          status: 400,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    const { message, sessionId, llmProvider: requestedProvider, attachments } = body;

    if (!message || !sessionId) {
      return new Response(
        encodeSSE({
          type: "error",
          error: "Missing required fields: message and sessionId",
        }),
        {
          status: 400,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    const client = getConvexClient();

    // Get playground session from Convex
    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    if (!playgroundSession) {
      return new Response(
        encodeSSE({ type: "error", error: "Session not found" }),
        {
          status: 404,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Verify ownership
    if (playgroundSession.userId !== session.user.id) {
      return new Response(
        encodeSSE({ type: "error", error: "Session not found or has ended" }),
        {
          status: 404,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Check if session has ended
    if (playgroundSession.endedAt !== undefined) {
      return new Response(
        encodeSSE({ type: "error", error: "Session has ended" }),
        {
          status: 410,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Check if session has expired
    const now = Date.now();
    if (playgroundSession.expiresAt < now) {
      // Mark session as ended
      await client.mutation(api.playgroundSessions.endSession, {
        sessionId: sessionId as Id<"playgroundSessions">,
        reason: "expired",
      });

      return new Response(
        encodeSSE({
          type: "error",
          error: "Session has expired. Please start a new session.",
        }),
        {
          status: 410,
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }
      );
    }

    // Determine LLM provider (use request override or session default)
    const llmProvider: LLMProvider =
      requestedProvider ||
      (playgroundSession.llmProvider as LLMProvider) ||
      "openai";

    // Save user message to Convex
    await client.mutation(api.playgroundMessages.createUserMessage, {
      sessionId: sessionId as Id<"playgroundSessions">,
      content: message,
    });

    // Get message history from Convex
    const messages = await client.query(api.playgroundMessages.getMessages, {
      sessionId: sessionId as Id<"playgroundSessions">,
      limit: 50, // Limit context window
    });

    // Build message history for context (exclude the just-added user message)
    const messageHistory: Message[] = messages.slice(0, -1).map(
      (msg: { role: string; content: string }) => ({
        role: msg.role as "user" | "assistant" | "system",
        content: msg.content,
      })
    );

    // Process attachments if any are marked to send to AI
    // Build multimodal content for the current message
    let currentMessageContent: string | ContentPart[] = message;

    if (attachments && attachments.length > 0) {
      const aiAttachments = attachments.filter((a) => a.sendToAI);

      if (aiAttachments.length > 0) {
        // Build multimodal content parts
        const contentParts: ContentPart[] = [{ type: "text", text: message }];
        const textAttachments: string[] = [];

        // Fetch attachment data from Convex storage
        for (const att of aiAttachments) {
          try {
            // Get attachment metadata from Convex
            const attachment = await client.query(api.playgroundAttachments.getAttachment, {
              attachmentId: att.id as Id<"playgroundAttachments">,
            });

            if (!attachment || !attachment.storageId) continue;

            // Get file content as base64 using Convex action
            const fileData = await client.action(api.playgroundAttachments.getFileAsBase64, {
              storageId: attachment.storageId,
            });

            const dataBuffer = Buffer.from(fileData.base64, "base64");

            if (attachment.mimeType.startsWith("text/") ||
                attachment.mimeType === "application/json" ||
                attachment.mimeType === "application/xml") {
              // Text-based files: include content in text part
              const textContent = dataBuffer.toString("utf-8");
              textAttachments.push(
                `[Attached file: ${attachment.filename}]\n\`\`\`\n${textContent}\n\`\`\``
              );
            } else if (attachment.mimeType.startsWith("image/")) {
              // Images: include as proper image parts for vision models
              contentParts.push({
                type: "image",
                image: dataBuffer,
                mimeType: attachment.mimeType,
              });
            } else {
              // Other files: include metadata only in text
              textAttachments.push(
                `[Attached file: ${attachment.filename}, type: ${attachment.mimeType}, size: ${attachment.size} bytes]`
              );
            }
          } catch (error) {
            console.error(`Error fetching attachment ${att.id}:`, error);
            textAttachments.push(
              `[Attached file: ${att.filename} - failed to load]`
            );
          }
        }

        // If there are text attachments, append them to the first text part
        if (textAttachments.length > 0) {
          contentParts[0] = {
            type: "text",
            text: `${message}\n\n--- Attachments ---\n${textAttachments.join("\n\n")}`,
          };
        }

        // If we have image parts, use multimodal content; otherwise use simple string
        const hasImageParts = contentParts.some((p) => p.type === "image");
        const firstPart = contentParts[0];
        currentMessageContent = hasImageParts
          ? contentParts
          : (firstPart.type === "text" ? firstPart.text : message);
      }
    }

    // Add current message with attachments (multimodal or text)
    messageHistory.push({ role: "user", content: currentMessageContent });

    // Get MCP server URL
    const mcpServerUrl =
      process.env.GOOGLE_WORKSPACE_MCP_URL ||
      "http://localhost:8080/mcp";

    // Create streaming response
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        let executor: MultiAgentExecutor | null = null;
        try {
          // Create and initialize the multi-agent executor
          executor = await createMultiAgentExecutor({
            accessToken: session.accessToken!,
            llmProvider,
            mcpServerUrl,
            userEmail: session.user?.email || undefined,
          });

          console.log("Multi-agent executor initialized");

          let fullText = "";

          // Execute the multi-agent flow
          const response = await executor.execute(
            messageHistory,
            (event: StreamEvent) => {
              // Convert and send stream event as SSE
              const sseEvent = streamEventToSSE(event);
              controller.enqueue(encoder.encode(encodeSSE(sseEvent)));

              // Track full text for database storage
              if (event.type === "text") {
                fullText += event.content;
              }
            }
          );

          // Use response from executor if available, otherwise use tracked text
          const finalResponse = response || fullText;

          // Save assistant message to Convex
          if (finalResponse) {
            await client.mutation(api.playgroundMessages.createAssistantMessage, {
              sessionId: sessionId as Id<"playgroundSessions">,
              content: finalResponse,
            });
          }

          controller.close();

          // Cleanup executor
          if (executor) {
            await executor.cleanup();
          }
        } catch (error) {
          console.error("Error in chat stream:", error);
          const errorMessage =
            error instanceof Error ? error.message : "An error occurred";
          controller.enqueue(
            encoder.encode(encodeSSE({ type: "error", error: errorMessage }))
          );
          controller.close();

          // Cleanup executor on error
          if (executor) {
            await executor.cleanup();
          }
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("Error in chat API:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An error occurred";

    return new Response(encodeSSE({ type: "error", error: errorMessage }), {
      status: 500,
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  }
}
