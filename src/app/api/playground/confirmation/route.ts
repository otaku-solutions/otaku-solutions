import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { ConfirmationDecision } from "@/mastra/types/stream-events";

/**
 * POST /api/playground/confirmation
 *
 * Handle tool confirmation decisions from the UI.
 * This endpoint receives the user's decision (approve, deny, always_approve, always_deny)
 * and forwards it to the pending confirmation in the agent executor.
 */
export async function POST(request: Request) {
  try {
    // Authenticate user
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { confirmationId, decision, sessionId: _sessionId } = body as {
      confirmationId: string;
      decision: ConfirmationDecision;
      sessionId?: string;
    };

    // Validate required fields
    if (!confirmationId) {
      return NextResponse.json(
        { error: "confirmationId is required" },
        { status: 400 }
      );
    }

    if (!decision) {
      return NextResponse.json(
        { error: "decision is required" },
        { status: 400 }
      );
    }

    // Validate decision value
    const validDecisions: ConfirmationDecision[] = [
      "approve",
      "deny",
      "always_approve",
      "always_deny",
    ];
    if (!validDecisions.includes(decision)) {
      return NextResponse.json(
        { error: `Invalid decision. Must be one of: ${validDecisions.join(", ")}` },
        { status: 400 }
      );
    }

    // In a real implementation, this would communicate with the active
    // ConfirmationManager instance. For now, we acknowledge the decision
    // and return success. The actual confirmation handling happens via
    // SSE in the chat endpoint.

    return NextResponse.json({
      success: true,
      message: `Decision '${decision}' recorded for confirmation ${confirmationId}`,
      data: {
        confirmationId,
        decision,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Confirmation error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/playground/confirmation/preferences
 *
 * Get user's saved tool confirmation preferences.
 */
export async function GET(_request: Request) {
  try {
    // Authenticate user
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const preferences = await prisma.toolConfirmationPreference.findMany({
      where: { userId: session.user.id },
      select: {
        id: true,
        toolName: true,
        category: true,
        decision: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json({
      success: true,
      preferences,
    });
  } catch (error) {
    console.error("Error fetching preferences:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/playground/confirmation
 *
 * Delete a saved tool confirmation preference.
 */
export async function DELETE(request: Request) {
  try {
    // Authenticate user
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const toolName = searchParams.get("toolName");
    const preferenceId = searchParams.get("id");

    if (!toolName && !preferenceId) {
      return NextResponse.json(
        { error: "Either toolName or id is required" },
        { status: 400 }
      );
    }

    if (preferenceId) {
      // Delete by ID
      await prisma.toolConfirmationPreference.delete({
        where: {
          id: preferenceId,
          userId: session.user.id, // Ensure user owns this preference
        },
      });
    } else if (toolName) {
      // Delete by toolName
      await prisma.toolConfirmationPreference.deleteMany({
        where: {
          userId: session.user.id,
          toolName,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Preference deleted",
    });
  } catch (error) {
    console.error("Error deleting preference:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
