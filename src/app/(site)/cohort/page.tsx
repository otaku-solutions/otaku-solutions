import { COHORT_TOUR } from "@/components/site/cohort/cohort-tour";
import { Schedule } from "@/components/site/cohort/schedule";
import { Pricing } from "@/components/site/membership/pricing";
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
import { WaitlistForm } from "@/components/site/waitlist-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Live Cohort: build your first app with AI | Otaku Solutions" },
  description:
    "A 5-week live cohort starting Thu, Oct 8. Go from never having built software to shipping a real app or tool with your favorite AI coding agent.",
  alternates: { canonical: "/cohort" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Cohort (waitlist)" — Desktop 23:12 · Tablet 343:10622 · Phone 343:11232. */
export default function CohortPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (the photo slot is empty) */}
      <ProgramHero
        eyebrow="FOR INDIVIDUALS · LIVE COHORT · STARTS THU, OCT 8"
        title="Build your first app or tool with your favorite AI coding agent"
        titleSize="h2"
        tagline="A 5-week live cohort."
        intro="Go from never having built software to shipping a real app or tool from your own work."
        stamps={["5 WEEKS", "LIVE", "OFFICE HOURS EVERY WEEK", "OPEN BADGE CERTIFICATE"]}
        membershipLink={false}
        cta={<WaitlistForm list="cohort" id="waitlist" label="Join the cohort waitlist →" />}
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
              body: "The patterns that work for internal tools, dashboards, portals and small apps, and how to spot the ones that match your work.",
            },
            {
              numeral: "III",
              icon: I("rocket-rust"),
              title: "Ship your first app or tool",
              body: "At least one real tool from your own work, built end to end and live, yours to keep using after the cohort. And the know-how to build the next one.",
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
          label="OCT 8 – NOV 13 · EVERY SESSION AT 11AM PACIFIC"
          intro="One live session on Monday and office hours on Wednesday every week, plus a kickoff on Thursday, Oct 8. All at 11am Pacific (2pm Eastern). Every session is recorded."
          time="11am PT"
          weeks={[
            {
              label: "Kickoff week",
              dates: ["Oct 5", "Oct 6", "Oct 7", "Oct 8", "Oct 9"],
              events: { 3: { kind: "key", title: "Kickoff", sub: "How the five weeks run" } },
            },
            {
              label: "Week 1",
              dates: ["Oct 12", "Oct 13", "Oct 14", "Oct 15", "Oct 16"],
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
              dates: ["Oct 19", "Oct 20", "Oct 21", "Oct 22", "Oct 23"],
              events: {
                0: { kind: "live", title: "Plan your build", sub: "Map your use cases" },
                2: { kind: "office", title: "Office hours #2", sub: "Help with your plan" },
              },
            },
            {
              label: "Week 3",
              dates: ["Oct 26", "Oct 27", "Oct 28", "Oct 29", "Oct 30"],
              events: {
                0: { kind: "live", title: "Build a tool", sub: "Dashboard, admin panel or portal" },
                2: { kind: "office", title: "Office hours #3", sub: "Help building" },
              },
            },
            {
              label: "Week 4",
              dates: ["Nov 2", "Nov 3", "Nov 4", "Nov 5", "Nov 6"],
              events: {
                0: { kind: "live", title: "Connect it", sub: "Your real data and apps" },
                2: { kind: "office", title: "Office hours #4", sub: "Help building" },
              },
            },
            {
              label: "Week 5",
              dates: ["Nov 9", "Nov 10", "Nov 11", "Nov 12", "Nov 13"],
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
          ctaHref="#waitlist"
          plans={[
            {
              tab: "Cohort pass",
              eyebrow: "THE COHORT",
              title: "Cohort pass",
              price: "$597",
              per: "",
              note: "One seat in the cohort, plus 3 months of Membership. $297 if you’re already a member, applied automatically at checkout.",
            },
            {
              tab: "Annual",
              eyebrow: "BEST VALUE · COHORT INCLUDED",
              title: "Annual Membership",
              price: "$897",
              per: "/ year",
              note: "The cohort included, plus 12 months of the library, weekly live workshops, office hours and the community.",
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
              q: "What if I miss a live session?",
              a: "Every session is recorded. Watch the recording, then bring your questions to that week’s office hours.",
            },
            {
              q: "What level do I need to start?",
              a: "None. You can start without ever having built software.",
            },
            {
              q: "Does the cohort include a course?",
              a: "Yes. The cohort pass includes 3 months of Membership, with the whole self-paced library.",
            },
            {
              q: "Do I need to bring my own tools and accounts?",
              a: "Yes: a paid plan for the tool you pick. Claude Code needs a paid Claude plan, Codex needs a paid ChatGPT plan, and Cursor has its own plans. Bring your own files and data to build with.",
            },
            {
              q: "Can I expense it through my company?",
              a: "Yes. You get a receipt when you pay, which you can hand to your company.",
            },
            {
              q: "I’m already a member. Do I pay full price?",
              a: "No. The annual Membership includes the cohort. On any other plan, members pay $297 for the cohort pass instead of $597, and the member price is applied automatically at checkout.",
            },
            {
              q: "Is there a refund policy?",
              a: "Yes. A full refund any time before the kickoff session. After kickoff there’s no refund, but you can move to the next cohort.",
            },
            {
              q: "Can my team do this together?",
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
