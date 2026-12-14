import { NextResponse } from "next/server";
import { tutorials } from "@/lib/content/tutorials-content";

/*
 * Newsletter sign-ups from the footer and the Free page. Submits the Hub's Fluent Forms
 * "Subscription Form" (form 2) through Fluent Forms' public submit endpoint. On the Hub,
 * the "Forms to CRM" snippet adds the person to the Newsletter list with double opt-in
 * (pending until they confirm) and never changes an existing contact's status.
 * Form 2 requires a Cloudflare Turnstile token; the browser's token is forwarded as
 * `cf-turnstile-response`, the field Fluent Forms verifies.
 * A tutorial's "Get the files" box also sends `interest` (its `files.interest`), passed
 * to the form as the hidden `interest` field; the Hub tags the contact with it and emails
 * the files once they confirm. Only interests listed in the tutorials are accepted.
 * NEWSLETTER_HUB_URL points previews at the staging Hub; production uses the live Hub.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HUB_URL = process.env.NEWSLETTER_HUB_URL ?? "https://hub.otakusolutions.io";
const FORM_ID = "2";
const INTERESTS = new Set(tutorials.flatMap((t) => (t.files ? [t.files.interest] : [])));

export async function POST(req: Request) {
  let body: { email?: unknown; company?: unknown; turnstile?: unknown; interest?: unknown };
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

  const interest = typeof body.interest === "string" ? body.interest : "";
  if (interest && !INTERESTS.has(interest)) {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const fields = new URLSearchParams({ email, "cf-turnstile-response": turnstile });
  if (interest) fields.set("interest", interest);

  const form = new URLSearchParams({
    action: "fluentform_submit",
    form_id: FORM_ID,
    data: fields.toString(),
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
