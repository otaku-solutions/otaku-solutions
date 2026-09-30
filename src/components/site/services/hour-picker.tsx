"use client";

import { useState } from "react";

type Service = "Development" | "Consulting" | "Education";

const SERVICES: Record<Service, { bg: string; icon: string; iconMd: string }> = {
  Development: {
    bg: "bg-peach",
    icon: "/site/icons/hammer-ink.svg",
    iconMd: "/site/icons/hammer-ink-md.svg",
  },
  Consulting: {
    bg: "bg-highlight-yellow",
    icon: "/site/icons/compass-ink.svg",
    iconMd: "/site/icons/compass-ink-md.svg",
  },
  Education: {
    bg: "bg-lilac",
    icon: "/site/icons/graduation-cap-ink.svg",
    iconMd: "/site/icons/graduation-cap-ink-md.svg",
  },
};
const ORDER = Object.keys(SERVICES) as Service[];
const START: Service[] = ["Development", "Development", "Development", "Consulting", "Education"];

/** "3 hours of development, 1 of consulting, 1 of education." */
function summary(counts: [Service, number][]) {
  if (counts.length === 1) return `All 5 hours of ${counts[0][0].toLowerCase()}.`;
  const parts = counts.map(([s, n], i) =>
    i === 0
      ? `${n} ${n === 1 ? "hour" : "hours"} of ${s.toLowerCase()}`
      : `${n} of ${s.toLowerCase()}`
  );
  return `${parts.join(", ")}.`;
}

/**
 * "Every hour goes to whichever service you need" (Figma 131:1427). The hour pickers work:
 * change an hour and the bar beside it re-splits.
 */
export function EveryHour() {
  const [hours, setHours] = useState<Service[]>(START);
  const counts = ORDER.map(
    (s) => [s, hours.filter((h) => h === s).length] as [Service, number]
  ).filter(([, n]) => n > 0);

  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-start gap-5">
        <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">HOW YOUR HOURS WORK</p>
        <h2 className="text-h2">Every hour goes to whichever service you need</h2>
        <p className="text-body-l max-w-[900px]">
          Book hours, then decide what each one is for. Education, consulting or development: pick
          it hour by hour, in any mix, and change it as the work changes.
        </p>

        <div className="bg-navy flex w-full flex-col items-center gap-10 rounded-[16px] px-4 py-8 sm:px-10 sm:py-12 lg:flex-row lg:justify-center lg:gap-14 lg:px-14">
          {/* Your 5-hour block */}
          <div className="bg-cream flex w-full max-w-[360px] flex-col gap-3 rounded-[16px] px-4 py-6 sm:px-8 sm:py-7 lg:w-auto lg:max-w-none">
            <p className="text-eyebrow text-rust font-bold tracking-[0.08em]">YOUR 5-HOUR BLOCK</p>
            <ol className="flex flex-col gap-3">
              {hours.map((h, i) => (
                <li
                  key={i}
                  className="bg-paper flex items-center justify-between gap-3 rounded-[10px] px-4 py-3"
                >
                  <label htmlFor={`hour-${i}`} className="text-label-m font-bold whitespace-nowrap">
                    Hour {i + 1}
                  </label>
                  <span
                    className={`has-[:focus-visible]:outline-ink relative flex min-h-11 items-center gap-2.5 rounded-[20px] pr-8 pl-3.5 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${SERVICES[h].bg}`}
                  >
                    <img
                      src={SERVICES[h].icon}
                      alt=""
                      width={18}
                      height={18}
                      className="size-[18px]"
                    />
                    <span aria-hidden className="text-label-s font-bold">
                      {h}
                    </span>
                    <span aria-hidden className="text-label-s absolute right-3.5 font-bold">
                      ▾
                    </span>
                    <select
                      id={`hour-${i}`}
                      value={h}
                      onChange={(e) =>
                        setHours((cur) =>
                          cur.map((v, j) => (j === i ? (e.target.value as Service) : v))
                        )
                      }
                      className="absolute inset-0 cursor-pointer rounded-[20px] opacity-0"
                    >
                      {ORDER.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* How it adds up */}
          <div className="flex w-full max-w-[516px] flex-col gap-[18px]">
            <p className="text-eyebrow text-peach font-bold tracking-[0.08em]">HOW IT ADDS UP</p>
            <div className="flex flex-col gap-2.5">
              <div className="flex gap-1" aria-hidden>
                {counts.map(([s, n]) => (
                  <span
                    key={s}
                    style={{ flexGrow: n }}
                    className={`flex h-11 basis-0 items-center justify-center rounded-[8px] transition-[flex-grow] duration-300 ${SERVICES[s].bg}`}
                  >
                    <img
                      src={SERVICES[s].iconMd}
                      alt=""
                      width={20}
                      height={20}
                      className="size-5"
                    />
                  </span>
                ))}
              </div>
              <p className="text-body-m text-cream" aria-live="polite">
                {summary(counts)}
              </p>
            </div>
            <div className="flex flex-col gap-2.5">
              <span
                aria-hidden
                className="bg-lilac flex h-11 items-center justify-center rounded-[8px]"
              >
                <img
                  src={SERVICES.Education.iconMd}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5"
                />
              </span>
              <p className="text-body-m text-cream">Or all 5 hours on one service.</p>
            </div>
            <ul className="flex flex-wrap gap-x-[18px] gap-y-2">
              {ORDER.map((s) => (
                <li key={s} className="text-label-xs text-cream flex items-center gap-2 font-bold">
                  <span aria-hidden className={`size-3.5 rounded-full ${SERVICES[s].bg}`} />
                  {s}
                </li>
              ))}
            </ul>
            <p className="text-caption text-[#ded6f2]">Example</p>
          </div>
        </div>
      </div>
    </section>
  );
}
