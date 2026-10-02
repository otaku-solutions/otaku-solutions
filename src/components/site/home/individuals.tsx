import { ButtonLink } from "../button";

const CARDS = [
  {
    eyebrow: "MEMBERSHIP · OPENING SOON",
    title: "Membership",
    href: "/membership",
    points: [
      "The self-paced library: all four programs",
      "A members-only live workshop every week, plus office hours",
      "The members’ community on our own platform",
    ],
  },
  {
    eyebrow: "LIVE COHORT · 5 WEEKS",
    title: "Build your first app or tool with your favorite AI coding agent",
    href: "/cohort",
    points: [
      "A kickoff, then a live session and office hours every week",
      "Ship something every week, and present it on demo day",
      "$297 for members, applied automatically at checkout",
    ],
  },
];

/** Figma "06 For individuals · Membership + live cohort" — 29:347 / 311:228 / 311:657. */
export function HomeIndividuals() {
  return (
    <section className="bg-navy py-section text-cream">
      <div className="container-site flex flex-col gap-10">
        <div className="flex max-w-[589px] flex-col gap-3 sm:max-w-[453px] lg:max-w-[589px]">
          <p className="text-label-xs text-peach font-bold">FOR INDIVIDUALS</p>
          <h2 className="text-h1 sm:whitespace-nowrap">Learning on your own?</h2>
          <p className="text-body-l">
            The same four programs teams get, self-paced, plus a live cohort when you want to build
            alongside others.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          {CARDS.map((c) => (
            <div
              key={c.title}
              className="flex flex-1 flex-col gap-3.5 rounded-[10px] bg-white/[0.06] p-9 lg:h-[393px]"
            >
              <p className="text-label-xs text-peach font-bold">{c.eyebrow}</p>
              <h3 className="text-h3">{c.title}</h3>
              <ul className="flex flex-col gap-3.5">
                {c.points.map((p) => (
                  <li key={p} className="text-body-m">
                    •&nbsp;&nbsp;{p}
                  </li>
                ))}
              </ul>
              <div className="min-h-px flex-1" />
              <ButtonLink href={c.href} className="w-full px-6 py-3.5 sm:w-auto sm:self-start">
                Find out more →
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
