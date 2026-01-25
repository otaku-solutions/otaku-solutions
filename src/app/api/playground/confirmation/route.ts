import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { auth } from "@/auth";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";
import type { ConfirmationDecision } from "@/mastra/types/stream-events";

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
    const { confirmationId, decision, sessionId, toolName } = body as {
      confirmationId: string;
      decision: ConfirmationDecision;
      sessionId?: string;
      toolName?: string;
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

    const client = getConvexClient();

    // If decision is "always" type, save the preference
    if (decision === "always_approve" || decision === "always_deny") {
      if (toolName) {
        await client.mutation(api.toolConfirmation.savePreference, {
          userId: session.user.id,
          toolName,
          decision,
        });
      }
    }

    // Log the confirmation event if we have session info
    if (sessionId && toolName) {
      await client.mutation(api.toolConfirmation.logConfirmationEvent, {
        sessionId,
        userId: session.user.id,
        toolName,
        decision,
      });
    }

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

    const client = getConvexClient();

    const preferences = await client.query(api.toolConfirmation.getUserPreferences, {
      userId: session.user.id,
    });

    return NextResponse.json({
      success: true,
      preferences: preferences.map((p) => ({
        id: p._id,
        toolName: p.toolName,
        category: p.category,
        decision: p.decision,
        createdAt: new Date(p.createdAt).toISOString(),
        updatedAt: new Date(p.updatedAt).toISOString(),
      })),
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

    const client = getConvexClient();

    if (preferenceId) {
      // Delete by ID
      try {
        await client.mutation(api.toolConfirmation.deletePreference, {
          preferenceId: preferenceId as Id<"toolConfirmationPreferences">,
        });
      } catch (error) {
        // Check if it was a not found error
        const errorMessage = error instanceof Error ? error.message : "";
        if (errorMessage.includes("not found") || errorMessage.includes("Document")) {
          return NextResponse.json(
            { error: "Preference not found" },
            { status: 404 }
          );
        }
        throw error;
      }
    } else if (toolName) {
      // Delete by toolName
      await client.mutation(api.toolConfirmation.deletePreferenceByTool, {
        userId: session.user.id,
        toolName,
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
