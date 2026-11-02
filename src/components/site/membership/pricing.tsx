"use client";

import { useState } from "react";

/*
 * "Pricing" (Figma 111:1395): four taped index cards on lilac. Desktop shows four across,
 * tablet 2×2. Phone shows one plan at a time behind a plan picker (Figma phone "Pricing
 * toggle"), starting on Monthly. Two plans (Cohort "Join the cohort" 111:1898) sit side by
 * side as wider cards, stacked on phone with no picker.
 */

export type Plan = {
  tab: string;
  eyebrow: string;
  title: string;
  price: string;
  per: string;
  note: string;
  /** Hub checkout for this price. */
  href: string;
  highlight?: boolean;
};

const TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];

export function Pricing({
  plans,
  ctaLabel,
  title = "Pricing",
}: {
  plans: Plan[];
  ctaLabel: string;
  title?: string;
}) {
  const [pick, setPick] = useState(0);
  const pair = plans.length <= 2;

  return (
    <section id="pricing" className="bg-lilac sm:py-section scroll-mt-6 py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">{title}</h2>

        {!pair && (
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
        )}

        <ul
          className={`grid w-full grid-cols-1 justify-items-center gap-x-6 gap-y-10 sm:grid-cols-2 sm:pt-6 lg:flex lg:max-w-none lg:items-start lg:justify-center ${
            pair ? "max-w-[720px] lg:gap-14" : "max-w-[560px] lg:gap-[var(--spacing-grid)]"
          }`}
        >
          {plans.map((p, i) => (
            <li
              key={p.title}
              className={`relative w-full pt-3 sm:block ${
                pair ? "max-w-[340px] lg:w-[340px]" : "max-w-[320px] sm:max-w-[250px] lg:w-[250px]"
              } ${pair || pick === i ? "" : "hidden"}`}
            >
              <div
                className={`shadow-card flex h-full flex-col items-center justify-center gap-3.5 rounded-[6px] py-[30px] ${
                  pair ? "px-7" : "px-4 lg:h-[308px]"
                } ${p.highlight ? "bg-pale-yellow" : "bg-white"} ${TILT[i % 4]}`}
              >
                <p className="text-eyebrow text-rust font-bold tracking-[0.08em] whitespace-nowrap">
                  {p.eyebrow}
                </p>
                <h3 className={p.title.length > 14 ? "text-h5" : "text-h4"}>{p.title}</h3>
                {/* "/ year" sits beside the price on one baseline, not on a line of its own */}
                <p className="flex flex-wrap items-baseline justify-center gap-x-1.5">
                  <span className="text-h1 font-serif leading-[1.1] font-semibold">{p.price}</span>
                  {p.per && <span className="text-body-s text-muted whitespace-nowrap">{p.per}</span>}
                </p>
                <p className="text-body-s">{p.note}</p>
                <a href={p.href} className="text-label-s text-rust font-bold hover:underline">
                  {ctaLabel}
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
