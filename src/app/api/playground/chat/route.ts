import { NextRequest } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import {
  createMultiAgentExecutor,
  MultiAgentExecutor,
  type LLMProvider,
  type StreamEvent,
} from "@/mastra";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Message type for AI SDK
interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

// Types for chat API
interface ChatRequest {
  message: string;
  sessionId: string;
  llmProvider?: LLMProvider;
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

    const { message, sessionId, llmProvider: requestedProvider } = body;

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

    // Validate and get playground session
    const playgroundSession = await prisma.playgroundSession.findFirst({
      where: {
        id: sessionId,
        userId: session.user.id,
        endedAt: null,
      },
      include: {
        messages: {
          orderBy: { createdAt: "asc" },
          take: 50, // Limit context window
        },
      },
    });

    if (!playgroundSession) {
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

    // Check if session has expired
    if (playgroundSession.expiresAt < new Date()) {
      // Mark session as ended
      await prisma.playgroundSession.update({
        where: { id: sessionId },
        data: { endedAt: new Date() },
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

    // Save user message to database
    await prisma.playgroundMessage.create({
      data: {
        sessionId,
        role: "user",
        content: message,
      },
    });

    // Update message count
    await prisma.playgroundSession.update({
      where: { id: sessionId },
      data: { messageCount: { increment: 1 } },
    });

    // Build message history for context
    const messageHistory: Message[] = playgroundSession.messages.map(
      (msg: { role: string; content: string }) => ({
        role: msg.role as "user" | "assistant" | "system",
        content: msg.content,
      })
    );

    // Add current message
    messageHistory.push({ role: "user", content: message });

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

          // Save assistant message to database
          if (finalResponse) {
            await prisma.playgroundMessage.create({
              data: {
                sessionId,
                role: "assistant",
                content: finalResponse,
              },
            });

            // Update session message count
            await prisma.playgroundSession.update({
              where: { id: sessionId },
              data: {
                messageCount: { increment: 1 },
              },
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
