import { NextResponse } from "next/server";
import { sendTestimonialInvite } from "@/lib/email/resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, token } = body;

    if (!email || !token) {
      return NextResponse.json(
        { error: "Email and token are required" },
        { status: 400 }
      );
    }

    // Send email via Resend
    const result = await sendTestimonialInvite({
      to: email,
      recipientName: name,
      token,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending invite:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
