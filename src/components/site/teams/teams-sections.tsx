import Image from "next/image";
import Link from "next/link";
import { LottiePlay } from "../lottie-play";

/* Figma "Page · Otaku for Teams" (Desktop 232:3998, Phone 337:11691). */

const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";

export type IconCard = {
  icon: string;
  title: string;
  body: string;
  /** Looping scene at the top of the card in place of the icon:
   * /site/motion/<motion>.json, with <motion>.webp as the reduced-motion still (746×600). */
  motion?: string;
};

/**
 * Navy section with three paper cards ("Why all year" 232:4032, "Just for companies"
 * 232:4700). Three across from tablet up, stacked on phone.
 */
export function IconCards({
  eyebrow,
  title,
  intro,
  cards,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  cards: IconCard[];
}) {
  return (
    <section className="bg-navy text-cream py-16 sm:py-[110px]">
      <div className="container-site flex flex-col items-center gap-[18px] text-center">
        <p className={`${EYEBROW} text-peach`}>{eyebrow}</p>
        <h2 className="text-h1">{title}</h2>
        <p className="text-body-l max-w-[720px]">{intro}</p>
        <ul className="mt-6 grid w-full gap-6 text-left sm:mt-[26px] sm:grid-cols-3 lg:px-4">
          {cards.map((c, i) => (
            <li
              key={c.title}
              className={`bg-paper text-ink flex flex-col gap-3.5 rounded-[16px] ${
                c.motion ? "px-4 pt-4 pb-8 [&>:not(:first-child)]:px-3.5" : "px-[30px] py-8"
              }`}
            >
              {c.motion ? (
                <LottiePlay
                  src={`/site/motion/${c.motion}.json`}
                  delayMs={i * 120}
                  loop
                  fit="cover"
                  className="aspect-[373/300] w-full overflow-hidden rounded-[10px] bg-[#faf5eb]"
                  still={
                    <Image
                      src={`/site/motion/${c.motion}.webp`}
                      alt=""
                      width={746}
                      height={600}
                      sizes="(min-width: 40rem) 33vw, 100vw"
                      className="size-full object-cover"
                    />
                  }
                />
              ) : (
                <span className="bg-navy flex size-12 shrink-0 items-center justify-center rounded-full">
                  <img src={c.icon} alt="" width={22} height={22} className="size-[22px]" />
                </span>
              )}
              <h3 className="text-h4">{c.title}</h3>
              <p className="text-body-m">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type ProgramCard = {
  href: string;
  icon: string;
  title: string;
  body: string;
  /** Small label above the title (About "The ways to work with us"). */
  eyebrow?: string;
  /** Link text; defaults to "See program →". */
  cta?: string;
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** The four programs, as "Prefer a focused program?" / "Want more than one session?" show them. */
export const PROGRAM_CARDS: ProgramCard[] = [
  {
    href: "/programs/ai-education",
    icon: I("lightbulb-lg"),
    title: "AI Education",
    body: "You already use AI. Now make it earn its keep.",
  },
  {
    href: "/programs/ai-cowork",
    icon: I("handshake-lg"),
    title: "AI Cowork",
    body: "You’re using it well. Now hand it the work.",
  },
  {
    href: "/programs/ai-automation",
    icon: I("workflow-lg"),
    title: "AI Automation",
    body: "You’ve hit what the tool can do. Build past it.",
  },
  {
    href: "/programs/production-ready-agents",
    icon: I("server-lg"),
    title: "Production-Ready Agents",
    body: "Anyone can get an agent working once. This is how you run one.",
  },
];

const CARD_TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];

/**
 * "Prefer a focused program?" (232:4058): the four programs as taped index cards that
 * link to their pages. Four across on desktop, 2×2 on tablet, stacked on phone. About
 * reuses it for "The ways to work with us" (110:1673): seven cards on cream, wrapping
 * four then three.
 */
export function ProgramCards({
  title,
  intro,
  cards = PROGRAM_CARDS,
  id,
  tone = "lilac",
}: {
  title: string;
  intro?: string;
  cards?: ProgramCard[];
  id?: string;
  tone?: "lilac" | "cream";
}) {
  return (
    <section
      id={id}
      className={`sm:py-section scroll-mt-24 py-16 ${tone === "cream" ? "bg-cream" : "bg-lilac"}`}
    >
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">{title}</h2>
        {intro && <p className="text-body-l">{intro}</p>}
        <ul className="grid w-full max-w-[560px] grid-cols-1 justify-items-center gap-x-6 gap-y-10 pt-6 sm:grid-cols-2 lg:flex lg:max-w-[1176px] lg:flex-wrap lg:items-start lg:justify-center lg:gap-x-[var(--spacing-grid)] lg:gap-y-7">
          {cards.map((c, i) => (
            <li
              key={c.title}
              className="relative w-full max-w-[320px] pt-3 sm:max-w-[250px] lg:w-[250px]"
            >
              <Link
                href={c.href}
                className={`shadow-card hover:shadow-paper group flex h-full flex-col items-center justify-center gap-3.5 rounded-[6px] bg-white px-7 py-[30px] transition-[box-shadow,translate] duration-150 motion-safe:hover:-translate-y-px lg:h-[296px] ${CARD_TILT[i % 4]}`}
              >
                <span className="bg-lilac flex size-14 shrink-0 items-center justify-center rounded-full">
                  <img src={c.icon} alt="" width={28} height={28} className="size-7" />
                </span>
                {c.eyebrow && (
                  <span className="text-eyebrow text-rust font-bold tracking-[0.08em]">
                    {c.eyebrow}
                  </span>
                )}
                <h3
                  className={`flex items-center justify-center ${
                    c.title.length > 14 ? "text-h5" : "text-h4"
                  } lg:min-h-[58px]`}
                >
                  {c.title}
                </h3>
                <p className="text-body-s">{c.body}</p>
                <span className="text-label-s text-rust font-bold group-hover:underline">
                  {c.cta ?? "See program →"}
                </span>
              </Link>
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
