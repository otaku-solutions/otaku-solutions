import { NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../../../convex/_generated/api";
import type { Id } from "../../../../../convex/_generated/dataModel";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    // Get invite by token
    const invite = await convex.query(api.testimonialInvites.getByToken, {
      token,
    });

    if (!invite) {
      return NextResponse.json({ error: "Invalid token" }, { status: 404 });
    }

    // Check if expired
    if (invite.status === "expired" || invite.expiresAt < Date.now()) {
      return NextResponse.json({ error: "Token expired" }, { status: 410 });
    }

    // Check if already completed
    if (invite.status === "completed") {
      return NextResponse.json(
        { error: "Already submitted" },
        { status: 409 }
      );
    }

    // Mark as opened if pending
    if (invite.status === "pending") {
      await convex.mutation(api.testimonialInvites.markOpened, { token });
    }

    return NextResponse.json({
      invite: {
        email: invite.email,
        name: invite.name,
        status: invite.status,
      },
    });
  } catch (error) {
    console.error("Error validating token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const body = await request.json();
    const { name, email, role, quote, rating, modes, videoStorageId, videoMimeType, videoDuration } = body;

    // Validate required fields
    if (!name || !email || !role || !rating || !modes || modes.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Must have either quote or video
    if (!quote && !videoStorageId) {
      return NextResponse.json(
        { error: "Must provide either text or video testimonial" },
        { status: 400 }
      );
    }

    // Get invite by token
    const invite = await convex.query(api.testimonialInvites.getByToken, {
      token,
    });

    if (!invite) {
      return NextResponse.json({ error: "Invalid token" }, { status: 404 });
    }

    // Check if expired
    if (invite.status === "expired" || invite.expiresAt < Date.now()) {
      return NextResponse.json({ error: "Token expired" }, { status: 410 });
    }

    // Check if already completed
    if (invite.status === "completed") {
      return NextResponse.json(
        { error: "Already submitted" },
        { status: 409 }
      );
    }

    // Create testimonial
    const testimonialId = await convex.mutation(api.testimonials.create, {
      inviteId: invite._id as Id<"testimonialInvites">,
      name,
      email,
      role,
      quote,
      rating,
      modes,
      videoStorageId,
      videoMimeType,
      videoDuration,
    });

    // Mark invite as completed
    await convex.mutation(api.testimonialInvites.markCompleted, {
      inviteId: invite._id as Id<"testimonialInvites">,
    });

    return NextResponse.json({ success: true, testimonialId });
  } catch (error) {
    console.error("Error submitting testimonial:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
