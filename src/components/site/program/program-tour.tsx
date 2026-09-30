"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type TourPart = {
  title: string;
  tag: string;
  icon: string; // 18px cream icon for the tab
  iconLarge: string; // 22px cream icon for the panel header
  image: string; // 1768×840 visual
  alt: string;
  body: [string, string];
};

/**
 * "How it runs" program tour (Figma component "Program tour (click the tabs)" 89:189).
 * Desktop: index tabs down the left of the notebook page. Tablet/phone: the tabs
 * become a swipeable chip row above the page. Keyboard: arrow keys move between tabs.
 */
export function ProgramTour({ weeks, parts }: { weeks: string; parts: TourPart[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const part = parts[active];

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let next = step === undefined ? undefined : (i + step + parts.length) % parts.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = parts.length - 1;
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="bg-cream sm:py-section py-16">
      <div className="container-site flex flex-col gap-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 className="text-h2">How it runs</h2>
          <p className="text-label-xs text-rust font-bold">
            {weeks} · <span className="lg:hidden">TAP</span>
            <span className="hidden lg:inline">CLICK</span> A TAB
          </p>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-0">
          <div
            role="tablist"
            aria-label="Parts of the program"
            className="-mx-[var(--spacing-page)] flex snap-x gap-2 overflow-x-auto px-[var(--spacing-page)] [scrollbar-width:none] lg:mx-0 lg:w-[300px] lg:shrink-0 lg:snap-none lg:flex-col lg:overflow-visible lg:px-0 lg:pt-6"
          >
            {parts.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tour-tab-${i}`}
                  aria-selected={on}
                  aria-controls="tour-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`flex shrink-0 snap-start items-center gap-3.5 rounded-[12px] px-6 py-4 text-left transition-colors lg:w-full lg:rounded-r-none ${
                    on ? "bg-white" : "bg-lilac-line opacity-85 hover:opacity-100"
                  }`}
                >
                  <span className="bg-navy flex size-9 shrink-0 items-center justify-center rounded-full">
                    <img src={p.icon} alt="" width={18} height={18} className="size-[18px]" />
                  </span>
                  <span className="flex flex-col gap-0.5 whitespace-nowrap">
                    <span className="text-label-xs text-rust font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-h5 font-serif font-semibold">{p.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="tour-panel"
            role="tabpanel"
            aria-labelledby={`tour-tab-${active}`}
            className="shadow-card-soft flex min-w-0 flex-1 flex-col gap-5 rounded-[16px] bg-white px-5 pt-6 pb-8 sm:px-8 lg:px-12 lg:pt-10 lg:pb-12"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3.5">
                <span className="bg-navy flex size-11 shrink-0 items-center justify-center rounded-full">
                  <img src={part.iconLarge} alt="" width={22} height={22} className="size-[22px]" />
                </span>
                <h3 className="text-h3">{part.title}</h3>
              </div>
              <p className="text-label-xs text-rust font-bold">{part.tag}</p>
            </div>
            <Image
              key={part.image}
              src={part.image}
              alt={part.alt}
              width={1768}
              height={840}
              sizes="(min-width: 1024px) 884px, 100vw"
              className="w-full rounded-[12px]"
            />
            <p className="text-body-l">{part.body[0]}</p>
            <p className="text-body-l">{part.body[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
