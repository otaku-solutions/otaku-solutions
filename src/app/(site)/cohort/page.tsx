import { ButtonLink } from "@/components/site/button";
import { COHORT_TOUR } from "@/components/site/cohort/cohort-tour";
import { Schedule } from "@/components/site/cohort/schedule";
import { Pricing } from "@/components/site/membership/pricing";
import { CHECKOUT } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import {
  LearningObjectives,
  PageTurn,
  WhyItSticks,
} from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Live Cohort: build your first app with AI | Otaku Solutions" },
  description:
    "A 5-week live cohort starting Thu, Nov 19. Go from never having built software to shipping a real app or tool with your favorite AI coding agent.",
  alternates: { canonical: "/cohort" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Cohort" — Desktop 23:12 · Tablet 343:10622 · Phone 343:11232. Seats check out on the hub. */
export default function CohortPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        motion="cohort"
        eyebrow="FOR INDIVIDUALS · LIVE COHORT · STARTS THU, NOV 19"
        title="Build your first app or tool with your favorite AI coding agent"
        titleSize="h2"
        stackOnTablet
        tagline="A 5-week live cohort."
        intro="Go from never having built software to shipping a real app or tool from your own work."
        stamps={["5 WEEKS", "LIVE", "OFFICE HOURS EVERY WEEK", "OPEN BADGE CERTIFICATE"]}
        membershipLink={false}
        cta={<ButtonLink href={CHECKOUT.cohortPass}>Get your seat · $597</ButtonLink>}
      />
      <main id="main">
        <WhyItSticks
          title="Why build with an AI coding agent"
          notes={[
            {
              icon: I("message-square-text-ink-lg"),
              title: "Describe it, don’t code it.",
              body: "You say what the tool should do in plain language. Your coding agent writes it, runs it and fixes it.",
            },
            {
              icon: I("plug-ink-lg"),
              title: "It works with what you already use.",
              body: "Connect it to your files, your data and the apps your business runs on.",
            },
            {
              icon: I("trending-up-ink-lg"),
              title: "It compounds.",
              body: "The more context you give it about your work, the better everything it builds for you gets.",
            },
          ]}
        />
        <LearningObjectives
          title="What you walk away with"
          intro={null}
          items={[
            {
              numeral: "I",
              icon: I("settings-rust"),
              title: "Set it up for your work",
              body: "Set up your coding agent with your context, files and connections. Map everything it could build for you.",
            },
            {
              numeral: "II",
              icon: I("layout-dashboard-rust"),
              title: "Learn to build the tools you actually need",
              body: "Internal tools, dashboards, client portals, small apps: what each one is good for, and which one fits the problem in front of you.",
            },
            {
              numeral: "III",
              icon: I("rocket-rust"),
              title: "Ship your first app or tool",
              body: "A working tool from your own job, live on the web and still yours when the five weeks end. Plus enough practice to build the second one without us.",
            },
          ]}
        />
        <ProgramTour
          heading="5 weeks live"
          label="The five weeks"
          weeks="A KICKOFF, THEN 5 WEEKS"
          parts={COHORT_TOUR}
        />
        <Schedule
          label="NOV 19 – JAN 15 · EVERY SESSION AT 11AM PACIFIC"
          intro="One live session on Monday and office hours on Wednesday, plus a kickoff on Thursday, Nov 19. No sessions in Thanksgiving week or over the holidays (Dec 21 – Jan 1). All at 11am Pacific (2pm Eastern). Every session is recorded."
          time="11am PT"
          weeks={[
            {
              label: "Kickoff week",
              dates: ["Nov 16", "Nov 17", "Nov 18", "Nov 19", "Nov 20"],
              events: { 3: { kind: "key", title: "Kickoff", sub: "How the five weeks run" } },
            },
            { label: "Thanksgiving", note: "Nov 23 – 27 · No sessions" },
            {
              label: "Week 1",
              dates: ["Nov 30", "Dec 1", "Dec 2", "Dec 3", "Dec 4"],
              events: {
                0: {
                  kind: "live",
                  title: "Set it up for your work",
                  sub: "Context, files and connections",
                },
                2: { kind: "office", title: "Office hours #1", sub: "Help setting up" },
              },
            },
            {
              label: "Week 2",
              dates: ["Dec 7", "Dec 8", "Dec 9", "Dec 10", "Dec 11"],
              events: {
                0: { kind: "live", title: "Plan your build", sub: "Map your use cases" },
                2: { kind: "office", title: "Office hours #2", sub: "Help with your plan" },
              },
            },
            {
              label: "Week 3",
              dates: ["Dec 14", "Dec 15", "Dec 16", "Dec 17", "Dec 18"],
              events: {
                0: { kind: "live", title: "Build a tool", sub: "Dashboard, admin panel or portal" },
                2: { kind: "office", title: "Office hours #3", sub: "Help building" },
              },
            },
            { label: "Holidays", note: "Dec 21 – Jan 1 · No sessions" },
            {
              label: "Week 4",
              dates: ["Jan 4", "Jan 5", "Jan 6", "Jan 7", "Jan 8"],
              events: {
                0: { kind: "live", title: "Connect it", sub: "Your real data and apps" },
                2: { kind: "office", title: "Office hours #4", sub: "Help building" },
              },
            },
            {
              label: "Week 5",
              dates: ["Jan 11", "Jan 12", "Jan 13", "Jan 14", "Jan 15"],
              events: {
                0: { kind: "live", title: "Ship it", sub: "Put it live" },
                2: { kind: "office", title: "Office hours #5", sub: "Final help" },
                4: { kind: "key", title: "Demo day", sub: "Present what you built" },
              },
            },
          ]}
        />
        <Pricing
          title="Join the cohort"
          ctaLabel="Check out →"
          plans={[
            {
              tab: "Cohort pass",
              eyebrow: "THE COHORT",
              title: "Cohort pass",
              price: "$597",
              per: "",
              note: "Your seat for all five weeks, with 3 months of Membership included. Already a member? It’s $297, applied automatically at checkout.",
              href: CHECKOUT.cohortPass,
            },
            {
              tab: "Annual",
              eyebrow: "BEST VALUE · COHORT INCLUDED",
              title: "Annual Membership",
              price: "$897",
              per: "/ year",
              note: "The cohort included, plus 12 months of the library, weekly live workshops, office hours and the community.",
              href: CHECKOUT.membershipAnnual,
              highlight: true,
            },
          ]}
        />
        <ProgramQuestions
          items={[
            {
              q: "How much time does it take each week?",
              a: "Plan for about 3–4 hours a week: the live session and office hours, plus an hour or two building your own tool.",
            },
            {
              q: "I can’t make one of the live sessions. Now what?",
              a: "Every session is recorded. Watch the recording, then bring your questions to that week’s office hours.",
            },
            {
              q: "What level do I need to start?",
              a: "None. You can start without ever having built software.",
            },
            {
              q: "Do I get the self-paced lessons too?",
              a: "Yes. The cohort pass includes 3 months of Membership, with the whole self-paced library.",
            },
            {
              q: "What do I need before kickoff?",
              a: "Yes: a paid plan for the tool you pick. Claude Code needs a paid Claude plan, Codex needs a paid ChatGPT plan, and Cursor has its own plans. Bring your own files and data to build with.",
            },
            {
              q: "Can my company pay for it?",
              a: "Often, yes. Many companies have a training or learning budget that covers this. You get a receipt when you pay, which you can hand in to get reimbursed.",
            },
            {
              q: "I’m already a member. Do I pay full price?",
              a: "No. The annual Membership includes the cohort. On any other plan, members pay $297 for the cohort pass instead of $597, and the member price is applied automatically at checkout.",
            },
            {
              q: "Can I get my money back?",
              a: "Yes. A full refund any time before the kickoff session. After kickoff there’s no refund, but you can move to the next cohort.",
            },
            {
              q: "I want my whole team in. Is there an option for that?",
              a: "Yes. Companies get Otaku for Teams, which covers everyone all year, or one of the four Programs, scoped on a call to what the company is trying to accomplish.",
            },
            { q: "What language is it in?", a: "English." },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          href="/membership"
          title="Interested in the yearly Membership?"
          body="The library, weekly live workshops, office hours and the community, with the cohort included."
          secondary={{ href: "/services", label: "Want one-on-one help? See Services →" }}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
