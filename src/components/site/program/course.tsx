"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/*
 * Free course preview in the style of Mastra's learn pages (Figma "Course · AI-First
 * Operations" 166:2247 and "Course · Vibe Code Literacy" 155:3403): a lesson sidebar and a
 * main panel that shows the overview or one lesson, with previous / next. Desktop and
 * tablet show the sidebar beside the panel; phone swaps it for a "Lessons" picker.
 */

const EYEBROW_S = "text-eyebrow-s font-bold uppercase";
const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";

export type Lesson = {
  title: string;
  /** One line for the overview list; also the lesson's first paragraph. */
  desc: string;
  /** Second paragraph on the lesson page. */
  more: string;
  /** Cream icon for the navy badge, or "beads" for the Beads logo badge. */
  icon: string;
  /** Lesson visual (1728×820). */
  image: string;
  alt: string;
};
export type Module = { name: string; lessons: Lesson[] };

function Badge({ icon, size }: { icon: string; size: "sm" | "lg" }) {
  const box = size === "sm" ? "size-7" : "size-11";
  if (icon === "beads") {
    return (
      <span
        aria-hidden
        className={`bg-cream flex shrink-0 items-center justify-center rounded-full ${box}`}
      >
        {/* Beads logo mark, drawn as an image so it isn't read as small text */}
        <svg viewBox="0 0 28 28" className={size === "sm" ? "size-[17px]" : "size-7"}>
          <rect width="28" height="28" rx="7.4" fill="#25c2a0" />
          <text
            x="14"
            y="18.6"
            textAnchor="middle"
            fill="#fff"
            fontFamily="var(--font-sans)"
            fontWeight="700"
            fontSize="15.2"
          >
            bd
          </text>
        </svg>
      </span>
    );
  }
  const px = size === "sm" ? 14 : 22;
  return (
    <span className={`bg-navy flex shrink-0 items-center justify-center rounded-full ${box}`}>
      <img src={icon} alt="" width={px} height={px} style={{ width: px, height: px }} />
    </span>
  );
}

export function Course({
  code,
  sideTitle,
  title,
  intro,
  modules,
  eyebrow = "FREE COURSE · SELF-PACED",
  headingLevel = 3,
}: {
  /** Short course name in the sidebar eyebrow. */
  code: string;
  sideTitle: string;
  title: string;
  intro: string;
  modules: Module[];
  /** Overview eyebrow. */
  eyebrow?: string;
  /** Level of the course and lesson titles (modules sit one below). 3 inside a page
   * section, 2 on the course's own page and in the pop-up. */
  headingLevel?: 2 | 3;
}) {
  const H = `h${headingLevel}` as "h2" | "h3";
  const Hm = `h${headingLevel + 1}` as "h3" | "h4";
  const lessons = modules.flatMap((m, mi) =>
    m.lessons.map((l) => ({ ...l, module: m.name, moduleNo: mi + 1 }))
  );
  const total = lessons.length;
  // 0 = overview, 1..total = lesson number
  const [page, setPage] = useState(0);
  const panel = useRef<HTMLDivElement>(null);

  const go = (n: number) => {
    setPage(n);
    // Bring the panel's top into view if it is under the header or low on screen
    const el = panel.current;
    const top = el?.getBoundingClientRect().top ?? 0;
    if (el && (top < 80 || top > window.innerHeight * 0.4)) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const lesson = page > 0 ? lessons[page - 1] : null;
  const numberOf = (l: Lesson) => lessons.findIndex((x) => x.title === l.title) + 1;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
      {/* Sidebar */}
      <nav
        aria-label={`${title} lessons`}
        className="border-rule flex w-full shrink-0 flex-col gap-1 rounded-[16px] border bg-white px-5 py-[22px] sm:w-[232px] sm:px-4 lg:w-[296px] lg:px-5"
      >
        <p className={`${EYEBROW_S} text-rust`}>{code}</p>
        <p className="text-h5 font-serif font-semibold">{sideTitle}</p>
        <p className="text-meta text-muted">0 of {total} lessons completed</p>
        <span aria-hidden className="bg-lilac mt-1 h-1.5 w-full rounded-[3px]" />

        {/* Phone: lesson picker */}
        <label className="mt-3 sm:hidden">
          <span className="sr-only">Go to a lesson</span>
          <select
            value={page}
            onChange={(e) => go(Number(e.target.value))}
            className="border-rule bg-paper text-label-s min-h-12 w-full rounded-[10px] border px-4 font-bold"
          >
            <option value={0}>Lessons · {total}</option>
            {modules.map((m, mi) => (
              <optgroup key={m.name} label={`Module ${mi + 1} · ${m.name}`}>
                {m.lessons.map((l) => {
                  const i = numberOf(l);
                  return (
                    <option key={l.title} value={i}>
                      {String(i).padStart(2, "0")} · {l.title}
                    </option>
                  );
                })}
              </optgroup>
            ))}
          </select>
        </label>

        {/* Tablet + desktop: full list */}
        <ul className="mt-2 hidden flex-col gap-1 sm:flex">
          <li>
            <button
              type="button"
              onClick={() => go(0)}
              aria-current={page === 0 ? "page" : undefined}
              className={`text-label-s flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-[7px] text-left font-bold ${
                page === 0 ? "bg-lilac" : "hover:bg-lilac-mist"
              }`}
            >
              <img src="/site/icons/course/book-open-rust.svg" alt="" width={16} height={16} />
              Overview
            </button>
          </li>
          {modules.map((m) => (
            <li key={m.name} className="mt-2">
              <p className={`${EYEBROW_S} text-muted mb-1`}>{m.name}</p>
              <ul className="flex flex-col gap-1">
                {m.lessons.map((l) => {
                  const i = numberOf(l);
                  const on = page === i;
                  return (
                    <li key={l.title}>
                      <button
                        type="button"
                        onClick={() => go(i)}
                        aria-current={on ? "page" : undefined}
                        className={`text-body-s flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-[7px] text-left ${
                          on ? "bg-lilac font-bold" : "hover:bg-lilac-mist"
                        }`}
                      >
                        <img
                          src="/site/icons/course/dot.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="shrink-0"
                        />
                        {l.title}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      {/* Main panel */}
      <div
        ref={panel}
        aria-live="polite"
        className="border-rule flex min-w-0 flex-1 scroll-mt-24 flex-col items-start gap-[18px] rounded-[16px] border bg-white px-5 py-7 sm:px-7 lg:px-12 lg:py-10"
      >
        {lesson ? (
          <>
            <p className={`${EYEBROW} text-rust`}>
              Module {lesson.moduleNo} · {lesson.module} · Lesson {page} of {total}
            </p>
            <div className="flex items-center gap-3.5">
              <Badge icon={lesson.icon} size="lg" />
              <H className="text-h2">{lesson.title}</H>
            </div>
            <Image
              key={lesson.image}
              src={lesson.image}
              alt={lesson.alt}
              width={1728}
              height={820}
              sizes="(min-width: 1024px) 864px, 100vw"
              className="w-full rounded-[12px]"
            />
            <p className="text-body-l">{lesson.desc}</p>
            <p className="text-body-l">{lesson.more}</p>
            <div className="flex w-full flex-col items-start gap-3 pt-2 sm:flex-row sm:justify-between">
              <button
                type="button"
                onClick={() => go(page - 1)}
                className="border-rule text-label-s hover:bg-lilac-mist min-h-11 rounded-[8px] border bg-white px-4 font-bold"
              >
                ← {page === 1 ? "Overview" : lessons[page - 2].title}
              </button>
              {page < total && (
                <button
                  type="button"
                  onClick={() => go(page + 1)}
                  className="bg-burnt-orange text-label-s text-cream hover:bg-rust min-h-11 rounded-[8px] px-4 text-left font-bold"
                >
                  Next: {lessons[page].title} →
                </button>
              )}
            </div>
          </>
        ) : (
          <>
            <p className={`${EYEBROW} text-rust`}>{eyebrow}</p>
            <H className="text-h1">{title}</H>
            <p className="text-body-l">{intro}</p>
            <button
              type="button"
              onClick={() => go(1)}
              className="bg-burnt-orange text-label text-cream hover:bg-rust min-h-11 rounded-[8px] px-[22px] py-3 font-bold"
            >
              Start the first lesson →
            </button>
            {modules.map((m, mi) => (
              <div key={m.name} className="flex w-full flex-col gap-1.5 pt-2.5">
                <p className={`${EYEBROW_S} text-rust`}>Module {mi + 1}</p>
                <Hm className="text-h4">{m.name}</Hm>
                <ul>
                  {m.lessons.map((l) => {
                    const i = numberOf(l);
                    return (
                      <li key={l.title} className="border-rule border-b">
                        <button
                          type="button"
                          onClick={() => go(i)}
                          className="group grid w-full grid-cols-[auto_auto_1fr] items-center gap-x-3.5 gap-y-1 py-2 text-left lg:flex"
                        >
                          <span className="text-label-xs text-rust w-5 font-bold">
                            {String(i).padStart(2, "0")}
                          </span>
                          <Badge icon={l.icon} size="sm" />
                          <span className="text-label-m font-bold group-hover:underline lg:whitespace-nowrap">
                            {l.title}
                          </span>
                          <span className="text-body-xs text-muted col-span-3 lg:flex-1 lg:text-right">
                            {l.desc}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
