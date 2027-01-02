import type { TourPart } from "../program/program-tour";
import { ChipCloud } from "../retainer/retainer-sections";
import { ServiceVisual } from "../services/services-sections";

/*
 * Otaku for Teams "What's included" tour (Figma component "Tour · Membership included (click
 * the tabs)" 106:1529, seven parts). The unlisted Membership page reuses it with its own wording.
 */

const I = (name: string) => `/site/icons/${name}.svg`;
const PANEL =
  "bg-navy flex w-full items-center justify-center rounded-[12px] px-4 py-8 sm:px-8 lg:h-[420px] lg:py-0";
const EYEBROW = "text-eyebrow font-bold tracking-[0.08em] uppercase";
const PROGRAMS = ["AI Education", "AI Cowork", "AI Automation", "Production-Ready Agents"];

/** "Office hours": questions inside a dashed call frame with a LIVE pill. */
function OfficeHoursVisual() {
  return (
    <div className={PANEL}>
      <div className="border-slate flex w-full flex-col items-center gap-4 rounded-[18px] border-2 border-dashed px-4 pt-5 pb-8 lg:h-[360px] lg:w-[86%] lg:justify-start lg:px-6">
        <span className="bg-peach text-label-xs text-ink flex items-center gap-2 self-start rounded-[20px] px-4 py-2 font-bold">
          <span aria-hidden className="bg-rust size-2.5 rounded-full" />
          LIVE
        </span>
        <ul className="flex flex-col items-center gap-4 lg:mt-1">
          {[
            "Why did it ignore my instructions?",
            "How do I connect this to my CRM?",
            "Is this worth automating?",
          ].map((q) => (
            <li
              key={q}
              className="bg-highlight-yellow text-body-m sm:text-body-l rounded-[26px] px-6 py-3 text-center"
            >
              {q}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** "Everything from day one": the four programs as open tiles. */
function DayOneVisual() {
  return (
    <div className={`${PANEL} flex-col gap-6 py-10`}>
      <p className={`${EYEBROW} text-peach`}>OPEN FROM DAY ONE</p>
      <ul className="grid w-full max-w-[700px] gap-3 sm:grid-cols-2 sm:gap-5">
        {PROGRAMS.map((p) => (
          <li
            key={p}
            className="bg-cream-deep flex flex-col gap-3 rounded-[14px] px-6 py-5 sm:min-h-[110px]"
          >
            <img src={I("lock-open-rust")} alt="" width={22} height={22} className="size-[22px]" />
            <span className="text-h4 font-serif font-semibold">{p}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** "Certificates": a sample certificate and the places to share it. Cohort passes its own course. */
export function CertificateVisual({ course = "AI Education" }: { course?: string }) {
  const SMALL = "text-[0.6875rem] leading-[1.4] font-bold tracking-[0.08em]";
  return (
    <div className={`${PANEL} flex-col gap-8 py-10 lg:flex-row lg:items-center lg:gap-6 lg:py-0`}>
      <div className="bg-rust text-cream-deep shadow-paper flex w-full max-w-[420px] -rotate-3 flex-col items-center gap-1 rounded-[6px] px-6 py-7 text-center">
        <p className={EYEBROW}>OTAKU SOLUTIONS</p>
        <p className={`${SMALL} mt-5`}>THIS CERTIFIES THAT</p>
        <p className="text-h2 font-serif font-semibold">Your Name</p>
        <p className={SMALL}>HAS COMPLETED</p>
        <p className="text-h3 font-serif font-semibold">{course}</p>
        <span aria-hidden className="bg-cream-deep mt-2 h-px w-40" />
        <p className="text-caption">Tylan Miller · CTAO</p>
      </div>
      <div className="bg-cream-deep flex rotate-3 flex-col items-start gap-3.5 rounded-[16px] px-7 py-6">
        <p className="text-h4 font-serif font-semibold">Share it</p>
        {["LinkedIn", "Resume", "Email signature"].map((s) => (
          <span
            key={s}
            className="text-body-m rounded-[10px] bg-white px-4 py-2.5 whitespace-nowrap"
          >
            →&nbsp; {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export const TEAMS_TOUR: TourPart[] = [
  {
    title: "The self-paced library",
    tag: "ALL FOUR PROGRAMS",
    icon: I("library-cream-sm"),
    iconLarge: I("library-cream"),
    visual: (
      <ServiceVisual
        title="The library"
        pill="SELF-PACED"
        items={PROGRAMS.map((text) => ({ icon: I("book-open-rust-sm"), text }))}
      />
    ),
    body: [
      "All four programs: AI Education, AI Cowork, AI Automation and Production-Ready Agents.",
      "Go at your own pace, and earn an Open Badge certificate for each program you finish.",
    ],
  },
  {
    title: "Weekly live workshop",
    tag: "EVERY WEEK",
    icon: I("presentation-cream-sm"),
    iconLarge: I("presentation-cream"),
    visual: (
      <ServiceVisual
        eyebrow="YOUR TEAM · LIVE"
        title="This week’s workshop"
        items={["Build along live", "Ask as you go"].map((text) => ({
          icon: I("presentation-rust-sm"),
          text,
        }))}
      />
    ),
    body: [
      "A live workshop every week, recorded so anyone on your team can rewatch it.",
      "Build along live and ask as you go.",
    ],
  },
  {
    title: "Office hours",
    tag: "EVERY WEEK",
    icon: I("messages-square-cream-sm"),
    iconLarge: I("messages-square-cream"),
    visual: <OfficeHoursVisual />,
    body: ["Weekly office hours for your questions.", "Bring whatever you are stuck on."],
  },
  {
    title: "The community",
    tag: "OUR OWN PLATFORM",
    icon: I("users-cream-sm"),
    iconLarge: I("users-cream"),
    visual: (
      <ServiceVisual
        small
        eyebrow="YOUR TEAM · COMMUNITY"
        title="How did you connect your CRM?"
        items={[
          "Here is the webhook setup I used.",
          "Same question. Following.",
          "Bring it to office hours, we can look together.",
        ].map((text) => ({ icon: I("message-circle-rust-sm"), text }))}
        note="Sample"
      />
    ),
    body: [
      "The community on our own platform, for everyone on your team.",
      "Ask questions and share builds. Tylan answers them directly.",
    ],
  },
  {
    title: "Everything from day one",
    tag: "NO REQUIRED ORDER",
    icon: I("lock-open-cream-sm"),
    iconLarge: I("lock-open-cream"),
    visual: <DayOneVisual />,
    body: [
      "Nothing is locked and there is no required order.",
      "Start with whichever program matches what you want to do.",
    ],
  },
  {
    title: "Templates and skills",
    tag: "READY TO USE",
    icon: I("package-cream-sm"),
    iconLarge: I("package-cream"),
    visual: (
      <ChipCloud
        title="Ready to use"
        chips={[
          { label: "Templates", yellow: true, tilt: "rotate-3", pos: "lg:left-[9%] lg:top-[12%]" },
          { label: "Skills", yellow: false, tilt: "-rotate-3", pos: "lg:right-[26%] lg:top-[8%]" },
          { label: "Prompts", yellow: true, tilt: "rotate-3", pos: "lg:left-[4%] lg:top-[71%]" },
          {
            label: "Workflows",
            yellow: false,
            tilt: "-rotate-3",
            pos: "lg:right-[14%] lg:top-[70%]",
          },
          {
            label: "Blueprints",
            yellow: true,
            tilt: "rotate-3",
            pos: "lg:left-[37%] lg:top-[14%]",
          },
          {
            label: "Your own work",
            yellow: false,
            tilt: "-rotate-3",
            pos: "lg:left-[37%] lg:top-[75%]",
          },
        ]}
      />
    ),
    body: [
      "Ready-made templates and skills to use in your own work.",
      "Copy them, change them, and use them the same week.",
    ],
  },
  {
    title: "Certificates",
    tag: "WHEN YOU FINISH",
    icon: I("award-cream-sm"),
    iconLarge: I("award-cream"),
    visual: <CertificateVisual />,
    body: [
      "An Open Badge certificate for each program you finish.",
      "Share it on LinkedIn, a resume or an email signature.",
    ],
  },
];
