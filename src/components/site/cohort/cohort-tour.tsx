import { CertificateVisual } from "../membership/membership-tour";
import type { TourPart } from "../program/program-tour";
import { ChipCloud } from "../retainer/retainer-sections";
import { ServiceVisual } from "../services/services-sections";

/*
 * "5 weeks live" tour on the Cohort page (Figma component "Tour · Cohort weeks (click the
 * tabs)" 106:2192, seven parts: kickoff, five weeks, certificate).
 */

const I = (name: string) => `/site/icons/${name}.svg`;
const PANEL =
  "bg-navy flex w-full items-center justify-center rounded-[12px] px-4 py-8 sm:px-8 lg:h-[420px] lg:py-0";
const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";

/** "Kickoff": the day card and the first question around "Your first app". */
function KickoffVisual() {
  return (
    <div className="bg-navy relative flex w-full flex-col items-center gap-6 rounded-[12px] px-4 py-10 sm:px-8 lg:block lg:h-[420px] lg:p-0">
      <span className="bg-cream-deep text-body-m sm:text-body-l rotate-[5deg] rounded-[40px] px-[26px] py-4 whitespace-nowrap lg:absolute lg:top-10 lg:left-[64%]">
        What will you build?
      </span>
      <div className="flex flex-col items-center gap-1 text-center lg:absolute lg:top-[120px] lg:left-[30%] lg:items-start lg:text-left">
        <p className={`${EYEBROW} text-peach lg:ml-[122px]`}>KICKOFF · LIVE</p>
        <p className="text-h1 text-cream-deep font-serif leading-[1.1] font-semibold">
          Your first app
        </p>
      </div>
      <div className="bg-cream-deep w-full max-w-[280px] -rotate-4 overflow-hidden rounded-[14px] shadow-[0_6px_14px_rgb(0_0_0/0.15)] lg:absolute lg:top-[230px] lg:left-[62px]">
        <p className={`${EYEBROW} bg-burnt-orange text-cream-deep px-5 py-[11px]`}>KICKOFF</p>
        <div className="flex flex-col px-5 pt-1 pb-4">
          <p className="text-h2 font-serif font-semibold">Kickoff</p>
          <p className="text-body text-muted">How the five weeks run</p>
        </div>
      </div>
    </div>
  );
}

/** Weeks 2 and 4: three steps with arrows, the last one highlighted. */
function FlowVisual({ steps }: { steps: [string, string, string] }) {
  return (
    <div className={PANEL}>
      <ol className="flex w-full max-w-[320px] flex-col items-stretch gap-3 lg:w-auto lg:max-w-none lg:flex-row lg:items-center lg:gap-[18px]">
        {steps.map((s, i) => (
          <li key={s} className="contents">
            {i > 0 && (
              <span
                aria-hidden
                className="text-peach self-center text-[1.875rem] leading-[1.2] font-bold"
              >
                <span className="lg:hidden">↓</span>
                <span className="hidden lg:inline">→</span>
              </span>
            )}
            <div
              className={`flex flex-col gap-2 rounded-[14px] p-[22px] ${
                i === 2 ? "bg-highlight-yellow" : "bg-cream-deep"
              }`}
            >
              <span className={`${EYEBROW} text-rust`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="text-h5 font-serif font-semibold lg:w-[180px]">{s}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export const COHORT_TOUR: TourPart[] = [
  {
    title: "Kickoff",
    tag: "LIVE",
    icon: I("flag-cream-sm"),
    iconLarge: I("flag-cream"),
    visual: <KickoffVisual />,
    body: [
      "Why AI coding agents are how you build now, plus how the five weeks run.",
      "Live, with the whole cohort.",
    ],
  },
  {
    title: "Week 1 · Set up",
    tag: "CONTEXT AND CONNECTIONS",
    icon: I("settings-cream-sm"),
    iconLarge: I("settings-cream"),
    visual: (
      <ServiceVisual
        eyebrow="WEEK 1"
        title="Set it up for your work"
        items={["What it needs to know about your work", "Your files", "Your tools"].map(
          (text) => ({ icon: I("plug-rust-sm"), text })
        )}
      />
    ),
    body: [
      "Give it what it needs to know about your work, and connect it to your files and tools.",
      "Office hours: open working session, help setting up.",
    ],
  },
  {
    title: "Week 2 · Plan your build",
    tag: "PLAN",
    icon: I("map-cream-sm"),
    iconLarge: I("map-cream"),
    visual: (
      <FlowVisual
        steps={["Map your use cases", "Pick the first one", "Turn it into a plan it can build"]}
      />
    ),
    body: [
      "Map your use cases and turn the first one into a plan it can build.",
      "Office hours: open working session, help with your plan.",
    ],
  },
  {
    title: "Week 3 · Build a tool",
    tag: "BUILD",
    icon: I("layout-dashboard-cream-sm"),
    iconLarge: I("layout-dashboard-cream"),
    visual: (
      <ChipCloud
        title="An internal tool"
        chips={[
          { label: "Dashboard", yellow: true, tilt: "rotate-3", pos: "lg:left-[9%] lg:top-[14%]" },
          {
            label: "Admin panel",
            yellow: false,
            tilt: "-rotate-3",
            pos: "lg:left-[63%] lg:top-[10%]",
          },
          {
            label: "Team portal",
            yellow: true,
            tilt: "rotate-3",
            pos: "lg:left-[8%] lg:top-[71%]",
          },
        ]}
      />
    ),
    body: [
      "A dashboard, admin panel or team portal your team would actually use.",
      "Office hours: open working session, help building your use case.",
    ],
  },
  {
    title: "Week 4 · Connect it",
    tag: "CONNECT",
    icon: I("plug-cream-sm"),
    iconLarge: I("plug-cream"),
    visual: (
      <FlowVisual steps={["Your real data", "The apps your business runs on", "Your tool"]} />
    ),
    body: [
      "Pull in your real data and the apps your business runs on.",
      "Office hours: open working session, help building your use case.",
    ],
  },
  {
    title: "Week 5 · Ship it",
    tag: "DEMO DAY",
    icon: I("rocket-cream-sm"),
    iconLarge: I("rocket-cream"),
    visual: (
      <ServiceVisual
        eyebrow="WEEK 5 · DEMO DAY"
        title="Ship it"
        items={[
          "Put it live",
          "Hand it to the people who will use it",
          "Present it on demo day",
        ].map((text) => ({ icon: I("rocket-rust-sm"), text }))}
      />
    ),
    body: [
      "Put it live, hand it to the people who’ll use it, and present it on demo day.",
      "Office hours: open working session, final help before demo day.",
    ],
  },
  {
    title: "Certificate",
    tag: "WHEN YOU FINISH",
    icon: I("award-cream-sm"),
    iconLarge: I("award-cream"),
    visual: <CertificateVisual course="Your first app or tool" />,
    body: [
      "A shareable Open Badge certificate when you finish.",
      "It goes on LinkedIn, a resume or an email signature.",
    ],
  },
];
