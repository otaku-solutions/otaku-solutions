"use client";

import { useId, useState } from "react";

/*
 * Inline waitlist sign-up (Figma Membership hero CTA 111:1213; states from Foundations
 * "Waitlist form" 433:7305: error under the field, green confirmation when done).
 */

type State = "idle" | "sending" | "done" | "error";

export function WaitlistForm({
  list,
  id,
  label = "Join the waitlist →",
}: {
  list: "membership" | "cohort";
  id?: string;
  label?: string;
}) {
  const fieldId = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      setMessage("Enter a full email address, like name@company.com.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, list, company: form.get("company") }),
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
          : "Something went wrong. Please try again in a moment."
      );
    } catch {
      setState("error");
      setMessage("Something went wrong. Please try again in a moment.");
    }
  }

  if (state === "done") {
    return (
      <div
        id={id}
        role="status"
        className="bg-green-light w-full rounded-[12px] px-5 py-4 sm:max-w-[447px]"
      >
        <p className="text-h5 font-serif font-semibold">You’re on the list.</p>
        <p className="text-body-s">We’ll email you when it opens.</p>
      </div>
    );
  }

  const invalid = state === "error";
  return (
    <form id={id} onSubmit={submit} noValidate className="flex w-full scroll-mt-28 flex-col gap-2">
      {/* Stacked on phone and tablet (field over button, Figma Cohort tablet 343:10642); side by side from desktop */}
      <div className="flex w-full flex-col gap-3 sm:items-start sm:gap-2 lg:flex-row lg:items-center lg:gap-4">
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
          className={`text-body placeholder:text-muted focus-visible:ring-ink min-h-[54px] w-full rounded-[8px] border bg-white px-[18px] outline-none focus-visible:ring-2 sm:w-[240px] ${
            invalid ? "border-rust" : "border-rule"
          }`}
        />
        {/* Honeypot, hidden from people and assistive tech */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className="bg-peach text-label text-ink hover:bg-burnt-orange hover:text-cream hover:shadow-hard rounded-button min-h-[50px] w-full px-6 font-bold whitespace-nowrap transition duration-150 disabled:opacity-60 sm:w-auto"
        >
          {state === "sending" ? "Joining…" : label}
        </button>
      </div>
      {invalid && (
        <p id={`${fieldId}-msg`} role="alert" className="text-body-s text-rust">
          {message}
        </p>
      )}
    </form>
  );
}
