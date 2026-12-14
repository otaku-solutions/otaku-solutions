"use client";

import Script from "next/script";
import { useEffect, useId, useRef, useState } from "react";

/*
 * Newsletter sign-up: an inline email field that adds the person to the Hub's
 * Newsletter list (double opt-in, so they confirm by email). Same states as the
 * Foundations "Waitlist form" 433:7305: error under the field, green confirmation
 * when done. `tone="dark"` sits on the midnight footer, `tone="light"` on cream.
 *
 * A Cloudflare Turnstile check sits under the field; the Hub's Fluent Forms form
 * rejects any submission without a valid token. The script loads only where this
 * form renders. Without NEXT_PUBLIC_TURNSTILE_SITE_KEY no widget renders.
 */

type State = "idle" | "sending" | "done" | "error";

type Turnstile = {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TRY_AGAIN = "Something went wrong. Please try again in a moment.";

/**
 * `interest` names files the Hub emails after the person confirms (a tutorial's
 * `files.interest`); without it the form is a plain newsletter sign-up.
 */
export function NewsletterForm({
  tone = "light",
  interest,
}: {
  tone?: "light" | "dark";
  interest?: string;
}) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");
  const [scriptReady, setScriptReady] = useState(false);
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const dark = tone === "dark";

  useEffect(() => {
    if (!SITE_KEY || !widgetEl.current || widgetId.current) return;
    const ts = window.turnstile;
    if (!ts) return;
    widgetId.current = ts.render(widgetEl.current, {
      sitekey: SITE_KEY,
      theme: dark ? "dark" : "light",
      size: "flexible",
      callback: (t: string) => setToken(t),
      "expired-callback": () => setToken(""),
      "error-callback": () => {
        setToken("");
        setState("error");
        setMessage("The security check couldn’t load. Refresh the page and try again.");
      },
    });
    return () => {
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [scriptReady, dark]);

  function resetCheck() {
    setToken("");
    if (widgetId.current) window.turnstile?.reset(widgetId.current);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!EMAIL.test(email.trim())) {
      setState("error");
      setMessage("Enter a full email address, like name@company.com.");
      return;
    }
    if (SITE_KEY && !token) {
      setState("error");
      setMessage("Complete the security check below the field, then sign up.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, company: form.get("company"), turnstile: token, interest }),
      });
      if (res.ok) {
        setState("done");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setState("error");
      setMessage(
        data.error === "invalid_email"
          ? "Enter a full email address, like name@company.com."
          : data.error === "verification"
            ? "The security check didn’t pass. Complete it again, then sign up."
            : TRY_AGAIN
      );
      resetCheck();
    } catch {
      setState("error");
      setMessage(TRY_AGAIN);
      resetCheck();
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="bg-green-light text-ink w-full rounded-[12px] px-5 py-4 sm:max-w-[447px]">
        <p className="text-h5 font-serif font-semibold">Check your inbox.</p>
        <p className="text-body-s">
          {interest
            ? "Click the link in our email to confirm, and we’ll send the files right after."
            : "Click the link in our email to confirm, and you’re on the list."}
        </p>
      </div>
    );
  }

  const invalid = state === "error";
  return (
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-2">
      {SITE_KEY && (
        <Script
          id="cf-turnstile"
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
        />
      )}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-3">
        <label htmlFor={fieldId} className="sr-only">
          Your email
        </label>
        <input
          id={fieldId}
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (invalid) setState("idle");
          }}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${fieldId}-msg` : undefined}
          className={`text-body text-ink placeholder:text-muted min-h-[50px] w-full rounded-[8px] border bg-white px-[18px] outline-none focus-visible:ring-2 sm:w-[260px] ${
            dark ? "focus-visible:ring-peach" : "focus-visible:ring-ink"
          } ${invalid ? "border-rust" : "border-rule"}`}
        />
        {/* Honeypot, hidden from people and assistive tech */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-peach text-label text-ink hover:bg-burnt-orange hover:text-cream hover:shadow-hard rounded-button min-h-[50px] w-full px-6 font-bold whitespace-nowrap transition duration-150 disabled:opacity-60 sm:w-auto"
        >
          {state === "sending" ? "Signing up…" : "Sign up"}
        </button>
      </div>
      {SITE_KEY && <div ref={widgetEl} className="w-full sm:max-w-[447px]" />}
      {invalid && (
        <p id={`${fieldId}-msg`} role="alert" className={`text-body-s ${dark ? "text-peach" : "text-rust"}`}>
          {message}
        </p>
      )}
    </form>
  );
}
