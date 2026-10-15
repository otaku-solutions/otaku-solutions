import { HomeFounder } from "@/components/site/home/founder";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import { PageTurn } from "@/components/site/program/program-sections";
import { EngagementSteps } from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { IconCards, ProgramCards } from "@/components/site/teams/teams-sections";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Custom AI workshops for your team | Otaku Solutions" },
  description:
    "A hands-on AI and automation workshop built around your team's work, from 90 minutes to a full day, online or on-site.",
  alternates: { canonical: "/workshops" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Workshops" — Desktop 255:4295. */
export default function WorkshopsPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7185 is an empty slot) */}
      <ProgramHero
        motion="workshops"
        eyebrow="FOR COMPANIES"
        title="Custom workshops"
        tagline="One session, built for your team."
        intro="A hands-on workshop on AI and automation, built around your team’s work. Your people leave with new skills and a real use case, ready to use the next day."
        stamps={["90 MINUTES TO A FULL DAY", "AT YOUR OFFICE OR ONLINE", "BUILT FOR YOUR TEAM"]}
        membershipLink={false}
      />
      <main id="main">
        <IconCards
          eyebrow="WHAT WE COVER"
          title="Pick what your team needs."
          intro="Every workshop is built from these, weighted to your team."
          cards={[
            {
              icon: I("lightbulb-cream"),
              title: "AI-first operations",
              body: "How to run your work with AI at the center, on top of the software you already pay for.",
            },
            {
              icon: I("search-cream"),
              title: "Finding the right use cases",
              body: "Spot the work worth automating in your team, and pick what to build first.",
            },
            {
              icon: I("hammer-cream-md"),
              title: "Building one, together",
              body: "Build a real AI or automation use case from your own work, live, in the session.",
            },
          ]}
        />
        <EngagementSteps
          heading="How it works"
          numerals={["I", "II", "III"]}
          steps={[
            {
              icon: I("users-rust"),
              title: "Built for your team",
              body: "One department or the whole company, with examples pulled from the work they already do.",
            },
            {
              icon: I("clock-rust"),
              title: "Flexible length",
              body: "90 minutes to get started, a half day to go deeper, or a full day to build. You pick what the calendar allows.",
            },
            {
              icon: I("map-rust"),
              title: "Your office or a video call",
              body: "We come to you, or run it over video.",
            },
          ]}
        />
        <HomeFounder eyebrow="EVERY WORKSHOP IS LED BY" />
        <ProgramCards id="programs" title="Want more than one session?" />
        <ProgramQuestions
          tone="lilac"
          items={[
            {
              q: "How is a workshop different from a Program?",
              a: "A workshop is one session, built for your team. The Programs run 5 to 10 weeks with a course, weekly sessions and a demo day or hackathon.",
            },
            {
              q: "How long is a workshop?",
              a: "From a 90-minute intro to a full day. We pick the length together on the call.",
            },
            { q: "Can you come to our office?", a: "Yes. Workshops run online or on-site." },
            {
              q: "What will my team leave with?",
              a: "New skills they can use the next day, and at least one real use case from your own work, built in the session.",
            },
            { q: "Who leads it?", a: "Tylan leads every workshop." },
            { q: "What language is it in?", a: "English." },
            {
              q: "How much does it cost?",
              a: "It depends on the length, the format and the size of your team. Book a free call and you’ll leave it with a price.",
              bookCall: true,
            },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          href={BOOK_CALL_URL}
          eyebrow="INTERESTED?"
          title="Book a free call"
          body="Free, 30 minutes. Tell us about your team and we will scope the workshop together."
          secondary={[
            { href: "/teams", label: "Want training all year? See Otaku for Teams →" },
            { href: "#programs", label: "Want a focused track? See the programs →" },
          ]}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
