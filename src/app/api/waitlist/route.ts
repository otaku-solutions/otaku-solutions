import { NextResponse } from "next/server";

/*
 * Waitlist sign-ups (Membership, Cohort). Figma marks the sign-up tool as still to decide,
 * so this route only validates and forwards: set WAITLIST_WEBHOOK_URL (for example an n8n
 * webhook that adds the contact to the CRM) and every sign-up is POSTed there as JSON.
 * Without it the route answers 503 and the form shows a "try again" message.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LISTS = new Set(["membership", "cohort"]);

export async function POST(req: Request) {
  let body: { email?: unknown; list?: unknown; company?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company" field.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const list = typeof body.list === "string" ? body.list : "";
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }
  if (!LISTS.has(list)) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }

  const hook = process.env.WAITLIST_WEBHOOK_URL;
  if (!hook) {
    return NextResponse.json({ error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        email,
        list,
        source: "otakusolutions.io",
        at: new Date().toISOString(),
      }),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
