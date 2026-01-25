import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { auth } from "@/auth";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import { validateMCPServers, type MCPServerType } from "@/lib/mcp/config";
import type { LLMProvider } from "@/mastra/agents/playground-agent";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Session duration: 15 minutes
const SESSION_DURATION_MS = 15 * 60 * 1000;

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

// Types for API responses
interface SessionResponse {
  success: boolean;
  data?: {
    sessionId: string;
    expiresAt: string;
    timeRemaining: number;
    llmProvider: LLMProvider;
    mcpServers: string[];
    messageCount: number;
    toolCallCount: number;
  };
  error?: string;
}

interface CreateSessionRequest {
  llmProvider?: LLMProvider;
  mcpServers?: MCPServerType[];
}

/**
 * POST /api/playground/session
 * Create a new playground session
 */
export async function POST(request: NextRequest): Promise<NextResponse<SessionResponse>> {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    // Check rate limit
    const rateLimitResult = checkRateLimit(
      `session:${session.user.id}`,
      RATE_LIMITS.session
    );
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { success: false, error: "Rate limit exceeded. Please wait before creating new sessions." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          },
        }
      );
    }

    // Check for access token
    if (!session.accessToken) {
      return NextResponse.json(
        { success: false, error: "No access token available. Please re-authenticate." },
        { status: 401 }
      );
    }

    // Parse request body
    let body: CreateSessionRequest = {};
    try {
      body = await request.json();
    } catch {
      // Default values if no body provided
    }

    const llmProvider: LLMProvider = body.llmProvider || "openai";
    const mcpServers = validateMCPServers(body.mcpServers || ["gmail", "drive", "docs"]);

    // Validate LLM provider
    if (llmProvider !== "openai" && llmProvider !== "anthropic") {
      return NextResponse.json(
        { success: false, error: "Invalid LLM provider. Use 'openai' or 'anthropic'." },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Create session using Convex mutation
    // The mutation handles ending existing sessions automatically
    const result = await client.mutation(api.playgroundSessions.createSession, {
      userId: session.user.id as Id<"users">,
      provider: "google",
      llmProvider,
      mcpServers,
    });

    const expiresAt = new Date(result.expiresAt);

    return NextResponse.json({
      success: true,
      data: {
        sessionId: result.sessionId,
        expiresAt: expiresAt.toISOString(),
        timeRemaining: result.timeRemaining,
        llmProvider,
        mcpServers,
        messageCount: 0,
        toolCallCount: 0,
      },
    });
  } catch (error) {
    console.error("Error creating playground session:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create session" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/playground/session
 * Get current session status
 */
export async function GET(request: NextRequest): Promise<NextResponse<SessionResponse>> {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const client = getConvexClient();

    // Get session ID from query params or find active session
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    let playgroundSession;

    if (sessionId) {
      playgroundSession = await client.query(api.playgroundSessions.getSession, {
        sessionId: sessionId as Id<"playgroundSessions">,
      });

      // Verify ownership
      if (playgroundSession && playgroundSession.userId !== session.user.id) {
        playgroundSession = null;
      }
    } else {
      // Find most recent active session
      playgroundSession = await client.query(api.playgroundSessions.getActiveSession, {
        userId: session.user.id as Id<"users">,
      });
    }

    if (!playgroundSession) {
      return NextResponse.json(
        { success: false, error: "No active session found" },
        { status: 404 }
      );
    }

    // Check if session has expired
    const now = Date.now();
    if (playgroundSession.expiresAt < now) {
      // Mark session as ended
      await client.mutation(api.playgroundSessions.endSession, {
        sessionId: playgroundSession._id,
        reason: "expired",
      });

      return NextResponse.json(
        { success: false, error: "Session has expired" },
        { status: 410 }
      );
    }

    // Check if session was already ended
    if (playgroundSession.endedAt !== undefined) {
      return NextResponse.json(
        { success: false, error: "Session has ended" },
        { status: 410 }
      );
    }

    // Calculate time remaining
    const timeRemaining = Math.max(0, playgroundSession.expiresAt - now);

    return NextResponse.json({
      success: true,
      data: {
        sessionId: playgroundSession._id,
        expiresAt: new Date(playgroundSession.expiresAt).toISOString(),
        timeRemaining,
        llmProvider: playgroundSession.llmProvider as LLMProvider,
        mcpServers: playgroundSession.mcpServers,
        messageCount: playgroundSession.messageCount,
        toolCallCount: playgroundSession.toolCallCount,
      },
    });
  } catch (error) {
    console.error("Error getting playground session:", error);
    return NextResponse.json(
      { success: false, error: "Failed to get session status" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/playground/session
 * End the current session
 */
export async function DELETE(request: NextRequest): Promise<NextResponse<{ success: boolean; error?: string }>> {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const client = getConvexClient();

    // Get session ID from query params
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    let playgroundSession;

    if (sessionId) {
      playgroundSession = await client.query(api.playgroundSessions.getSession, {
        sessionId: sessionId as Id<"playgroundSessions">,
      });

      // Verify ownership and not ended
      if (playgroundSession &&
          (playgroundSession.userId !== session.user.id || playgroundSession.endedAt !== undefined)) {
        playgroundSession = null;
      }
    } else {
      // Find active session
      playgroundSession = await client.query(api.playgroundSessions.getActiveSession, {
        userId: session.user.id as Id<"users">,
      });
    }

    if (!playgroundSession) {
      return NextResponse.json(
        { success: false, error: "No active session found" },
        { status: 404 }
      );
    }

    // End the session
    await client.mutation(api.playgroundSessions.endSession, {
      sessionId: playgroundSession._id,
      reason: "user_ended",
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error ending playground session:", error);
    return NextResponse.json(
      { success: false, error: "Failed to end session" },
      { status: 500 }
    );
  }
}
