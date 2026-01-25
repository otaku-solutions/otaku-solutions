/**
 * VAPI Call Status Polling Endpoint
 *
 * Frontend polls this endpoint to get real-time call status.
 * Status is populated by the webhook handler.
 */

import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getCallStatus } from "../call-status-store";

export async function GET(req: NextRequest) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const callId = req.nextUrl.searchParams.get("callId");

  if (!callId) {
    return NextResponse.json({ error: "callId is required" }, { status: 400 });
  }

  const status = getCallStatus(callId);

  if (!status) {
    // Call not found - might be too early or expired
    return NextResponse.json({
      callId,
      status: "unknown",
      message: "Call status not yet available",
    });
  }

  return NextResponse.json({
    callId,
    status: status.status,
    endedReason: status.endedReason,
    transcript: status.transcript,
    updatedAt: status.updatedAt.toISOString(),
  });
}
