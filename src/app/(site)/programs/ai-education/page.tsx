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
  title: "AI Education: AI training for your team",
  description:
    "A 5–6 week program for companies. Learn how AI assistants really work, then put them on the jobs your team still does by hand.",
  alternates: { canonical: "/programs/ai-education" },
};

const I = (name: string) => `/site/icons/${name}.svg`;
const TOUR = (name: string) => `/site/programs/ai-education-tour-${name}.png`;

/** Figma "Page · AI Education" — Desktop 16:162 · Tablet 323:7614 · Phone 323:8249. */
export default function AiEducationPage() {
  return (
    <>
      <PhoneBar />
      <ProgramHero
        title="AI Education"
        tagline={["You already use AI.", "Now make it earn its keep."]}
        intro="Learn how these tools actually work, then put them on the jobs you still do by hand."
        stamps={["5–6 WEEKS", "ANY AI ASSISTANT", "HIPAA & PII COVERED"]}
        photo="/site/programs/ai-education-photo.jpg"
      />
      <main id="main">
        <EnrolmentNote text="You use an AI assistant most days and have a feeling you're using it badly. This is the least technical place to start." />
        <LearningObjectives
          items={[
            {
              numeral: "I",
              icon: I("target"),
              title: "Get what you asked for the first time",
              body: "because you'll know what's going on inside the model and how to instruct it.",
              note: "the foundation",
            },
            {
              numeral: "II",
              icon: I("workflow"),
              title: "Turn your repeat tasks into workflows",
              body: "you run every week.",
              note: "your own use cases",
            },
            {
              numeral: "III",
              icon: I("shield-check"),
              title: "Know what’s safe to put in",
              body: "HIPAA, PII and client information, and where these tools fall down.",
              note: "US data rules",
            },
          ]}
        />
        <ProgramTour
          weeks="5–6 WEEKS"
          parts={[
            {
              title: "Kickoff workshop",
              tag: "LIVE",
              icon: I("flag-sm"),
              iconLarge: I("flag"),
              image: TOUR("kickoff"),
              alt: "Kickoff workshop, week 1: set the goal together with your whole team.",
              body: [
                "We set the goal together and show what's possible.",
                "It sets the tone for the next 5–6 weeks.",
              ],
            },
            {
              title: "The AI Operator course",
              tag: "SELF-PACED",
              icon: I("book-open-sm"),
              iconLarge: I("book-open-sm"),
              image: TOUR("course"),
              cta: <CourseDialog slug="ai-education" />,
              alt: "The AI Operator course: 11 self-paced lessons.",
              body: [
                "11 lessons, each one the idea plus hands-on practice.",
                "Work through it at your own pace, with 12 months of access.",
              ],
            },
            {
              title: "Weekly office hours",
              tag: "EVERY WEEK",
              icon: I("messages-square-sm"),
              iconLarge: I("messages-square-sm"),
              image: TOUR("office-hours"),
              alt: "Weekly office hours: a live call to bring your questions.",
              body: [
                "Bring your questions; we keep you on track.",
                "Live, once a week, for the whole program.",
              ],
            },
            {
              title: "Progress dashboard",
              tag: "LIVE UPDATES",
              icon: I("chart-column-sm"),
              iconLarge: I("chart-column-sm"),
              image: TOUR("dashboard"),
              alt: "Progress dashboard: attendance and lesson progress for each person.",
              body: [
                "Attendance and lesson progress for everyone on the program.",
                "Spot who needs a hand before they fall behind.",
              ],
            },
            {
              title: "Certificate",
              tag: "WHEN YOU FINISH",
              icon: I("award-sm"),
              iconLarge: I("award-sm"),
              image: TOUR("certificate"),
              alt: "An Open Badge certificate for AI Education.",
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
          intro="Claude, ChatGPT, Gemini or Copilot. Bring the one your team already has."
          tools={[
            { logo: "/site/logos/claude.svg", name: "Claude", maker: "by Anthropic" },
            { logo: "/site/logos/openai.svg", name: "ChatGPT", maker: "by OpenAI" },
            { logo: "/site/logos/gemini.svg", name: "Gemini", maker: "by Google" },
            { logo: "/site/logos/copilot.svg", name: "Copilot", maker: "by Microsoft" },
          ]}
        />
        <WhyItSticks
          notes={[
            {
              icon: I("repeat"),
              title: "Same result, every time.",
              body: "You'll know why a prompt works, so you can repeat it on demand.",
            },
            {
              icon: I("zap"),
              title: "Workflows, not a list of ideas.",
              body: "You leave with things already running and saving you time.",
            },
            {
              icon: I("scale"),
              title: "Rules that apply to you.",
              body: "US data rules for your work, not somebody else's regulation.",
            },
          ]}
        />
        <ProgramQuestions
          items={[
            {
              icon: I("faq-flag"),
              q: "Do we need to know anything first?",
              a: "No. This is the least technical place to start. If you use an AI assistant, you are ready.",
            },
            {
              icon: I("faq-package"),
              q: "Do we need to buy new AI subscriptions?",
              a: "No. We teach on the assistant you already use: Claude, ChatGPT, Gemini or Copilot.",
            },
            {
              icon: I("faq-briefcase"),
              q: "Will it fit our industry?",
              a: "Yes. The material stays the same, and the examples and exercises are weighted to your work. US data rules like HIPAA and PII are covered.",
            },
            {
              icon: I("faq-user"),
              q: "Can one person take it on their own?",
              a: "Yes. The self-paced course is included in the Membership.",
            },
            {
              icon: I("faq-calendar-check"),
              q: "How long do we keep access to the course?",
              a: "12 months. Everyone who finishes also gets an Open Badge certificate they can share on LinkedIn.",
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
          href="/programs/ai-cowork"
          title="AI Cowork"
          body="Once you're using it well, AI Cowork gets it doing your job."
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
