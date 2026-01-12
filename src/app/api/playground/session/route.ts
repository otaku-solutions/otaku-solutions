import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { validateMCPServers, type MCPServerType } from "@/lib/mcp/config";
import type { LLMProvider } from "@/mastra/agents/playground-agent";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";

// Session duration: 15 minutes
const SESSION_DURATION_MS = 15 * 60 * 1000;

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

    // Check for existing active session and end it
    const existingSession = await prisma.playgroundSession.findFirst({
      where: {
        userId: session.user.id,
        endedAt: null,
        expiresAt: { gt: new Date() },
      },
    });

    if (existingSession) {
      await prisma.playgroundSession.update({
        where: { id: existingSession.id },
        data: { endedAt: new Date() },
      });

      // Log session end analytics
      await prisma.playgroundAnalytics.create({
        data: {
          sessionId: existingSession.id,
          userId: session.user.id,
          event: "session_end",
          metadata: {
            reason: "new_session_started",
            messageCount: existingSession.messageCount,
            toolCallCount: existingSession.toolCallCount,
          },
        },
      });
    }

    // Calculate expiry time
    const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

    // Create new session
    const playgroundSession = await prisma.playgroundSession.create({
      data: {
        userId: session.user.id,
        expiresAt,
        provider: "google",
        mcpServers,
        llmProvider,
        messageCount: 0,
        toolCallCount: 0,
      },
    });

    // Log session start analytics
    await prisma.playgroundAnalytics.create({
      data: {
        sessionId: playgroundSession.id,
        userId: session.user.id,
        event: "session_start",
        metadata: {
          llmProvider,
          mcpServers,
        },
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        sessionId: playgroundSession.id,
        expiresAt: expiresAt.toISOString(),
        timeRemaining: SESSION_DURATION_MS,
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

    // Get session ID from query params or find active session
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    let playgroundSession;

    if (sessionId) {
      playgroundSession = await prisma.playgroundSession.findFirst({
        where: {
          id: sessionId,
          userId: session.user.id,
        },
      });
    } else {
      // Find most recent active session
      playgroundSession = await prisma.playgroundSession.findFirst({
        where: {
          userId: session.user.id,
          endedAt: null,
          expiresAt: { gt: new Date() },
        },
        orderBy: { startedAt: "desc" },
      });
    }

    if (!playgroundSession) {
      return NextResponse.json(
        { success: false, error: "No active session found" },
        { status: 404 }
      );
    }

    // Check if session has expired
    const now = new Date();
    if (playgroundSession.expiresAt < now) {
      // Mark session as ended
      await prisma.playgroundSession.update({
        where: { id: playgroundSession.id },
        data: { endedAt: now },
      });

      // Log session expiry
      await prisma.playgroundAnalytics.create({
        data: {
          sessionId: playgroundSession.id,
          userId: session.user.id,
          event: "session_expired",
          metadata: {
            messageCount: playgroundSession.messageCount,
            toolCallCount: playgroundSession.toolCallCount,
          },
        },
      });

      return NextResponse.json(
        { success: false, error: "Session has expired" },
        { status: 410 }
      );
    }

    // Calculate time remaining
    const timeRemaining = Math.max(0, playgroundSession.expiresAt.getTime() - now.getTime());

    return NextResponse.json({
      success: true,
      data: {
        sessionId: playgroundSession.id,
        expiresAt: playgroundSession.expiresAt.toISOString(),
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

    // Get session ID from query params
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    let playgroundSession;

    if (sessionId) {
      playgroundSession = await prisma.playgroundSession.findFirst({
        where: {
          id: sessionId,
          userId: session.user.id,
          endedAt: null,
        },
      });
    } else {
      // Find active session
      playgroundSession = await prisma.playgroundSession.findFirst({
        where: {
          userId: session.user.id,
          endedAt: null,
          expiresAt: { gt: new Date() },
        },
        orderBy: { startedAt: "desc" },
      });
    }

    if (!playgroundSession) {
      return NextResponse.json(
        { success: false, error: "No active session found" },
        { status: 404 }
      );
    }

    // End the session
    const now = new Date();
    await prisma.playgroundSession.update({
      where: { id: playgroundSession.id },
      data: { endedAt: now },
    });

    // Log session end analytics
    await prisma.playgroundAnalytics.create({
      data: {
        sessionId: playgroundSession.id,
        userId: session.user.id,
        event: "session_end",
        metadata: {
          reason: "user_ended",
          messageCount: playgroundSession.messageCount,
          toolCallCount: playgroundSession.toolCallCount,
          duration: now.getTime() - playgroundSession.startedAt.getTime(),
        },
      },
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
