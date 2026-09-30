import Link from "next/link";
import { ButtonLink } from "../button";
import { BOOK_CALL_URL } from "../nav-data";

/* Figma program page sections (AI Education: 95:81 → 95:192, tablet 323:7639…, phone 323:8274…). */

/** Rule colour of the ruled notebook pages (Figma "placeholder/slot-blue"). */
const RULE = "border-[#737fd6]";

function IconBadge({
  icon,
  size = 44,
  tone = "lilac",
}: {
  icon: string;
  size?: 44 | 48;
  tone?: "lilac" | "navy";
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full ${size === 48 ? "size-12" : "size-11"} ${
        tone === "navy" ? "bg-navy" : "bg-lilac"
      }`}
    >
      <img src={icon} alt="" width={22} height={22} className="size-[22px]" />
    </span>
  );
}

/** "Enrolment note · is this you?" margin note. */
export function EnrolmentNote({ text }: { text: string }) {
  return (
    <section className="bg-cream py-12 sm:py-[72px]">
      <div className="container-site flex gap-5 sm:gap-7">
        <span aria-hidden className="bg-peach w-[3px] shrink-0" />
        <div className="flex flex-col gap-1.5">
          <p className="text-label-xxs text-rust font-bold">ENROLMENT NOTE · IS THIS YOU?</p>
          <p className="text-quote-m font-serif font-semibold italic">{text}</p>
        </div>
      </div>
    </section>
  );
}

export type Objective = {
  numeral: string;
  icon: string;
  title: string;
  body: string;
  note: string;
};

/** "Learning objectives" on a ruled page. */
export function LearningObjectives({ items }: { items: Objective[] }) {
  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site">
        <div className="bg-paper rounded-[6px] px-5 py-10 sm:px-10 lg:py-12 lg:pr-14 lg:pl-24">
          <h2 className="text-h2">Learning objectives</h2>
          <p className="text-body-l">By the end, you’ll be able to:</p>
          <ol>
            {items.map((o) => (
              <li key={o.numeral} className={`flex gap-4 border-b py-6 sm:gap-7 ${RULE}`}>
                <div className="flex w-11 shrink-0 flex-col items-center gap-3 sm:w-auto sm:flex-row sm:items-start sm:gap-7">
                  <span aria-hidden className="text-h3 text-rust font-serif font-semibold sm:w-12">
                    {o.numeral}
                  </span>
                  <IconBadge icon={o.icon} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1 lg:flex-row lg:justify-between lg:gap-7">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-label-l font-sans font-bold">{o.title}</h3>
                    <p className="text-body-m">{o.body}</p>
                  </div>
                  <p className="text-quote-s text-rust font-serif font-semibold italic lg:whitespace-nowrap">
                    ← {o.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export type WayCard = { icon: string; title: string; body: string };

/** "How we do it · Built around you." on navy. */
export function HowWeDoIt({ intro, cards }: { intro: string; cards: WayCard[] }) {
  return (
    <section className="bg-navy text-cream py-16 sm:py-[110px]">
      <div className="container-site flex flex-col gap-[18px] sm:items-center sm:text-center">
        <p className="eyebrow text-peach">HOW WE DO IT</p>
        <h2 className="text-h1">Built around you.</h2>
        <p className="text-body-l max-w-[720px]">{intro}</p>
        <ul className="mt-6 grid w-full gap-6 sm:mt-[26px] sm:grid-cols-3 sm:text-left">
          {cards.map((c) => (
            <li
              key={c.title}
              className="bg-paper text-ink flex flex-col gap-3.5 rounded-[16px] px-[30px] py-8"
            >
              <IconBadge icon={c.icon} size={48} tone="navy" />
              <h3 className="text-h4">{c.title}</h3>
              <p className="text-body-m">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type Tool = { logo: string; name: string; maker: string };

const CARD_TILT = ["rotate-[1.5deg]", "-rotate-1", "rotate-1", "rotate-[-1.5deg]"];
const TAPE_TILT = ["rotate-3", "-rotate-2", "rotate-2", "-rotate-3"];

/**
 * "Works with" taped index cards. Four tools: 250px cards on desktop. Five or more:
 * smaller 200px cards (Figma AI Cowork 96:182). Below desktop they sit two per row,
 * with an odd last card centred.
 */
export function WorksWith({ intro, tools }: { intro: string; tools: Tool[] }) {
  const compact = tools.length > 4;
  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">Works with</h2>
        <p className="text-body-l max-w-[860px]">{intro}</p>
        <ul
          className={`flex w-full max-w-[420px] flex-wrap justify-center gap-x-4 gap-y-8 pt-6 lg:max-w-none lg:flex-nowrap ${
            compact ? "lg:gap-6" : "lg:gap-[var(--spacing-grid)]"
          }`}
        >
          {tools.map((t, i) => (
            <li
              key={t.name}
              className={`relative flex w-[calc(50%-0.5rem)] justify-center pt-3 ${compact ? "lg:w-[200px]" : "lg:w-[250px]"}`}
            >
              <div
                className={`shadow-card flex aspect-[250/270] w-full flex-col items-center justify-center gap-2 rounded-[6px] bg-white px-2 sm:gap-3 ${CARD_TILT[i % 4]}`}
              >
                <span
                  className={`border-rule bg-paper flex size-16 items-center justify-center rounded-full border ${
                    compact ? "lg:size-[77px]" : "sm:size-24"
                  }`}
                >
                  <img
                    src={t.logo}
                    alt=""
                    width={44}
                    height={44}
                    className={`size-8 ${compact ? "lg:size-[35px]" : "sm:size-11"}`}
                  />
                </span>
                <h3 className={compact ? "text-h5" : "text-h3"}>{t.name}</h3>
                <p className={compact ? "text-caption" : "text-body-s"}>{t.maker}</p>
              </div>
              <span
                aria-hidden
                className={`bg-tape absolute top-0 left-1/2 -translate-x-1/2 opacity-85 ${
                  compact ? "h-[21px] w-[72px]" : "h-[26px] w-[90px]"
                } ${TAPE_TILT[i % 4]}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type Sticky = { icon: string; title: string; body: string };

const STICKY_TILT = [
  "rotate-1 sm:rotate-[2.5deg]",
  "-rotate-1 sm:rotate-[-1.5deg]",
  "rotate-1 sm:rotate-[1.5deg]",
];

/** "Why it sticks" sticky notes. */
export function WhyItSticks({ notes }: { notes: Sticky[] }) {
  return (
    <section className="bg-cream sm:py-section py-16">
      <div className="container-site flex flex-col gap-8">
        <h2 className="text-h2">Why it sticks</h2>
        <ul className="grid gap-8 py-4 sm:grid-cols-3 sm:gap-6 lg:gap-12">
          {notes.map((n, i) => (
            <li
              key={n.title}
              className={`bg-sticky-yellow shadow-paper flex min-h-[200px] flex-col gap-3 p-6 sm:p-6 lg:min-h-[260px] lg:p-8 ${STICKY_TILT[i % 3]}`}
            >
              <img src={n.icon} alt="" width={28} height={28} className="size-7" />
              <h3 className="text-quote-m font-semibold italic">{n.title}</h3>
              <p className="text-body-m">{n.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Next chapter" page-turn card. */
export function PageTurn({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <section className="bg-cream py-12 sm:py-[72px]">
      <div className="container-site">
        <Link
          href={href}
          className="bg-paper shadow-paper hover:shadow-card flex flex-col gap-2 rounded-[6px] px-10 py-8 transition-[box-shadow,translate] duration-150 motion-safe:hover:-translate-y-px"
        >
          <span className="text-label-xxs text-rust font-bold">NEXT CHAPTER</span>
          <span className="text-h3 font-serif font-semibold">{title} →</span>
          <span className="text-body-m">{body}</span>
        </Link>
      </div>
    </section>
  );
}

/** Phone-only call bar pinned to the bottom of the screen (Figma "Sticky call bar" 347:17737). */
export function PhoneCallBar() {
  return (
    <>
      <div aria-hidden className="h-[73px] sm:hidden" />
      <div className="border-lilac-line bg-cream fixed inset-x-0 bottom-0 z-40 border-t px-6 py-3 sm:hidden">
        <ButtonLink
          href={BOOK_CALL_URL}
          external
          variant="onDarkSolid"
          className="bg-rust hover:bg-burnt-orange w-full"
        >
          Book a free call →
        </ButtonLink>
      </div>
    </>
  );
}

export { RULE, IconBadge };
