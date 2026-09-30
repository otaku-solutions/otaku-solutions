"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export type TourPart = {
  title: string;
  tabLabel?: string; // shorter name for the desktop tab, when Figma uses one
  tag: string;
  icon: string; // 18px cream icon for the tab
  iconLarge: string; // 22px cream icon for the panel header
  image?: string; // 1768×840 visual
  alt?: string;
  visual?: React.ReactNode; // coded visual in place of the image (Services)
  body: [string, string];
  /** Action beside the text, e.g. "View the course →" on the course tab. */
  cta?: React.ReactNode;
};

/**
 * "How it runs" program tour (Figma component "Program tour (click the tabs)" 89:189).
 * Desktop: index tabs down the left of the notebook page (arrow keys move between
 * tabs). Tablet/phone: all parts stacked as their own cards, nothing to tap.
 */
export function ProgramTour({
  weeks,
  parts,
  heading = "How it runs",
  label = "Parts of the program",
}: {
  weeks: string;
  parts: TourPart[];
  heading?: string;
  label?: string;
}) {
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
          <h2 className="text-h2">{heading}</h2>
          <p className="text-label-xs text-rust font-bold">
            {weeks}
            <span className="hidden lg:inline"> · CLICK A TAB</span>
          </p>
        </div>

        {/* Tablet + phone: all parts stacked, no tabs */}
        <ol className="flex flex-col gap-6 lg:hidden">
          {parts.map((p, i) => (
            <li key={p.title}>
              <PartCard part={p} number={i + 1} />
            </li>
          ))}
        </ol>

        {/* Desktop: index tabs down the left of the notebook page */}
        <div className="hidden lg:flex lg:items-start">
          <div
            role="tablist"
            aria-label={label}
            className="flex w-[300px] shrink-0 flex-col gap-2 pt-6"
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
                  className={`flex w-full items-center gap-3.5 rounded-l-[12px] px-6 text-left transition-colors ${
                    parts.length > 5 ? "py-3" : "py-4"
                  } ${on ? "bg-white" : "bg-lilac-line opacity-85 hover:opacity-100"}`}
                >
                  <span className="bg-navy flex size-9 shrink-0 items-center justify-center rounded-full">
                    <img src={p.icon} alt="" width={18} height={18} className="size-[18px]" />
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-label-xs text-rust font-bold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-h5 font-serif font-semibold">
                      {p.tabLabel ?? p.title}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          <div
            id="tour-panel"
            role="tabpanel"
            aria-labelledby={`tour-tab-${active}`}
            className="min-w-0 flex-1"
          >
            <PartCard part={part} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** One part of the tour on its notebook page. `number` is shown when the parts are stacked. */
function PartCard({ part, number }: { part: TourPart; number?: number }) {
  return (
    <div className="shadow-card-soft flex flex-col gap-5 rounded-[16px] bg-white px-5 pt-6 pb-8 sm:px-8 lg:px-12 lg:pt-10 lg:pb-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <span className="bg-navy flex size-11 shrink-0 items-center justify-center rounded-full">
            <img src={part.iconLarge} alt="" width={22} height={22} className="size-[22px]" />
          </span>
          <div className="flex flex-col">
            {number !== undefined && (
              <span className="text-label-xs text-rust font-bold">
                {String(number).padStart(2, "0")}
              </span>
            )}
            <h3 className="text-h3">{part.title}</h3>
          </div>
        </div>
        <p className="text-label-xs text-rust font-bold">{part.tag}</p>
      </div>
      {part.visual ??
        (part.image && (
          <Image
            key={part.image}
            src={part.image}
            alt={part.alt ?? ""}
            width={1768}
            height={840}
            sizes="(min-width: 1024px) 884px, 100vw"
            className="w-full rounded-[12px]"
          />
        ))}
      {part.cta ? (
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="flex flex-col gap-5">
            <p className="text-body-l">{part.body[0]}</p>
            <p className="text-body-l">{part.body[1]}</p>
          </div>
          <div className="shrink-0">{part.cta}</div>
        </div>
      ) : (
        <>
          <p className="text-body-l">{part.body[0]}</p>
          <p className="text-body-l">{part.body[1]}</p>
        </>
      )}
    </div>
  );
}
