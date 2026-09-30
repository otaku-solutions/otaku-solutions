"use client";

import { useState } from "react";

/** Figma "Code block" (438:7480): language label, Copy, then the code on midnight. */
export function CodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked: nothing to do, the code stays selectable.
    }
  };
  return (
    <div className="bg-midnight flex flex-col gap-2.5 rounded-[14px] px-5 py-4 sm:px-6 sm:py-5">
      <div className="text-lilac flex items-center justify-between font-bold">
        <span className="text-eyebrow tracking-[0.08em] uppercase">{language}</span>
        <button
          type="button"
          onClick={copy}
          className="text-label-xs -my-2 -mr-2 min-h-11 px-2 hover:underline"
        >
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="text-cream overflow-x-auto font-mono text-[0.875rem] leading-[1.6]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
