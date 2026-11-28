"use client";

import Link from "next/link";
import { useCallback, useSyncExternalStore } from "react";
import { currentLine, type TimedLine } from "@/components/site/promo-dates";

/**
 * Id of the first line still open. The server renders the line open at render time
 * (`initialId`, so hydration matches the HTML); the browser then checks its own clock, so a
 * page built before a deadline still drops the line once the deadline passes.
 */
function useOpenLineId<T extends { id: string; until: number }>(
  lines: readonly T[],
  initialId: string | null
) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      // Re-check at the next deadline and once a minute (sleeping tabs skip timers).
      const next = currentLine(lines, Date.now());
      const wait = next ? Math.min(next.until - Date.now() + 1, 2_147_483_647) : null;
      const timeout = wait !== null ? window.setTimeout(onChange, wait) : undefined;
      const interval = window.setInterval(onChange, 60_000);
      return () => {
        window.clearTimeout(timeout);
        window.clearInterval(interval);
      };
    },
    [lines]
  );
  return useSyncExternalStore(
    subscribe,
    () => currentLine(lines, Date.now())?.id ?? null,
    () => initialId
  );
}

/** The one-line navy bar (Figma "00 Announcement bar"), shown only while its line is open. */
export function TimedBar({
  lines,
  initialId,
}: {
  lines: readonly TimedLine[];
  initialId: string | null;
}) {
  const id = useOpenLineId(lines, initialId);
  const line = lines.find((l) => l.id === id);
  if (!line) return null;

  return (
    <Link
      href={line.href}
      data-testid={`timed-bar-${line.id}`}
      className="bg-navy text-label-xs text-cream focus-visible:outline-peach flex items-center justify-center gap-4 px-6 py-3 text-left font-bold hover:underline focus-visible:outline-2 focus-visible:-outline-offset-4 active:translate-y-px"
    >
      <span className="text-balance">
        {line.eyebrow && `${line.eyebrow} · `}
        <span className="hidden sm:inline">{line.text}</span>
        <span className="sm:hidden">{line.phoneText}</span>
      </span>
      <span className="text-peach shrink-0 whitespace-nowrap">
        <span className="hidden sm:inline">{line.link} →</span>
        <span className="sm:hidden">{line.phoneLink ?? line.link} →</span>
      </span>
    </Link>
  );
}

export type TimedNote = { id: string; until: number; text: string };

/** A short line of text that swaps at its deadline, e.g. a sale note under a checkout button. */
export function TimedText({
  lines,
  initialId,
  className,
}: {
  lines: readonly TimedNote[];
  initialId: string | null;
  className?: string;
}) {
  const id = useOpenLineId(lines, initialId);
  const line = lines.find((l) => l.id === id);
  if (!line) return null;
  return (
    <p data-testid={`timed-text-${line.id}`} className={className}>
      {line.text}
    </p>
  );
}
