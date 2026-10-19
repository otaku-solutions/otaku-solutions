import Link from "next/link";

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

/**
 * "Enrolment note · is this you?" margin note. Membership reuses it for the cohort note and
 * "The short version", with its own eyebrow and an optional link.
 */
export function EnrolmentNote({
  text,
  eyebrow = "ENROLMENT NOTE · IS THIS YOU?",
  link,
}: {
  text: string;
  eyebrow?: string;
  link?: { href: string; label: string };
}) {
  return (
    <section className="bg-cream py-12 sm:py-[72px]">
      <div className="container-site flex gap-5 sm:gap-7">
        <span aria-hidden className="bg-peach w-[3px] shrink-0" />
        <div className="flex flex-col gap-1.5">
          <p className="text-label-xxs text-rust font-bold">{eyebrow}</p>
          <p className="text-quote-m font-serif font-semibold italic">{text}</p>
          {link && (
            <Link
              href={link.href}
              className="text-label-m text-rust self-start font-bold hover:underline"
            >
              {link.label}
            </Link>
          )}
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
  note?: string;
};

/**
 * "Learning objectives" on a ruled page. Cohort reuses it for "What you walk away with"
 * (no intro line, no margin notes).
 */
export function LearningObjectives({
  items,
  title = "Learning objectives",
  intro = "By the end, you’ll be able to:",
  tone = "lilac",
}: {
  items: Objective[];
  title?: string;
  intro?: string | null;
  tone?: "lilac" | "cream";
}) {
  return (
    <section className={`sm:py-section py-16 ${tone === "cream" ? "bg-cream" : "bg-lilac"}`}>
      <div className="container-site">
        <div className="bg-paper rounded-[6px] px-5 py-10 sm:px-10 lg:py-12 lg:pr-14 lg:pl-24">
          <h2 className="text-h2">{title}</h2>
          {intro && <p className="text-body-l">{intro}</p>}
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
                  {o.note && (
                    <p className="text-quote-s text-rust font-serif font-semibold italic lg:whitespace-nowrap">
                      ← {o.note}
                    </p>
                  )}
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

/** "The approach · Your work is the coursework." on navy. */
export function HowWeDoIt({ intro, cards }: { intro: string; cards: WayCard[] }) {
  return (
    <section className="bg-navy text-cream py-16 sm:py-[110px]">
      <div className="container-site flex flex-col gap-[18px] sm:items-center sm:text-center">
        <p className="eyebrow text-peach">THE APPROACH</p>
        <h2 className="text-h1">Your work is the coursework.</h2>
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
export function WhyItSticks({
  notes,
  title = "Why it sticks",
  tone = "cream",
}: {
  notes: Sticky[];
  title?: string;
  tone?: "cream" | "lilac";
}) {
  return (
    <section className={`sm:py-section py-16 ${tone === "lilac" ? "bg-lilac" : "bg-cream"}`}>
      <div className="container-site flex flex-col gap-8">
        <h2 className="text-h2">{title}</h2>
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

type PageTurnLink = { href: string; label: string; external?: boolean };

/**
 * "Next chapter" page-turn card. With `external`, the card links off-site (the
 * Production-Ready Agents page ends on "Interested? Book a free call"). With
 * `secondary`, a second link sits under the text (Services: "Or book the free call").
 */
export function PageTurn({
  href,
  title,
  body,
  eyebrow = "NEXT CHAPTER",
  external = false,
  secondary,
  tone = "cream",
  id,
}: {
  href: string;
  title: string;
  body: string;
  eyebrow?: string;
  external?: boolean;
  secondary?: PageTurnLink | PageTurnLink[];
  tone?: "cream" | "lilac";
  id?: string;
}) {
  const links = secondary ? ([] as PageTurnLink[]).concat(secondary) : [];
  const cls =
    "bg-paper shadow-paper hover:shadow-card relative flex flex-col gap-2 rounded-[6px] px-10 py-8 transition-[box-shadow,translate] duration-150 motion-safe:hover:-translate-y-px";
  // The title link stretches over the whole card; the secondary link sits above it.
  const stretch = secondary ? "after:absolute after:inset-0 after:content-['']" : "";
  const titleText = <span className="text-h3 font-serif font-semibold">{title} →</span>;
  const main = external ? (
    <a href={href} target="_blank" rel="noopener" className={stretch}>
      {titleText}
    </a>
  ) : (
    <Link href={href} className={stretch}>
      {titleText}
    </Link>
  );
  const inner = (
    <>
      <span className="text-label-xxs text-rust font-bold">{eyebrow}</span>
      {secondary ? main : titleText}
      <span className="text-body-m">{body}</span>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
          className="text-label text-rust relative z-10 self-start font-bold hover:underline"
        >
          {l.label}
        </a>
      ))}
    </>
  );
  return (
    <section id={id} className={`${tone === "lilac" ? "bg-lilac" : "bg-cream"} py-12 sm:py-[72px]`}>
      <div className="container-site">
        {secondary ? (
          <div className={cls}>{inner}</div>
        ) : external ? (
          <a href={href} target="_blank" rel="noopener" className={cls}>
            {inner}
          </a>
        ) : (
          <Link href={href} className={cls}>
            {inner}
          </Link>
        )}
      </div>
    </section>
  );
}

export { RULE, IconBadge };
