import { NextResponse } from "next/server";

/*
 * Newsletter sign-ups from the footer and the Free page. Submits the Hub's Fluent Forms
 * "Subscription Form" (form 2) through Fluent Forms' public submit endpoint. On the Hub,
 * the "Forms to CRM" snippet adds the person to the Newsletter list with double opt-in
 * (pending until they confirm) and never changes an existing contact's status.
 * Form 2 requires a Cloudflare Turnstile token; the browser's token is forwarded as
 * `cf-turnstile-response`, the field Fluent Forms verifies.
 * NEWSLETTER_HUB_URL points previews at the staging Hub; production uses the live Hub.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HUB_URL = process.env.NEWSLETTER_HUB_URL ?? "https://hub.otakusolutions.io";
const FORM_ID = "2";

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; turnstile?: unknown };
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
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const turnstile = typeof body.turnstile === "string" ? body.turnstile.slice(0, 2048) : "";
  if (!turnstile) {
    return NextResponse.json({ error: "verification" }, { status: 400 });
  }

  const form = new URLSearchParams({
    action: "fluentform_submit",
    form_id: FORM_ID,
    data: new URLSearchParams({ email, "cf-turnstile-response": turnstile }).toString(),
  });

  try {
    const res = await fetch(`${HUB_URL}/wp-admin/admin-ajax.php`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded", referer: "https://otakusolutions.io/" },
      body: form,
    });
    const data = (await res.json().catch(() => null)) as {
      success?: boolean;
      errors?: Record<string, unknown>;
    } | null;
    if (data?.errors && "cf-turnstile-response" in data.errors) {
      return NextResponse.json({ error: "verification" }, { status: 400 });
    }
    if (!res.ok || !data?.success) throw new Error(`hub ${res.status}`);
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
