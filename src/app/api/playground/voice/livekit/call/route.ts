import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

export async function POST(req: NextRequest) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { phoneNumber } = await req.json();

  // Validate phone number format
  const cleanNumber = phoneNumber.replace(/\D/g, "");
  if (cleanNumber.length < 10) {
    return NextResponse.json(
      { error: "Invalid phone number. Please enter a 10-digit number." },
      { status: 400 }
    );
  }

  // Check if LiveKit SIP is configured
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const livekitUrl = process.env.LIVEKIT_URL;
  const sipTrunkId = process.env.LIVEKIT_SIP_TRUNK_ID;

  if (!apiKey || !apiSecret || !livekitUrl || !sipTrunkId) {
    return NextResponse.json(
      { error: "LiveKit SIP is not configured. Please contact support." },
      { status: 503 }
    );
  }

  try {
    // Note: Full implementation requires livekit-server-sdk
    // npm install livekit-server-sdk
    //
    // import { SipClient } from "livekit-server-sdk";
    //
    // const sipClient = new SipClient(livekitUrl, apiKey, apiSecret);
    // const roomName = `voice-call-${session.user.id}-${Date.now()}`;
    //
    // const participant = await sipClient.createSipParticipant(
    //   sipTrunkId,
    //   `sip:+1${cleanNumber}@${process.env.LIVEKIT_SIP_DOMAIN}`,
    //   roomName,
    //   {
    //     participantIdentity: `phone-${cleanNumber}`,
    //     participantName: "Phone Call",
    //   }
    // );

    const roomName = `voice-call-${session.user.id}-${Date.now()}`;

    // Placeholder response - replace with actual SIP call
    return NextResponse.json({
      roomName,
      status: "initiated",
      provider: "livekit",
      message: "LiveKit SIP requires additional configuration",
    });
  } catch (error) {
    console.error("LiveKit SIP call failed:", error);
    return NextResponse.json(
      { error: "Failed to initiate call. Please try again." },
      { status: 500 }
    );
  }
}
