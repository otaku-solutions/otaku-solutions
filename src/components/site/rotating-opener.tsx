"use client";

import { useEffect, useState } from "react";

const OPENERS = [
  "Your ops team’s",
  "Your front desk’s",
  "Your sales team’s",
  "Your office manager’s",
];

/** The longest opener; the hero reserves its height so the page never jumps. */
export const LONGEST_OPENER = "Your office manager’s";

/** Homepage headline: only the opening words change (spec §6). */
export function RotatingOpener() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % OPENERS.length), 3200);
    return () => clearInterval(id);
  }, []);
  return (
    <span key={i} className="inline-block motion-safe:animate-[opener-in_500ms_ease-out]">
      {OPENERS[i]}
    </span>
  );
}
