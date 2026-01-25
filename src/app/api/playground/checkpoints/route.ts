import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { auth } from "@/auth";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";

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
interface CheckpointData {
  id: string;
  title: string;
  messageIndex: number;
  messageCount: number;
  provider: string;
  isAutoSaved: boolean;
  createdAt: string;
}

interface CheckpointResponse {
  success: boolean;
  checkpoint?: CheckpointData;
  checkpoints?: CheckpointData[];
  error?: string;
}

interface CreateCheckpointRequest {
  sessionId: string;
  title: string;
  messageIndex: number;
  messageCount: number;
  provider: string;
  isAutoSaved?: boolean;
}

/**
 * POST /api/playground/checkpoints
 * Create a new checkpoint
 */
export async function POST(request: NextRequest): Promise<NextResponse<CheckpointResponse>> {
  try {
    // Verify authentication
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    // Parse request body
    const body: CreateCheckpointRequest = await request.json();

    // Validate required fields
    if (!body.sessionId || !body.title || body.messageIndex === undefined || body.messageCount === undefined || !body.provider) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: sessionId, title, messageIndex, messageCount, provider" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Verify the session belongs to the user
    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: body.sessionId as Id<"playgroundSessions">,
    });

    if (!playgroundSession || playgroundSession.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: "Session not found or access denied" },
        { status: 404 }
      );
    }

    // Create the checkpoint
    const checkpointId = await client.mutation(api.playgroundCheckpoints.createCheckpoint, {
      sessionId: body.sessionId as Id<"playgroundSessions">,
      title: body.title,
      messageIndex: body.messageIndex,
      messageCount: body.messageCount,
      provider: body.provider,
      isAutoSaved: body.isAutoSaved,
    });

    // Get the created checkpoint
    const checkpoint = await client.query(api.playgroundCheckpoints.getCheckpoint, {
      checkpointId,
    });

    if (!checkpoint) {
      return NextResponse.json(
        { success: false, error: "Failed to retrieve created checkpoint" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      checkpoint: {
        id: checkpoint._id,
        title: checkpoint.title,
        messageIndex: checkpoint.messageIndex,
        messageCount: checkpoint.messageCount,
        provider: checkpoint.provider,
        isAutoSaved: checkpoint.isAutoSaved,
        createdAt: new Date(checkpoint.createdAt).toISOString(),
      },
    });
  } catch (error) {
    console.error("Error creating checkpoint:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create checkpoint" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/playground/checkpoints
 * List checkpoints for a session
 */
export async function GET(request: NextRequest): Promise<NextResponse<CheckpointResponse>> {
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

    if (!sessionId) {
      return NextResponse.json(
        { success: false, error: "Missing sessionId query parameter" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Verify the session belongs to the user
    const playgroundSession = await client.query(api.playgroundSessions.getSession, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    if (!playgroundSession || playgroundSession.userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: "Session not found or access denied" },
        { status: 404 }
      );
    }

    // Get checkpoints for the session
    const checkpoints = await client.query(api.playgroundCheckpoints.getCheckpoints, {
      sessionId: sessionId as Id<"playgroundSessions">,
    });

    return NextResponse.json({
      success: true,
      checkpoints: checkpoints.map((cp) => ({
        id: cp._id,
        title: cp.title,
        messageIndex: cp.messageIndex,
        messageCount: cp.messageCount,
        provider: cp.provider,
        isAutoSaved: cp.isAutoSaved,
        createdAt: new Date(cp.createdAt).toISOString(),
      })),
    });
  } catch (error) {
    console.error("Error listing checkpoints:", error);
    return NextResponse.json(
      { success: false, error: "Failed to list checkpoints" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/playground/checkpoints
 * Delete a checkpoint by ID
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

    // Get checkpoint ID from query params
    const searchParams = request.nextUrl.searchParams;
    const checkpointId = searchParams.get("id");

    if (!checkpointId) {
      return NextResponse.json(
        { success: false, error: "Missing checkpoint ID query parameter" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Delete the checkpoint (mutation handles ownership verification)
    try {
      await client.mutation(api.playgroundCheckpoints.deleteCheckpoint, {
        checkpointId: checkpointId as Id<"playgroundCheckpoints">,
        userId: session.user.id,
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      if (errorMessage.includes("not found")) {
        return NextResponse.json(
          { success: false, error: "Checkpoint not found" },
          { status: 404 }
        );
      }
      if (errorMessage.includes("Not authorized")) {
        return NextResponse.json(
          { success: false, error: "Access denied" },
          { status: 403 }
        );
      }
      throw error;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting checkpoint:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete checkpoint" },
      { status: 500 }
    );
  }
}
