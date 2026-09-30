import type { Tool } from "./program-sections";

const TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];

/**
 * "Works with" as a two-row tool marquee (Figma AI Automation 96:394). The top row drifts
 * left to right, the bottom row right to left; both pause on hover and fade at the edges.
 * Reduced motion: the rows stop and wrap so every tool is visible.
 */
export function ToolMarquee({ intro, rows }: { intro: string; rows: [Tool[], Tool[]] }) {
  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">Works with</h2>
        <p className="text-body-l max-w-[1120px]">{intro}</p>
      </div>
      <div className="group relative mt-8 flex flex-col gap-5 overflow-hidden pb-6">
        {rows.map((row, r) => (
          <ul
            key={r}
            className={`flex w-max group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6 ${
              r === 0
                ? "motion-safe:animate-[marquee_70s_linear_infinite_reverse]"
                : "motion-safe:animate-[marquee_70s_linear_infinite]"
            }`}
          >
            {[...row, ...row].map((t, i) => (
              <li
                key={`${t.name}-${i}`}
                aria-hidden={i >= row.length || undefined}
                className={`relative w-[224px] shrink-0 px-3 pt-3 motion-reduce:w-1/2 motion-reduce:px-2 sm:motion-reduce:w-[224px] sm:motion-reduce:px-3 ${i >= row.length ? "motion-reduce:hidden" : ""}`}
              >
                <div
                  className={`shadow-card flex h-[216px] flex-col items-center justify-center gap-3 rounded-[5px] bg-white px-2 text-center ${TILT[i % 4]}`}
                >
                  <span className="border-rule bg-paper flex size-[77px] items-center justify-center rounded-full border">
                    <img
                      src={t.logo}
                      alt=""
                      width={35}
                      height={35}
                      className="h-[35px] w-auto max-w-[40px]"
                    />
                  </span>
                  <h3 className="text-h5">{t.name}</h3>
                  <p className="text-caption">{t.maker}</p>
                </div>
                <span
                  aria-hidden
                  className="bg-tape absolute top-0 left-1/2 h-[21px] w-[72px] -translate-x-1/2 rotate-3 opacity-85"
                />
              </li>
            ))}
          </ul>
        ))}
        <span
          aria-hidden
          className="from-lilac pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r to-transparent motion-reduce:hidden sm:w-[120px]"
        />
        <span
          aria-hidden
          className="from-lilac pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l to-transparent motion-reduce:hidden sm:w-[120px]"
        />
      </div>
    </section>
  );
}
