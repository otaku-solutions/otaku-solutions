import { ButtonLink } from "@/components/site/button";
import { COHORT } from "@/components/site/cohort/cohort-dates";
import { ComparisonTable } from "@/components/site/comparison-table";
import { MEMBERSHIP_TOUR } from "@/components/site/membership/membership-tour";
import { Pricing } from "@/components/site/membership/pricing";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import { EnrolmentNote, PageTurn } from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { EngagementSteps } from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { CHECKOUT } from "@/components/site/nav-data";
import { IconCards, ProgramCards } from "@/components/site/teams/teams-sections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Membership: learn AI at your own pace | Otaku Solutions" },
  description:
    "The four team programs, self-paced, plus a weekly live workshop, office hours and a members' community. From $99 a month.",
  alternates: { canonical: "/membership" },
};

const I = (name: string) => `/site/icons/${name}.svg`;
const yes = (text?: string) => ({ mark: "yes" as const, text });
const no = { mark: "no" as const };

/** Figma "Page · Membership" — Desktop 16:194 · Phone 341:11452. Plans check out on the hub. */
export default function MembershipPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7188 is an empty slot) */}
      <ProgramHero
        motion="membership"
        eyebrow="FOR INDIVIDUALS"
        title="Membership"
        tagline="Keep learning without booking anything."
        intro="The same four programs teams get, self-paced, with a weekly live workshop, office hours and a members’ community."
        stamps={["FROM $99 A MONTH", "CANCEL ANY TIME", "NO EXPERIENCE NEEDED"]}
        membershipLink={false}
        cta={<ButtonLink href="#pricing">Choose a plan</ButtonLink>}
      />
      <main id="main">
        <IconCards
          eyebrow="WHY A MEMBERSHIP"
          title="Keeping up is the hard part."
          intro="Learning AI once is not enough. It keeps changing, and you have a job to do."
          cards={[
            {
              icon: I("refresh-cw-cream"),
              title: "Something new every month",
              body: "New models and tools keep changing what you can do. The weekly workshop keeps you current.",
            },
            {
              icon: I("scan-search-cream"),
              title: "Too many tutorials",
              body: "Everyone has a hot take and a ten-minute video. The library lays it out in order, so you know what to learn next.",
            },
            {
              icon: I("clock-cream"),
              title: "A day job comes first",
              body: "Self-paced, so it fits around your week, with a live session once a week when you can make it.",
            },
          ]}
        />
        <EngagementSteps
          heading="How it works"
          numerals={["I", "II", "III"]}
          steps={[
            {
              icon: I("radio-rust"),
              title: "Live",
              body: "Same time every week. Watch something get built, then ask about your own work.",
            },
            {
              icon: I("rotate-cw-rust"),
              title: "Updated every week",
              body: "Each week covers what actually changed in AI and what it means for your work.",
            },
            {
              icon: I("user-rust"),
              title: "Run by Tylan",
              body: "Every workshop and every office hours session is led by Tylan, not handed off.",
            },
          ]}
        />
        <ProgramTour
          heading="What’s included"
          label="What’s included"
          weeks="7 THINGS"
          parts={MEMBERSHIP_TOUR}
        />
        <ProgramCards title="The four programs in the library" />
        <EnrolmentNote
          eyebrow={`FOR INDIVIDUALS · LIVE COHORT · ${COHORT.eyebrowDate}`}
          text="The cohort is live, time-boxed and instructor-led: five weeks building your first app or tool with your favorite AI coding agent. A cohort pass includes 3 months of Membership. The annual Membership includes the cohort."
          link={{ href: "/cohort", label: "See the cohort →" }}
        />
        <Pricing
          ctaLabel="Join →"
          plans={[
            {
              tab: "Monthly",
              eyebrow: "MONTHLY",
              title: "Monthly",
              price: "$99",
              per: "/ month",
              note: "Cancel any time.",
              href: CHECKOUT.membershipMonthly,
            },
            {
              tab: "Quarterly",
              eyebrow: "EVERY 3 MONTHS",
              title: "Quarterly",
              price: "$269",
              per: "/ quarter",
              note: "Save 9%.",
              href: CHECKOUT.membershipQuarterly,
            },
            {
              tab: "6 months",
              eyebrow: "EVERY 6 MONTHS",
              title: "6 months",
              price: "$499",
              per: "/ 6 months",
              note: "Save 16%.",
              href: CHECKOUT.membership6Months,
            },
            {
              tab: "Annual",
              eyebrow: "BEST VALUE · COHORT INCLUDED",
              title: "Annual",
              price: "$897",
              per: "/ year",
              note: "Save 24%, and the live cohort is included.",
              href: CHECKOUT.membershipAnnual,
              highlight: true,
            },
          ]}
        />
        <ComparisonTable
          title="Free vs Membership"
          intro="Everything you get for free, and everything the Membership adds."
          plans={[
            { name: "Free", sub: "No card needed" },
            { name: "Membership", sub: "From $99 a month" },
          ]}
          groups={[
            {
              name: "Learn",
              rows: [
                {
                  label: "Self-paced courses",
                  cells: [
                    yes("AI-First Operations and Vibe Code Literacy"),
                    yes("Both free courses, plus the whole library"),
                  ],
                },
                {
                  label:
                    "The four programs: AI Education, AI Cowork, AI Automation, Production-Ready Agents",
                  cells: [no, yes("All four, self-paced")],
                },
                {
                  label: "Open from day one, in any order",
                  cells: [yes("The free courses"), yes("Everything")],
                },
                {
                  label: "Certificates",
                  cells: [no, yes("An Open Badge for each program you finish")],
                },
                {
                  label: "Templates and skills",
                  cells: [no, yes("Ready-made templates and skills to use in your own work")],
                },
              ],
            },
            {
              name: "Live",
              rows: [
                {
                  label: "Live workshops",
                  cells: [
                    yes("Free build workshops on Luma"),
                    yes("A members-only workshop every week, plus the free ones"),
                  ],
                },
                {
                  label: "Department workshops",
                  cells: [no, yes("Every quarter, for each department")],
                },
                { label: "Office hours", cells: [no, yes("Every week")] },
                {
                  label: "Workshop recordings",
                  cells: [no, yes("Every members’ workshop, to rewatch any time")],
                },
                { label: "Videos on YouTube", cells: [yes(), yes()] },
              ],
            },
            {
              name: "Community and cohort",
              rows: [
                {
                  label: "The members’ community on our own platform",
                  cells: [no, yes("Questions answered by Tylan directly")],
                },
                {
                  label: "The 5-week live cohort",
                  cells: [no, yes("Included in the annual plan")],
                },
              ],
            },
            {
              name: "Price and terms",
              rows: [
                {
                  label: "Price",
                  cells: [
                    { text: "Free" },
                    { text: "$99 a month, or $74.75 a month on the annual plan" },
                  ],
                },
                { label: "Cancel", cells: [{ text: "Nothing to cancel" }, { text: "Any time" }] },
                {
                  label: "Refund",
                  cells: [
                    { text: "—" },
                    { text: "A full refund within 14 days of your first payment" },
                  ],
                },
                { label: "Experience needed", cells: [{ text: "None" }, { text: "None" }] },
              ],
            },
          ]}
        />
        <EnrolmentNote
          eyebrow="IN ONE LINE"
          text="Free shows you how we teach. The Membership keeps you building with us every week."
        />
        <ProgramQuestions
          tone="lilac"
          items={[
            {
              q: "Do I have to take the programs in order?",
              a: "No. Everything is unlocked from day one. Start with whichever program matches what you want to do.",
            },
            {
              q: "Should I join the Membership or get a team Program?",
              a: "Same four programs. The Membership is the same for everyone and self-paced. Team Programs are scoped on a call and weighted to what your company is trying to accomplish.",
            },
            {
              q: "Is the live cohort included?",
              a: "Yes, with the yearly plan. Otherwise a cohort pass includes 3 months of Membership.",
            },
            {
              q: "How can I pay?",
              a: "Monthly, quarterly, every 6 months or yearly. The longer the plan, the lower the monthly rate.",
            },
            {
              q: "Can my company pay for it?",
              a: "Often, yes. Many companies have a training or learning budget that covers this. You get a receipt when you pay, which you can hand in to get reimbursed.",
            },
            {
              q: "What level do I need to start?",
              a: "None. You can start without ever having built software.",
            },
            {
              q: "Are the workshops recorded?",
              a: "Yes. Every members’ workshop is recorded, so you can rewatch it any time.",
            },
            {
              q: "Do I get a certificate?",
              a: "Yes. Finish a program and you get an Open Badge certificate to add to your LinkedIn profile.",
            },
            { q: "What language is it in?", a: "English." },
            {
              q: "Is there more than the courses?",
              a: "Yes. Members also get ready-made templates and skills to use in their own work.",
            },
            {
              q: "Who answers questions in the community?",
              a: "Tylan, directly. There is no support team in between.",
            },
            {
              q: "Can my company buy Memberships for its team?",
              a: "Yes. Otaku for Teams covers everyone on your team, all year, with a reporting dashboard.",
              link: { href: "/teams", label: "See Otaku for Teams →" },
            },
            {
              q: "Can I get my money back?",
              a: "Yes. A full refund within 14 days of your first payment. After that, cancel any time and you won’t be charged again.",
            },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          href="/cohort"
          title="Interested in the live cohort?"
          body="Five weeks, live and instructor-led. Included in the yearly plan."
          secondary={[
            { href: "/free", label: "Not ready yet? Start free →" },
            { href: "/services", label: "Want one-on-one help? See Services →" },
          ]}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
