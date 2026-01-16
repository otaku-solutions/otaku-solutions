import { NextRequest, NextResponse } from "next/server";

/**
 * Represents a feedback entry for a message
 */
export interface FeedbackEntry {
  id: string;
  messageId: string;
  sessionId: string;
  vote: "up" | "down";
  timestamp: Date;
  userId?: string;
}

/**
 * In-memory storage for feedback entries
 * Key: sessionId, Value: array of feedback entries
 */
const feedbackMap = new Map<string, FeedbackEntry[]>();

/**
 * Generates a simple unique ID for feedback entries
 */
function generateFeedbackId(): string {
  return `feedback_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * POST /api/playground/feedback
 * Records a message vote (upvote or downvote)
 *
 * Request Body:
 * - messageId: string (required) - The message's unique identifier
 * - sessionId: string (required) - The session ID associated with the message
 * - vote: 'up' | 'down' (required) - The vote type
 * - userId?: string - Optional user identifier
 *
 * Returns:
 * - 201: Feedback recorded successfully
 * - 400: Missing required fields or invalid vote type
 * - 500: Internal server error
 *
 * Note: For MVP, this stores feedback in-memory for logging and analytics.
 * Future enhancement: Persist to database and use for model fine-tuning.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messageId, sessionId, vote, userId } = body;

    // Validate required fields
    if (!messageId) {
      return NextResponse.json(
        { error: "Missing required field: messageId" },
        { status: 400 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: "Missing required field: sessionId" },
        { status: 400 }
      );
    }

    if (!vote || (vote !== "up" && vote !== "down")) {
      return NextResponse.json(
        { error: "Invalid vote type. Must be 'up' or 'down'" },
        { status: 400 }
      );
    }

    // Create feedback entry
    const feedbackEntry: FeedbackEntry = {
      id: generateFeedbackId(),
      messageId,
      sessionId,
      vote,
      timestamp: new Date(),
      userId,
    };

    // Store feedback in map
    const sessionFeedback = feedbackMap.get(sessionId) || [];
    sessionFeedback.push(feedbackEntry);
    feedbackMap.set(sessionId, sessionFeedback);

    // Log feedback for monitoring (useful for development)
    console.log("[Feedback Recorded]", {
      messageId,
      sessionId,
      vote,
      timestamp: feedbackEntry.timestamp.toISOString(),
    });

    return NextResponse.json(
      {
        success: true,
        feedback: feedbackEntry,
        message: "Feedback recorded successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error recording feedback:", error);
    return NextResponse.json(
      { error: "Failed to record feedback" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/playground/feedback
 * Retrieves feedback entries for a specific session (for analytics/debugging)
 *
 * Query Parameters:
 * - sessionId: string (required) - The session ID to retrieve feedback for
 *
 * Returns:
 * - 200: Array of feedback entries for the session
 * - 400: Missing sessionId parameter
 * - 500: Internal server error
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json(
        { error: "Missing sessionId parameter" },
        { status: 400 }
      );
    }

    const sessionFeedback = feedbackMap.get(sessionId) || [];

    return NextResponse.json({
      feedback: sessionFeedback,
      count: sessionFeedback.length,
    });
  } catch (error) {
    console.error("Error fetching feedback:", error);
    return NextResponse.json(
      { error: "Failed to fetch feedback" },
      { status: 500 }
    );
  }
}

/**
 * Utility function to clear all feedback (for testing/development)
 * Not exposed as an API endpoint for security reasons
 */
export function clearAllFeedback(): void {
  feedbackMap.clear();
}

/**
 * Utility function to get feedback statistics (for future analytics)
 */
export function getFeedbackStats(sessionId?: string): {
  upvotes: number;
  downvotes: number;
  total: number;
} {
  let allFeedback: FeedbackEntry[] = [];

  if (sessionId) {
    allFeedback = feedbackMap.get(sessionId) || [];
  } else {
    // Aggregate all feedback across all sessions
    const allFeedbackArrays = Array.from(feedbackMap.values());
    for (const feedback of allFeedbackArrays) {
      allFeedback.push(...feedback);
    }
  }

  const upvotes = allFeedback.filter((f) => f.vote === "up").length;
  const downvotes = allFeedback.filter((f) => f.vote === "down").length;

  return {
    upvotes,
    downvotes,
    total: allFeedback.length,
  };
}
