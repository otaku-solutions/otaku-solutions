"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

const EXPERIENCES = [
  { title: "Chat Agents", body: "Multi-LLM chat with Google Workspace tools" },
  { title: "Voice Agent", body: "Hands-free voice assistant for quick tasks" },
];

/** Figma "Sign-in card" (438:7625): the unlisted AI Playground's entry screen. */
export function SignInCard() {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/playground";
  const error = params.get("error");
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    try {
      await signIn("google", { callbackUrl });
    } catch {
      setBusy(false);
    }
  };

  return (
    <div className="bg-paper border-rule shadow-card flex w-full max-w-[640px] flex-col items-start gap-[18px] rounded-[20px] border px-6 py-8 sm:p-12">
      <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">AI PLAYGROUND</p>
      <h1 className="text-h2">Try our AI agents on your own work</h1>
      <p className="text-body-l">
        A 15-minute hands-on session. Sign in with Google and try two agents on your own email,
        calendar and files.
      </p>
      <ul className="flex w-full flex-col gap-3 sm:flex-row">
        {EXPERIENCES.map((e) => (
          <li
            key={e.title}
            className="bg-lilac-mist flex flex-1 flex-col gap-1.5 rounded-[14px] p-[18px]"
          >
            <span className="text-label font-bold">{e.title}</span>
            <span className="text-body-s">{e.body}</span>
          </li>
        ))}
      </ul>
      {error && (
        <p role="alert" className="text-body-s text-rust font-semibold">
          {error === "OAuthAccountNotLinked"
            ? "This email is already linked to another account."
            : "Sign-in didn’t work. Please try again."}
        </p>
      )}
      <button
        type="button"
        onClick={start}
        disabled={busy}
        className="bg-peach text-ink hover:bg-burnt-orange hover:text-cream hover:shadow-hard rounded-button text-label inline-flex min-h-12 w-full items-center justify-center px-6 py-3.5 font-bold transition duration-150 ease-out disabled:opacity-45"
      >
        {busy ? "Opening Google…" : "Continue with Google"}
      </button>
      <p className="text-body-xs text-muted">
        You choose what it can reach (Gmail, Drive, Docs, Search Console, YouTube) and can remove
        access any time in your Google account.{" "}
        <Link href="/privacy" className="underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
