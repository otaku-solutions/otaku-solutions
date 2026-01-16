import { NextRequest, NextResponse } from "next/server";
import {
  getConversation,
  updateConversation,
  deleteConversation,
} from "@/lib/conversation-storage";

/**
 * PATCH /api/playground/conversations/[id]
 * Updates an existing conversation
 *
 * Path Parameters:
 * - id: string (required) - The conversation's unique identifier
 *
 * Request Body (all fields optional):
 * - title?: string - Update the conversation title
 * - lastMessage?: string - Update the last message preview
 * - messageCount?: number - Update the message count
 * - sessionId?: string - Update the associated session ID
 *
 * Returns:
 * - 200: The updated conversation
 * - 404: Conversation not found
 * - 500: Internal server error
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Verify conversation exists
    const existingConversation = getConversation(id);
    if (!existingConversation) {
      return NextResponse.json(
        { error: "Conversation not found" },
        { status: 404 }
      );
    }

    // Parse update data
    const body = await request.json();
    const { title, lastMessage, messageCount, sessionId } = body;

    // Update the conversation
    const updatedConversation = updateConversation(id, {
      title,
      lastMessage,
      messageCount,
      sessionId,
    });

    if (!updatedConversation) {
      return NextResponse.json(
        { error: "Failed to update conversation" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      conversation: updatedConversation,
      message: "Conversation updated successfully",
    });
  } catch (error) {
    console.error("Error updating conversation:", error);
    return NextResponse.json(
      { error: "Failed to update conversation" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/playground/conversations/[id]
 * Deletes a conversation
 *
 * Path Parameters:
 * - id: string (required) - The conversation's unique identifier
 *
 * Returns:
 * - 200: Success message with deletion confirmation
 * - 404: Conversation not found
 * - 500: Internal server error
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Verify conversation exists before attempting deletion
    const existingConversation = getConversation(id);
    if (!existingConversation) {
      return NextResponse.json(
        { error: "Conversation not found" },
        { status: 404 }
      );
    }

    // Delete the conversation
    const deleted = deleteConversation(id);

    if (!deleted) {
      return NextResponse.json(
        { error: "Failed to delete conversation" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Conversation deleted successfully",
      id,
    });
  } catch (error) {
    console.error("Error deleting conversation:", error);
    return NextResponse.json(
      { error: "Failed to delete conversation" },
      { status: 500 }
    );
  }
}
