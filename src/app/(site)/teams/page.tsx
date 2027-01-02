import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import { PageTurn } from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { EngagementSteps } from "@/components/site/services/services-sections";
import { PhoneBar } from "@/components/site/site-header";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { IconCards, ProgramCards } from "@/components/site/teams/teams-sections";
import { TEAMS_TOUR } from "@/components/site/teams/teams-tour";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Otaku for Teams: year-round training in automation and AI | Otaku Solutions",
  },
  description:
    "Weekly live workshops, office hours and all four programs for every employee, all year, with a dashboard that tracks progress.",
  alternates: { canonical: "/teams" },
};

const I = (name: string) => `/site/icons/${name}.svg`;

/** Figma "Page · Otaku for Teams" — Desktop 232:3998 · Phone 337:11691. */
export default function TeamsPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7182 is an empty slot) */}
      <ProgramHero
        motion="teams"
        eyebrow="FOR COMPANIES"
        title="Otaku for Teams"
        tagline={["Training in automation and AI all year,", "for everyone on your team."]}
        intro="Weekly live workshops, office hours and all four programs, for every employee. With a progress dashboard, and a direct line to Tylan."
        stamps={["EVERY EMPLOYEE", "ALL YEAR", "OPEN BADGE CERTIFICATES"]}
      />
      <main id="main">
        <IconCards
          eyebrow="WHY ALL YEAR"
          title="Training has to be continuous."
          intro="A one-off course goes out of date. Your team needs to keep up every week, next to running the business."
          cards={[
            {
              icon: I("refresh-cw-cream"),
              title: "The tools keep changing",
              body: "What your team can hand to AI keeps growing. A live session every week means nobody falls behind.",
            },
            {
              icon: I("scan-search-cream"),
              title: "Sales isn’t Finance",
              body: "Each department has its own busywork. Each one gets workshops on its own work, not a generic demo.",
            },
            {
              icon: I("clock-cream"),
              title: "The work doesn’t stop",
              body: "Short lessons and one weekly session fit between meetings, so learning doesn’t wait for a quiet month.",
            },
          ]}
        />
        <EngagementSteps
          heading="How it rolls out"
          numerals={["I", "II", "III", "IV"]}
          steps={[
            {
              icon: I("user-cog-rust"),
              title: "Onboarding",
              body: "Everyone on your team gets an account and all four programs on day one.",
            },
            {
              icon: I("flag-rust"),
              title: "Kickoff",
              body: "One live session for the whole team to pick the first work worth taking off its plate.",
            },
            {
              icon: I("calendar-check-rust"),
              title: "All-year access",
              body: "Weekly live workshops, office hours, the courses and the community, all year.",
            },
            {
              icon: I("chart-column-rust"),
              title: "Measure results",
              body: "Track progress by person and by department. People earn Open Badge certificates as they finish.",
            },
          ]}
        />
        <ProgramTour
          heading="What’s included"
          label="What’s included"
          weeks="7 THINGS"
          parts={TEAMS_TOUR}
        />
        <IconCards
          eyebrow="JUST FOR COMPANIES"
          title="On top of the programs and live sessions."
          intro="What a company plan adds, so you can see it working across the whole team."
          cards={[
            {
              icon: I("chart-column-cream"),
              title: "Reporting dashboard",
              body: "Progress for every person and department, so you can help anyone who stalls before they drop off.",
            },
            {
              icon: I("briefcase-cream"),
              title: "Department workshops",
              body: "A workshop each quarter for each department (Sales, Marketing, Operations, Finance, HR and Management), built on that team’s real work.",
            },
            {
              icon: I("phone-cream"),
              title: "A direct line to Tylan",
              body: "One person who knows your team and your goals, from kickoff through the whole year.",
            },
          ]}
        />
        <ProgramCards id="programs" title="Prefer a focused program?" />
        <ProgramQuestions
          tone="lilac"
          items={[
            {
              q: "How is this different from the Programs?",
              a: "The Programs are focused 5 to 10 week tracks, scoped around one goal. Otaku for Teams is all year, for everyone, and keeps your team current.",
            },
            {
              q: "Who runs the sessions?",
              a: "Tylan runs every live workshop and office hours, and answers questions in the community.",
            },
            {
              q: "Do we get reporting?",
              a: "Yes. One dashboard shows progress for each person and each department.",
            },
            {
              q: "Can we add custom workshops?",
              a: "Yes. Add-ons include coaching check-ins, private office hours, custom workshops and custom programs.",
            },
            {
              q: "Are the sessions recorded?",
              a: "Yes. Every workshop is recorded, so anyone can rewatch it.",
            },
            { q: "What language is it in?", a: "English." },
            {
              q: "How much does it cost?",
              a: "It depends on the size of your team. Book a free call and you’ll leave it with a price.",
              bookCall: true,
            },
          ].map((item) => ({ icon: I("message-circle-rust"), ...item }))}
        />
        <PageTurn
          href={BOOK_CALL_URL}
          eyebrow="INTERESTED?"
          title="Book a free call"
          body="Free, 30 minutes. Tell us where your team’s hours go and leave with a plan."
          secondary={[
            { href: "#programs", label: "Want a focused track? See the programs →" },
          ]}
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
