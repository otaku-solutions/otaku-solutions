import Link from "next/link";
import { RULE } from "../program/program-sections";
import { BUY_HOURS_URL } from "../nav-data";

/* Figma "Page · Services" (Desktop 16:146) sections that only the Services page uses. */

const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";

/** Small navy label on the tour visuals ("RECOMMENDED", "SAME DAY", "ALL FOUR PROGRAMS"). */
export function NavyTag({
  children,
  small = false,
}: {
  children: React.ReactNode;
  small?: boolean;
}) {
  return (
    <span
      className={`bg-navy text-cream-deep inline-flex rounded-[12px] leading-[1.4] font-bold tracking-[0.08em] whitespace-nowrap ${
        small ? "px-2.5 py-1 text-[0.6875rem]" : "text-eyebrow px-3 py-1.5"
      }`}
    >
      {children}
    </span>
  );
}

export type VisualItem = { icon: string; text: string; highlight?: boolean; tag?: string };

/**
 * Tour visual (Figma "Visual · Education / Consulting / Development", 106:439 / 106:500 / 106:571):
 * a cream card of white rows on the navy panel. Coded rather than exported so the text stays text.
 */
export function ServiceVisual({
  eyebrow,
  title,
  items,
  note,
  pill,
  small = false,
}: {
  eyebrow?: string;
  title: string;
  /** Navy pill beside the title (Retainer "The library · ALL FOUR PROGRAMS"). */
  pill?: string;
  /** Smaller title and rows (Membership "The community" thread). */
  small?: boolean;
  items: VisualItem[];
  note?: string;
}) {
  return (
    <div className="bg-navy flex w-full items-center justify-center rounded-[12px] px-4 py-8 sm:px-8 lg:h-[420px] lg:py-0">
      <div className="bg-cream-deep flex max-w-full flex-col items-start gap-3 rounded-[16px] px-5 py-6 sm:px-10 sm:py-7">
        {eyebrow && <p className={`${EYEBROW} text-rust`}>{eyebrow}</p>}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className={`${small ? "text-h4" : "text-h3"} font-serif font-semibold`}>{title}</p>
          {pill && <NavyTag>{pill}</NavyTag>}
        </div>
        <ul className="flex flex-col items-start gap-3">
          {items.map((it) => (
            <li
              key={it.text}
              className={`flex items-center gap-3 rounded-[10px] px-[18px] py-2.5 ${
                it.highlight ? "bg-highlight-yellow" : "bg-white"
              }`}
            >
              <img src={it.icon} alt="" width={18} height={18} className="size-[18px] shrink-0" />
              <span className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className={small ? "text-body-m" : "text-body-m sm:text-body-l"}>
                  {it.text}
                </span>
                {it.tag && <NavyTag small>{it.tag}</NavyTag>}
              </span>
            </li>
          ))}
        </ul>
        {note && <p className="text-caption text-muted">{note}</p>}
      </div>
    </div>
  );
}

export type BlockCard = {
  icon: string;
  eyebrow: string;
  title: string;
  price?: string;
  unit?: string;
  body: string;
  highlight?: boolean;
};

const CARD_TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];

/** "How the block of hours works" (108:1013): the rate plus the three blocks as taped index cards. */
export function BlockOfHours({ cards }: { cards: BlockCard[] }) {
  return (
    <IndexCards
      heading="How the block of hours works"
      intro="One rate and one block of hours for all three services. It’s a way to pay, not a bundle: use the hours on whichever service you need."
      cards={cards}
      action={{ href: BUY_HOURS_URL, label: "Buy hours" }}
      footer={{
        href: "/retainer",
        label: "Ongoing work with no end date? That’s what the Retainer is for. →",
      }}
    />
  );
}

/** Taped index cards on cream, each with a big figure (the block of hours; the partner rates). */
export function IndexCards({
  heading,
  intro,
  cards,
  action,
  footer,
  id,
  growToFit = false,
}: {
  heading: string;
  intro: string;
  cards: BlockCard[];
  /** Primary button under the cards, opening an external page in a new tab. */
  action?: { href: string; label: string };
  footer?: { href: string; label: string };
  id?: string;
  /** Cards grow past the standard height when their text needs it. */
  growToFit?: boolean;
}) {
  return (
    <section id={id} className="bg-cream sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">{heading}</h2>
        <p className="text-body-l max-w-[1000px]">{intro}</p>
        <ul className="grid w-full max-w-[560px] grid-cols-1 justify-items-center gap-x-6 gap-y-10 pt-6 min-[480px]:grid-cols-2 lg:flex lg:max-w-none lg:items-start lg:justify-center lg:gap-[var(--spacing-grid)]">
          {cards.map((c, i) => (
            <li key={c.title} className="relative w-full max-w-[250px] pt-3 lg:w-[250px]">
              <div
                className={`shadow-card flex h-full flex-col items-center gap-3.5 rounded-[6px] px-7 py-[30px] ${
                  growToFit ? "lg:min-h-[364px]" : "lg:h-[364px]"
                } ${c.highlight ? "bg-pale-yellow" : "bg-white"} ${CARD_TILT[i % 4]}`}
              >
                <span className="bg-lilac flex size-14 shrink-0 items-center justify-center rounded-full">
                  <img src={c.icon} alt="" width={28} height={28} className="size-7" />
                </span>
                <p className={`${EYEBROW} text-rust`}>{c.eyebrow}</p>
                <h3 className="text-h4">{c.title}</h3>
                {c.price && (
                  <p className="text-h1 font-serif leading-[1.1] font-semibold">{c.price}</p>
                )}
                {c.unit && <p className="text-body-s text-muted">{c.unit}</p>}
                <p className="text-body-s">{c.body}</p>
              </div>
              <span
                aria-hidden
                className="bg-tape absolute top-0 left-1/2 h-[26px] w-[90px] -translate-x-1/2 rotate-3 opacity-85"
              />
            </li>
          ))}
        </ul>
        {action && (
          <a
            href={action.href}
            target="_blank"
            rel="noopener"
            className="rounded-button bg-rust text-label-m text-cream flex min-h-[52px] items-center justify-center px-8 py-3.5 font-bold hover:opacity-90"
          >
            {action.label}
          </a>
        )}
        {footer && (
          <Link
            href={footer.href}
            className="text-label text-rust font-bold underline-offset-2 hover:underline"
          >
            {footer.label}
          </Link>
        )}
      </div>
    </section>
  );
}

export type Step = { icon: string; title: string; body: string };

/**
 * "How an engagement runs" (108:1190): numbered rows on a ruled page. The Retainer's
 * "How it works" (110:1061) uses it with Roman numerals and no footnote.
 */
export function EngagementSteps({
  steps,
  footnote,
  heading = "How an engagement runs",
  numerals,
}: {
  steps: Step[];
  footnote?: string;
  heading?: string;
  numerals?: string[];
}) {
  return (
    <section className="bg-cream sm:py-section py-16">
      <div className="container-site">
        <div className="bg-paper rounded-[6px] px-5 py-10 sm:px-10 lg:py-12 lg:pr-14 lg:pl-24">
          <h2 className="text-h2">{heading}</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.title} className={`flex gap-4 border-b py-6 sm:gap-7 ${RULE}`}>
                <div className="flex w-11 shrink-0 flex-col items-center gap-3 sm:w-auto sm:flex-row sm:items-start sm:gap-7">
                  <span aria-hidden className="text-h3 text-rust font-serif font-semibold sm:w-12">
                    {numerals?.[i] ?? String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="bg-lilac flex size-11 shrink-0 items-center justify-center rounded-full">
                    <img src={s.icon} alt="" width={22} height={22} className="size-[22px]" />
                  </span>
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <h3 className="text-label-l font-sans font-bold">{s.title}</h3>
                  <p className="text-body-m">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          {footnote && <p className="text-label-s text-rust mt-5 font-bold">{footnote}</p>}
        </div>
      </div>
    </section>
  );
}
