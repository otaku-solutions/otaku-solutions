"use client";

import { useState } from "react";
import { ButtonLink } from "../button";
import {
  tutorialCategories,
  type Tutorial,
  type TutorialCategory,
} from "@/lib/content/tutorials-content";
import { TutorialCard } from "./tutorial-card";

/** Cards shown before "Show more": phone 4, tablet 6, desktop 9 (Figma Kept pages P/T/D). */
const SHOWN = 9;
const hideFrom = (i: number) => (i >= 6 ? "hidden lg:flex" : i >= 4 ? "hidden sm:flex" : "");

/**
 * Topic chips and the tutorial grid (Figma "Topic filter" + "Tutorial grid", 438:7322).
 * Chips wrap from tablet up and scroll sideways on phone.
 */
export function TutorialBrowser({ tutorials }: { tutorials: Tutorial[] }) {
  const [topic, setTopic] = useState<TutorialCategory | "all">("all");
  const [expanded, setExpanded] = useState(false);

  const list = topic === "all" ? tutorials : tutorials.filter((t) => t.category === topic);
  const collapsed = !expanded && list.length > 4;

  return (
    <>
      <div className="container-site pb-8">
        <div
          role="group"
          aria-label="Filter by topic"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {tutorialCategories.map((c) => {
            const on = c.id === topic;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setTopic(c.id);
                  setExpanded(false);
                }}
                className={`flex min-h-11 shrink-0 items-center rounded-full border px-[18px] text-[0.9375rem] leading-[1.4] font-semibold whitespace-nowrap transition-colors ${
                  on ? "border-ink bg-ink text-cream" : "border-rule text-ink hover:border-ink"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="container-site pb-16 lg:pb-[96px]">
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {list.map((t, i) => {
            if (collapsed && i >= SHOWN) return null;
            return (
              <li key={t.slug} className={`flex ${collapsed ? hideFrom(i) : ""}`}>
                <TutorialCard tutorial={t} className="w-full" />
              </li>
            );
          })}
        </ul>
        {collapsed && (
          <div
            className={`flex justify-center pt-8 ${
              list.length <= 6 ? "sm:hidden" : list.length <= SHOWN ? "lg:hidden" : ""
            }`}
          >
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="border-ink text-ink hover:bg-ink hover:text-cream rounded-button text-label inline-flex min-h-12 w-full items-center justify-center border-[1.5px] px-[22px] py-3 font-bold transition duration-150 ease-out sm:w-auto"
            >
              Show more tutorials
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/** "Prefer learning live?" band under the list (438:7402): company workshops and the free call. */
export function PreferLive({ bookUrl }: { bookUrl: string }) {
  return (
    <section className="bg-lilac py-16 lg:py-[72px]">
      <div className="container-site flex flex-col items-start gap-4">
        <h2 className="text-h2">Prefer learning live?</h2>
        <p className="text-body-l">We run hands-on workshops built around your team’s work.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="/workshops" className="w-full sm:w-auto">
            See workshops →
          </ButtonLink>
          <ButtonLink href={bookUrl} variant="secondary" className="w-full sm:w-auto">
            Book a free call
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
