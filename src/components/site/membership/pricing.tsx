"use client";

import { useState } from "react";

/*
 * "Pricing" (Figma 111:1395): four taped index cards on lilac. Desktop shows four across,
 * tablet 2×2. Phone shows one plan at a time behind a plan picker (Figma phone "Pricing
 * toggle"), starting on Monthly.
 */

export type Plan = {
  tab: string;
  eyebrow: string;
  title: string;
  price: string;
  per: string;
  note: string;
  highlight?: boolean;
};

const TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];

export function Pricing({ plans, ctaHref }: { plans: Plan[]; ctaHref: string }) {
  const [pick, setPick] = useState(0);

  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">Pricing</h2>

        <div
          role="group"
          aria-label="Show plan"
          className="border-rule grid w-full grid-cols-4 gap-1 rounded-[12px] border bg-white p-1 sm:hidden"
        >
          {plans.map((p, i) => (
            <button
              key={p.tab}
              type="button"
              aria-pressed={pick === i}
              onClick={() => setPick(i)}
              className={`text-label-xs min-h-11 rounded-[8px] px-1 font-bold transition-colors ${
                pick === i ? "bg-ink text-cream" : "text-ink"
              }`}
            >
              {p.tab}
            </button>
          ))}
        </div>

        <ul className="grid w-full max-w-[560px] grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 sm:pt-6 lg:flex lg:max-w-none lg:items-start lg:justify-center lg:gap-[var(--spacing-grid)]">
          {plans.map((p, i) => (
            <li
              key={p.title}
              className={`relative w-full max-w-[320px] pt-3 sm:block sm:max-w-[250px] lg:w-[250px] ${
                pick === i ? "" : "hidden"
              }`}
            >
              <div
                className={`shadow-card flex h-full flex-col items-center justify-center gap-3.5 rounded-[6px] px-4 py-[30px] lg:h-[308px] ${
                  p.highlight ? "bg-pale-yellow" : "bg-white"
                } ${TILT[i % 4]}`}
              >
                <p className="text-eyebrow text-rust font-bold tracking-[0.08em] whitespace-nowrap">
                  {p.eyebrow}
                </p>
                <h3 className="text-h4">{p.title}</h3>
                <p className="text-h1 font-serif leading-[1.1] font-semibold">{p.price}</p>
                <p className="text-body-s text-muted">{p.per}</p>
                <p className="text-body-s">{p.note}</p>
                <a href={ctaHref} className="text-label-s text-rust font-bold hover:underline">
                  Join the waitlist →
                </a>
              </div>
              <span
                aria-hidden
                className="bg-tape absolute top-0 left-1/2 h-[26px] w-[90px] -translate-x-1/2 rotate-3 opacity-85"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
