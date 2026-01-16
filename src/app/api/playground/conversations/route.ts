import { NextRequest, NextResponse } from "next/server";
import {
  getUserConversations,
  createConversation,
} from "@/lib/conversation-storage";

/**
 * GET /api/playground/conversations
 * Retrieves all conversations for a specific user
 *
 * Query Parameters:
 * - userId: string (required) - The user's unique identifier
 *
 * Returns:
 * - 200: Array of conversations sorted by updatedAt (most recent first)
 * - 400: Missing userId parameter
 * - 500: Internal server error
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "Missing userId parameter" },
        { status: 400 }
      );
    }

    const conversations = getUserConversations(userId);

    return NextResponse.json({
      conversations,
      count: conversations.length,
    });
  } catch (error) {
    console.error("Error fetching conversations:", error);
    return NextResponse.json(
      { error: "Failed to fetch conversations" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/playground/conversations
 * Creates a new conversation for a user
 *
 * Request Body:
 * - userId: string (required) - The user's unique identifier
 * - title?: string - The conversation title (defaults to "New Conversation")
 * - sessionId: string (required) - The session ID associated with this conversation
 * - lastMessage?: string - The last message in the conversation
 * - messageCount?: number - Number of messages in the conversation
 *
 * Returns:
 * - 201: The newly created conversation
 * - 400: Missing required fields (userId or sessionId)
 * - 500: Internal server error
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, title, sessionId, lastMessage, messageCount } = body;

    // Validate required fields
    if (!userId) {
      return NextResponse.json(
        { error: "Missing required field: userId" },
        { status: 400 }
      );
    }

    if (!sessionId) {
      return NextResponse.json(
        { error: "Missing required field: sessionId" },
        { status: 400 }
      );
    }

    // Create the conversation
    const conversation = createConversation(userId, {
      title,
      sessionId,
      lastMessage,
      messageCount,
    });

    return NextResponse.json(
      {
        conversation,
        message: "Conversation created successfully",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating conversation:", error);
    return NextResponse.json(
      { error: "Failed to create conversation" },
      { status: 500 }
    );
  }
}
