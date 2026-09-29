/**
 * VAPI Phone Call API
 *
 * Creates an outbound phone call using a transient assistant.
 * The assistant is configured inline with Google OAuth token in metadata.
 */

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { createVapiAssistant } from "@/app/(app)/playground/voice/config/vapi-assistant";
import { setCallStatus } from "../call-status-store";

export async function POST(req: NextRequest) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { phoneNumber, countryCode = "US" } = await req.json();

  // Validate phone number with libphonenumber-js
  // Accept either E.164 format (+15551234567) or national format (5551234567)
  const parsed = parsePhoneNumberFromString(phoneNumber, countryCode);

  if (!parsed || !parsed.isValid()) {
    return NextResponse.json(
      { error: "Invalid phone number format" },
      { status: 400 }
    );
  }

  // Get the E.164 formatted number
  const e164Number = parsed.format("E.164");

  // Check if VAPI is configured
  const apiKey = process.env.VAPI_API_KEY;
  const phoneNumberId = process.env.VAPI_PHONE_NUMBER_ID;

  if (!apiKey || !phoneNumberId) {
    return NextResponse.json(
      { error: "VAPI phone calls are not configured. Please contact support." },
      { status: 503 }
    );
  }

  // Get Google access token for calendar tools
  const googleAccessToken = session.accessToken;
  if (!googleAccessToken) {
    return NextResponse.json(
      { error: "Google authorization required. Please sign out and sign back in." },
      { status: 401 }
    );
  }

  try {
    // Create assistant config with OAuth token (stored in metadata for webhook)
    // NOTE: assistantOverrides does NOT work with transient assistants
    const assistantConfig = createVapiAssistant(googleAccessToken);

    // Create outbound call with transient assistant
    // Token is in metadata, webhook extracts it to call Google APIs
    const response = await fetch("https://api.vapi.ai/call/phone", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Use transient assistant with custom function tools
        assistant: assistantConfig,
        phoneNumberId,
        customer: {
          number: e164Number,
          name: session.user.name || "User",
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("VAPI call error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to initiate call" },
        { status: response.status }
      );
    }

    const call = await response.json();

    // Initialize call status in store
    setCallStatus(call.id, { status: "queued" });

    return NextResponse.json({
      callId: call.id,
      status: "initiated",
      provider: "vapi",
    });
  } catch (error) {
    console.error("VAPI call failed:", error);
    return NextResponse.json(
      { error: "Failed to initiate call. Please try again." },
      { status: 500 }
    );
  }
}
