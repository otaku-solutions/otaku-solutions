import { PhoneBar } from "@/components/site/site-header";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import {
  EnrolmentNote,
  HowWeDoIt,
  LearningObjectives,
  PageTurn,
  WhyItSticks,
  WorksWith,
} from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { CourseDialog } from "@/components/site/program/course-dialog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Cowork: hand AI your team's daily work",
  description:
    "A 5–10 week program. Connect Claude or ChatGPT to the tools you already use and hand it the work you do every day, built around your department.",
  alternates: { canonical: "/programs/ai-cowork" },
};

const I = (name: string) => `/site/icons/${name}.svg`;
const TOUR = (name: string) => `/site/programs/ai-cowork-tour-${name}.png`;

/** Figma "Page · AI Cowork" — Desktop 16:170 · Phone 329:8334. */
export default function AiCoworkPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        title="AI Cowork"
        tagline={["You're using it well.", "Now hand it the work."]}
        intro="Connect your assistant to the tools you already use, and hand it the work you do every day."
        stamps={["5–10 WEEKS", "CLAUDE OR CHATGPT", "ON YOUR DEPARTMENT’S WORK"]}
        photo="/site/programs/ai-cowork-photo.jpg"
      />
      <main id="main">
        <EnrolmentNote text="There's a part of your job you'd hand over tomorrow if you trusted it to get it right." />
        <LearningObjectives
          items={[
            {
              numeral: "I",
              icon: I("hand"),
              title: "Hand it real work",
              body: "pick the jobs you’d trust it with, then build the skills that handle them.",
              note: "hand it work",
            },
            {
              numeral: "II",
              icon: I("user-cog"),
              title: "Set it up as your own assistant",
              body: "give it your context and shape it around how you actually work.",
              note: "your own assistant",
            },
            {
              numeral: "III",
              icon: I("users"),
              title: "Share it with your team",
              body: "shared skills and folders, so what one person builds, everyone uses.",
              note: "the whole team",
            },
          ]}
        />
        <ProgramTour
          weeks="5–10 WEEKS"
          parts={[
            {
              title: "Live workshops",
              tag: "LIVE",
              icon: I("presentation-sm"),
              iconLarge: I("presentation"),
              image: TOUR("workshops"),
              alt: "Four live workshops: hand it real work, set it up as your assistant, connect your tools, share it with your team.",
              body: [
                "The idea, a demo on your kind of work, then hands-on.",
                "Hands-on every time, not a lecture.",
              ],
            },
            {
              title: "Self-paced course",
              tag: "SELF-PACED",
              icon: I("book-open-sm"),
              iconLarge: I("book-open-sm"),
              image: TOUR("course"),
              cta: <CourseDialog slug="ai-cowork" />,
              alt: "The self-paced AI Cowork course: 14 lessons.",
              body: [
                "14 lessons for whichever assistant you use, from setup to sharing.",
                "Work through it at your own pace, with 12 months of access.",
              ],
            },
            {
              title: "Built on your department",
              tag: "YOUR WORK",
              icon: I("briefcase-sm"),
              iconLarge: I("briefcase-sm"),
              image: TOUR("department"),
              alt: "Demos and exercises built on your department's real workflows.",
              body: [
                "We practise on your department’s actual work, never a stock example.",
                "Bring the reports, inboxes and spreadsheets you deal with every week.",
              ],
            },
            {
              title: "Demo day",
              tag: "END OF PROGRAM",
              icon: I("monitor-play-sm"),
              iconLarge: I("monitor-play-sm"),
              image: TOUR("demo-day"),
              alt: "Demo day: the team shows the workflows it has handed over.",
              body: [
                "You show the workflows you've handed over.",
                "The whole team sees what is now possible.",
              ],
            },
            {
              title: "Progress reports",
              tag: "EVERY WEEK",
              icon: I("chart-column-sm"),
              iconLarge: I("chart-column-sm"),
              image: TOUR("reports"),
              alt: "Weekly progress report: attendance, completion and submissions by team.",
              body: [
                "Attendance, completion and submissions, for whoever's paying.",
                "You'll know who's on track without chasing anyone.",
              ],
            },
            {
              title: "Certificate",
              tag: "WHEN YOU FINISH",
              icon: I("award-sm"),
              iconLarge: I("award-sm"),
              image: TOUR("certificate"),
              alt: "An Open Badge certificate for AI Cowork.",
              body: [
                "An Open Badge certificate each person can share when they finish.",
                "It goes on LinkedIn, a resume or an email signature.",
              ],
            },
          ]}
        />
        <HowWeDoIt
          intro="Just you, your team, or your whole organization. The material stays the same. What changes is where we put the weight."
          cards={[
            {
              icon: I("wrench"),
              title: "Your tools",
              body: "We teach on the assistant and the platforms you already pay for.",
            },
            {
              icon: I("target-cream"),
              title: "Your goal",
              body: "Everything is weighted to what you are actually trying to get done.",
            },
            {
              icon: I("layers"),
              title: "Your level",
              body: "We start where you are, whether you are new to AI or already building.",
            },
          ]}
        />
        <WorksWith
          intro="Claude Cowork, Claude Code, ChatGPT Work, Codex or Cursor. Bring the ones your team already has."
          tools={[
            { logo: "/site/logos/claude.svg", name: "Claude Cowork", maker: "by Anthropic" },
            { logo: "/site/logos/claude.svg", name: "Claude Code", maker: "by Anthropic" },
            { logo: "/site/logos/openai.svg", name: "ChatGPT Work", maker: "by OpenAI" },
            { logo: "/site/logos/codex.svg", name: "Codex", maker: "by OpenAI" },
            { logo: "/site/logos/cursor.svg", name: "Cursor", maker: "by Anysphere" },
          ]}
        />
        <WhyItSticks
          notes={[
            {
              icon: I("history"),
              title: "16 years of knowing what to hand over.",
              body: "From IFTTT to AI. Spotting the right work is the skill; the assistant is just today’s tool for it.",
            },
            {
              icon: I("briefcase"),
              title: "Your work, not a demo.",
              body: "You practise on your own tasks, in the apps your team already has open.",
            },
            {
              icon: I("share-2"),
              title: "Built once, used by everyone.",
              body: "Nothing stays trapped on one laptop.",
            },
          ]}
        />
        <ProgramQuestions
          items={[
            {
              icon: I("faq-compass"),
              q: "Do we need to take AI Education first?",
              a: "No. Each program stands on its own. Start with the one that matches what you are trying to do.",
            },
            {
              icon: I("faq-bot"),
              q: "Which assistants do you teach?",
              a: "Claude Cowork, Claude Code, ChatGPT Work, Codex and Cursor. We teach on the ones your team already has.",
            },
            {
              icon: I("faq-briefcase"),
              q: "Will it fit our kind of work?",
              a: "Yes. We build the examples from your department’s own tasks, so nothing is hypothetical.",
            },
            {
              icon: I("faq-user"),
              q: "Can one person take it on their own?",
              a: "Yes. The self-paced course is included in the Membership.",
            },
            {
              icon: I("faq-calendar-check"),
              q: "How long do we keep access to the course?",
              a: "12 months. Finish it and you get an Open Badge certificate to add to your LinkedIn profile.",
            },
            {
              icon: I("faq-phone"),
              q: "How do we get started?",
              a: "Book a free call. We look at what you need and scope the program together.",
              bookCall: true,
            },
          ]}
        />
        <PageTurn
          href="/programs/ai-automation"
          title="AI Automation"
          body="Cowork gets it doing your work. AI Automation gets it running without you."
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
