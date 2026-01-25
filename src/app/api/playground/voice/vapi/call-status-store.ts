/**
 * In-memory store for VAPI call status
 *
 * Shared between webhook (writes) and status polling (reads).
 * Status is short-lived - calls typically last a few minutes.
 */

export interface CallStatus {
  status: "queued" | "ringing" | "in-progress" | "forwarding" | "ended";
  updatedAt: Date;
  endedReason?: string;
  transcript?: string;
}

// In-memory store - persists across requests within the same server process
const callStatusMap = new Map<string, CallStatus>();

// Auto-cleanup old entries after 1 hour
const CLEANUP_INTERVAL = 60 * 60 * 1000; // 1 hour
const MAX_AGE = 60 * 60 * 1000; // 1 hour

function cleanup() {
  const now = Date.now();
  for (const [callId, status] of callStatusMap.entries()) {
    if (now - status.updatedAt.getTime() > MAX_AGE) {
      callStatusMap.delete(callId);
    }
  }
}

// Run cleanup periodically
if (typeof setInterval !== "undefined") {
  setInterval(cleanup, CLEANUP_INTERVAL);
}

export function setCallStatus(callId: string, status: Partial<CallStatus>) {
  const existing = callStatusMap.get(callId);
  callStatusMap.set(callId, {
    status: status.status ?? existing?.status ?? "queued",
    updatedAt: new Date(),
    endedReason: status.endedReason ?? existing?.endedReason,
    transcript: status.transcript ?? existing?.transcript,
  });
}

export function getCallStatus(callId: string): CallStatus | undefined {
  return callStatusMap.get(callId);
}

export function deleteCallStatus(callId: string) {
  callStatusMap.delete(callId);
}
