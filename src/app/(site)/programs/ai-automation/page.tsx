import { PhoneBar } from "@/components/site/site-header";
import { ProgramHero } from "@/components/site/program/program-hero";
import { ProgramQuestions } from "@/components/site/program/program-questions";
import {
  EnrolmentNote,
  HowWeDoIt,
  LearningObjectives,
  PageTurn,
  WhyItSticks,
} from "@/components/site/program/program-sections";
import { ProgramTour } from "@/components/site/program/program-tour";
import { ToolMarquee } from "@/components/site/program/tool-marquee";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import { CourseDialog } from "@/components/site/program/course-dialog";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Automation: automations and agents",
  description:
    "A 5–6 week program for companies. Build the automations and agents your business runs on, on the platforms you already pay for.",
  alternates: { canonical: "/programs/ai-automation" },
};

const I = (name: string) => `/site/icons/${name}.svg`;
const L = (name: string) => `/site/logos/${name}.svg`;
const TOUR = (name: string) => `/site/programs/ai-automation-tour-${name}.png`;

/** Figma "Page · AI Automation" — Desktop 16:178 · Phone 329:9424. */
export default function AiAutomationPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7170 is an empty slot) */}
      <ProgramHero
        motion="ai-automation"
        title="AI Automation"
        tagline={["You've hit what the tool can do.", "Build past it."]}
        intro="Build the automations and agents your business runs on, on the platforms you already pay for."
        stamps={["5–6 WEEKS", "AUTOMATIONS & AGENTS", "ON TOOLS YOU ALREADY PAY FOR"]}
      />
      <main id="main">
        <EnrolmentNote text="You've tried a no-code tool and hit its ceiling. Most people start here, because that's usually where the wall is." />
        <LearningObjectives
          items={[
            {
              numeral: "I",
              icon: I("list-checks"),
              title: "Pick the right work",
              body: "know which processes are worth automating, scope them properly, and finish them.",
              note: "the method",
            },
            {
              numeral: "II",
              icon: I("layers-rust"),
              title: "See what's underneath",
              body: "APIs, webhooks and data, the same few things under every tool you'll ever use.",
              note: "the foundation",
            },
            {
              numeral: "III",
              icon: I("map"),
              title: "Know the full range",
              body: "from a simple alert to a full internal app, and every workflow and agent in between.",
              note: "the full range",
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
              alt: "Kickoff workshop, week 1: pick the first build with your whole team.",
              body: [
                "We set the goal and pick the first thing worth building.",
                "It sets the tone for the next 5–6 weeks.",
              ],
            },
            {
              title: "Self-paced course",
              tag: "SELF-PACED",
              icon: I("book-open-sm"),
              iconLarge: I("book-open-sm"),
              image: TOUR("course"),
              cta: <CourseDialog slug="ai-automation" />,
              alt: "The self-paced AI Automation course: 16 lessons.",
              body: [
                "16 lessons, written and recorded, with 12 months of access.",
                "Go back to it whenever you hit something new.",
              ],
            },
            {
              title: "Weekly live workshops",
              tag: "EVERY WEEK",
              icon: I("presentation-sm"),
              iconLarge: I("presentation"),
              image: TOUR("workshops"),
              alt: "Weekly live workshops where real use cases are built live.",
              body: [
                "We go through the material and build real use cases live.",
                "You watch it built, then build it yourself.",
              ],
            },
            {
              title: "Practice on your own tools",
              tabLabel: "Your own tools",
              tag: "HANDS-ON",
              icon: I("wrench-sm"),
              iconLarge: I("wrench-sm"),
              image: TOUR("own-tools"),
              alt: "Practice applied to the platforms your team already runs.",
              body: [
                "Everything applied to the platforms you already run.",
                "What you practise on is what you keep using.",
              ],
            },
            {
              title: "Hackathon",
              tag: "END OF PROGRAM",
              icon: I("rocket-sm"),
              iconLarge: I("rocket-sm"),
              image: TOUR("hackathon"),
              alt: "A 3–5 day hackathon that ends with a demo day.",
              body: [
                "3–5 days where everyone builds a real use case, on-site or virtual.",
                "It ends with a demo day, and shipping your build is how you earn the Open Badge certificate.",
              ],
            },
            {
              title: "Progress dashboard",
              tag: "LIVE UPDATES",
              icon: I("chart-column-sm"),
              iconLarge: I("chart-column-sm"),
              image: "/site/programs/ai-education-tour-dashboard.png",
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
              alt: "An Open Badge certificate for AI Automation.",
              body: [
                "An Open Badge, earned by shipping a real use case at the hackathon.",
                "Share it on LinkedIn, a resume or an email signature.",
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
        <ToolMarquee
          intro="Automation platforms, agent builders, and the databases and coding agents behind them. We teach on the ones you already run."
          rows={[
            [
              { logo: L("zapier"), name: "Zapier", maker: "No-code automation" },
              { logo: L("make"), name: "Make", maker: "Visual automation" },
              { logo: L("n8n"), name: "n8n", maker: "Open-source automation" },
              { logo: L("airtable"), name: "Airtable", maker: "Database and tables" },
              { logo: L("supabase"), name: "Supabase", maker: "Database and auth" },
              { logo: L("notion"), name: "Notion", maker: "Docs and databases" },
              { logo: L("firecrawl"), name: "Firecrawl", maker: "Web data" },
            ],
            [
              { logo: L("claude"), name: "Claude Agents", maker: "by Anthropic" },
              { logo: L("openai"), name: "Workspace agents", maker: "by OpenAI" },
              { logo: L("claude"), name: "Claude Code", maker: "by Anthropic" },
              { logo: L("cursor"), name: "Cursor", maker: "Coding agent" },
              { logo: L("vapi"), name: "Vapi", maker: "Voice agents" },
              { logo: L("livekit"), name: "LiveKit", maker: "Voice and video agents" },
            ],
          ]}
        />
        <WhyItSticks
          notes={[
            {
              icon: I("ban"),
              title: "You'll know what not to automate.",
              body: "The expensive mistakes are always the things that should have stayed manual.",
            },
            {
              icon: I("refresh-cw"),
              title: "Nothing to relearn when the tool changes.",
              body: "Zapier, Make and n8n sit on the same foundations; learn them once.",
            },
            {
              icon: I("map-lg"),
              title: "You'll see the whole map.",
              body: "Not just what your current tool supports.",
            },
          ]}
        />
        <ProgramQuestions
          items={[
            {
              icon: I("faq-compass"),
              q: "Do we need to take another program first?",
              a: "No. Each program stands on its own. This is where most teams start, because it is usually where the wall is.",
            },
            {
              icon: I("faq-wrench"),
              q: "Which tools do you teach on?",
              a: "Zapier, Make, n8n, Airtable, Supabase, Notion, Firecrawl, Vapi, LiveKit, Claude Code, Cursor, Claude Agents and OpenAI Workspace agents. We start with the ones you already pay for.",
            },
            {
              icon: I("faq-code"),
              q: "Do we need to know how to code?",
              a: "No. We teach APIs, webhooks and data from the ground up, just enough to build past what the tool does on its own.",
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
          href="/programs/production-ready-agents"
          title="Production-Ready Agents"
          body="AI Automation gets it running on the platforms you pay for. Production-Ready Agents moves it onto your own."
        />
      </main>
      <SiteClose />
      <SiteFooter />
    </>
  );
}
