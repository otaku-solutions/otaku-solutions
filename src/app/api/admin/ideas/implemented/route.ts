import { NextResponse } from "next/server";
import { sendIdeaImplementedEmail } from "@/lib/email/resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, ideaTitle, recipientName } = body;

    if (!email || !ideaTitle) {
      return NextResponse.json(
        { error: "Email and ideaTitle are required" },
        { status: 400 }
      );
    }

    const result = await sendIdeaImplementedEmail({
      to: email,
      recipientName,
      ideaTitle,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending implemented notification:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
