import { NavyTag } from "../services/services-sections";

/* Figma "Page · The Retainer" (Desktop 16:154): tour visuals (106:1111) and Terms (110:1308). */

const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";
const PANEL =
  "bg-navy flex w-full items-center justify-center rounded-[12px] px-4 py-8 sm:px-8 lg:h-[420px] lg:py-0";
const CARD =
  "bg-cream-deep flex max-w-full flex-col items-start rounded-[16px] px-5 py-6 sm:px-8 sm:py-7";

/** "Priority scheduling": the queue, your request first. */
export function QueueVisual() {
  return (
    <div className={PANEL}>
      <div className={`${CARD} w-full gap-2.5 sm:w-[584px]`}>
        <p className={`${EYEBROW} text-rust`}>THE QUEUE</p>
        <div className="bg-highlight-yellow flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-[10px] px-[18px] py-3">
          <span className="text-label-l font-bold">Your request</span>
          <span className={`${EYEBROW} text-rust`}>RETAINER · FIRST</span>
        </div>
        {[0, 1].map((i) => (
          <div
            key={i}
            className="text-muted flex w-full items-center justify-between gap-4 rounded-[10px] bg-white px-[18px] py-3"
          >
            <span className="text-body-m sm:text-body-l">One-off hours</span>
            <span className={EYEBROW}>AFTER</span>
          </div>
        ))}
        <p className="text-caption text-muted">Sample</p>
      </div>
    </div>
  );
}

/** "Same-day response": a request through Client Desk with a same-day reply. */
export function ChannelVisual() {
  const MSG = "flex flex-col gap-1 rounded-[12px] px-[18px] py-3";
  const WHO = "text-[0.6875rem] leading-[1.4] font-bold tracking-[0.08em]";
  return (
    <div className={PANEL}>
      <div className={`${CARD} gap-3.5`}>
        <p className="text-label-s text-muted font-bold">YOUR CLIENT DESK</p>
        <div className={`${MSG} bg-white`}>
          <p className={`${WHO} text-muted`}>YOU · 2:15 PM</p>
          <p className="text-body-m sm:text-body-l">
            Can we get an alert when a new form comes in?
          </p>
        </div>
        <div className={`${MSG} bg-highlight-yellow`}>
          <p className={`${WHO} text-rust`}>OTAKU SOLUTIONS · 4:30 PM</p>
          <p className="text-body-m sm:text-body-l">
            Yes. Scoped it as a Build request. It’s in your queue.
          </p>
        </div>
        <NavyTag>SAME DAY</NavyTag>
        <p className="text-caption text-muted">Sample</p>
      </div>
    </div>
  );
}

export type CloudChip = { label: string; yellow: boolean; tilt: string; pos: string };

/**
 * A heading with tilted chips around it on the navy panel ("Every request typed",
 * Membership "Templates and skills"). Desktop places chips by percentage; below that
 * they wrap under the heading.
 */
export function ChipCloud({ title, chips }: { title: string; chips: CloudChip[] }) {
  return (
    <div className="bg-navy relative flex w-full flex-col items-center gap-6 rounded-[12px] px-4 py-10 lg:block lg:h-[420px] lg:p-0">
      <p className="text-h1 text-cream-deep font-serif leading-[1.1] font-semibold lg:absolute lg:inset-0 lg:flex lg:items-center lg:justify-center">
        {title}
      </p>
      <ul className="flex flex-wrap justify-center gap-3 lg:contents">
        {chips.map((c) => (
          <li
            key={c.label}
            className={`text-body-m sm:text-body-l text-ink rounded-[24px] px-[22px] py-3 lg:absolute ${c.tilt} ${c.pos} ${
              c.yellow ? "bg-highlight-yellow" : "bg-cream-deep"
            }`}
          >
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "Every request typed": the four request types around "Every request". */
export function TypesVisual() {
  return (
    <ChipCloud
      title="Every request"
      chips={[
        { label: "Build", yellow: true, tilt: "rotate-3", pos: "lg:left-[9%] lg:top-[14%]" },
        { label: "Fix", yellow: false, tilt: "-rotate-3", pos: "lg:right-[28%] lg:top-[12%]" },
        { label: "Decision", yellow: true, tilt: "rotate-3", pos: "lg:left-[8%] lg:top-[71%]" },
        {
          label: "Working session",
          yellow: false,
          tilt: "-rotate-3",
          pos: "lg:right-[13%] lg:top-[70%]",
        },
      ]}
    />
  );
}

/** "Spots are capped": six taken seats, two open, and the locked-in rate. */
export function SpotsVisual() {
  return (
    <div className={`${PANEL} flex-col gap-6 py-10 text-center`}>
      <p className={`${EYEBROW} text-peach`}>SPOTS</p>
      <ul
        className="flex flex-wrap justify-center gap-2.5 sm:gap-4"
        aria-label="6 of 8 spots taken"
      >
        {Array.from({ length: 8 }, (_, i) =>
          i < 6 ? (
            <li key={i}>
              <img
                src="/site/icons/seat-filled.svg"
                alt=""
                width={56}
                height={56}
                className="size-9 sm:size-14"
              />
            </li>
          ) : (
            <li key={i}>
              <img
                src="/site/icons/seat-open.png"
                alt=""
                width={56}
                height={56}
                className="size-9 sm:size-14"
              />
            </li>
          )
        )}
      </ul>
      <p className="bg-highlight-yellow flex items-center gap-2.5 rounded-[20px] px-[18px] py-2.5 text-left">
        <img
          src="/site/icons/key-round-ink-sm.svg"
          alt=""
          width={18}
          height={18}
          className="size-[18px] shrink-0"
        />
        <span className="text-body-m sm:text-body-l">Your rate stays the one you joined at</span>
      </p>
      <p className="text-caption text-cream-deep">Sample</p>
    </div>
  );
}

export type TermCard = { icon: string; eyebrow: string; title: string; body: string };

const CARD_TILT = ["rotate-[1.5deg]", "-rotate-1"];

/** "Terms" (110:1308): two taped index cards on lilac. */
export function Terms({ cards }: { cards: TermCard[] }) {
  return (
    <section className="bg-lilac sm:py-section py-16">
      <div className="container-site flex flex-col items-center gap-8 text-center">
        <h2 className="text-h2">Terms</h2>
        <ul className="flex w-full flex-col items-center gap-10 pt-6 sm:flex-row sm:items-stretch sm:justify-center sm:gap-[var(--spacing-grid)]">
          {cards.map((c, i) => (
            <li key={c.title} className="relative w-full max-w-[380px] pt-3 sm:flex-1">
              <div
                className={`shadow-card flex h-full flex-col items-center justify-center gap-3.5 rounded-[6px] bg-white px-7 py-[30px] lg:min-h-[264px] ${CARD_TILT[i % 2]}`}
              >
                <span className="bg-lilac flex size-14 shrink-0 items-center justify-center rounded-full">
                  <img src={c.icon} alt="" width={28} height={28} className="size-7" />
                </span>
                <p className={`${EYEBROW} text-rust`}>{c.eyebrow}</p>
                <h3 className="text-h4">{c.title}</h3>
                <p className="text-body-s">{c.body}</p>
              </div>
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
