import { NextResponse } from "next/server";
import { AccessToken } from "livekit-server-sdk";
import { auth } from "@/auth";

export async function POST() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Check if LiveKit is configured
  const apiKey = process.env.LIVEKIT_API_KEY;
  const apiSecret = process.env.LIVEKIT_API_SECRET;
  const livekitUrl = process.env.LIVEKIT_URL;

  if (!apiKey || !apiSecret || !livekitUrl) {
    return NextResponse.json(
      { error: "LiveKit is not configured. Please contact support." },
      { status: 503 }
    );
  }

  try {
    const roomName = `voice-demo-${session.user.id}-${Date.now()}`;
    const participantName = session.user.name || "User";
    const participantIdentity = session.user.id || `user-${Date.now()}`;

    // Create access token
    const at = new AccessToken(apiKey, apiSecret, {
      identity: participantIdentity,
      name: participantName,
      ttl: "1h", // Token valid for 1 hour
    });

    // Grant permissions
    at.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canPublishData: true,
      canSubscribe: true,
    });

    // Generate JWT token
    const token = await at.toJwt();

    return NextResponse.json({
      token,
      roomName,
      serverUrl: livekitUrl,
    });
  } catch (error) {
    console.error("LiveKit token generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate LiveKit token" },
      { status: 500 }
    );
  }
}
