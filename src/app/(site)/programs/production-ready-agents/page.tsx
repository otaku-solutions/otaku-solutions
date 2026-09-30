import { PhoneBar } from "@/components/site/site-header";
import { BOOK_CALL_URL } from "@/components/site/nav-data";
import { PhoneCallBar } from "@/components/site/program/phone-call-bar";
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
import { StackPyramid } from "@/components/site/program/stack-pyramid";
import { SiteClose } from "@/components/site/site-close";
import { SiteFooter } from "@/components/site/site-footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Production-Ready Agents | Otaku Solutions" },
  description:
    "A 5–8 week program. Run AI agents properly: tracing, guardrails and evals, on infrastructure you control. Your keys, your data.",
  alternates: { canonical: "/programs/production-ready-agents" },
};

const I = (name: string) => `/site/icons/${name}.svg`;
const L = (name: string) => `/site/logos/${name}.svg`;
const TOUR = (name: string) => `/site/programs/production-ready-agents-tour-${name}.png`;
const chip = (logo: string, name: string, icon = false) => ({
  src: icon ? I(logo) : L(logo),
  name,
});

/** Figma "Page · Production-Ready Agents" — Desktop 16:186 · Phone 329:10670. */
export default function ProductionReadyAgentsPage() {
  return (
    <>
      <PhoneBar />
      {/* No stand-in photo in Figma yet (423:7173 is an empty slot) */}
      <ProgramHero
        title="Production-Ready Agents"
        tagline={["Anyone can get an agent working once.", "This is how you run one."]}
        intro="Tracing, guardrails and evals, running on infrastructure you control."
        stamps={["5–8 WEEKS", "YOUR KEYS, YOUR DATA", "NO CODING NEEDED TO START"]}
      />
      <main id="main">
        <EnrolmentNote text="You want to own it outright. You don't need to be a developer: you drive a coding agent like Claude Code, Cursor, Codex or Devin instead of typing code, which is how non-coders ship a real agent in week one." />
        <LearningObjectives
          items={[
            {
              numeral: "I",
              icon: I("bot"),
              title: "Build an agent that does a real job",
              body: "tools, memory, its own data and a real workflow, not a chat demo.",
              note: "a real job",
            },
            {
              numeral: "II",
              icon: I("activity"),
              title: "Keep it working",
              body: "tracing to see what it did, guardrails to keep it on track, and evals so you know it still works after a change.",
              note: "survives real use",
            },
            {
              numeral: "III",
              icon: I("server"),
              title: "Run it on your own keys and accounts",
              body: "so you can point it at client files, patient data, payroll and contracts.",
              note: "yours outright",
            },
          ]}
        />
        <ProgramTour
          weeks="5–8 WEEKS"
          parts={[
            {
              title: "Weekly live workshop",
              tag: "EVERY WEEK",
              icon: I("presentation-sm"),
              iconLarge: I("presentation"),
              image: TOUR("workshop"),
              alt: "Every session: teach one feature, a 30–40 minute live build, then deploy it.",
              body: [
                "One feature taught, then a 30–40 minute live build.",
                "Every session is built around one feature.",
              ],
            },
            {
              title: "Come-prepared brief",
              tag: "BEFORE EACH SESSION",
              icon: I("clipboard-check-sm"),
              iconLarge: I("clipboard-check-sm"),
              image: TOUR("brief"),
              alt: "A brief sent before each session so the time is spent building.",
              body: [
                "Sent ahead, so the session is all building.",
                "No time lost on setup once we start.",
              ],
            },
            {
              title: "Ship every week",
              tag: "EVERY SESSION",
              icon: I("calendar-check-sm"),
              iconLarge: I("calendar-check-sm"),
              image: TOUR("ship"),
              alt: "Every session ends with a deploy and a live URL.",
              body: [
                "Every session ends with a deploy and a live URL.",
                "You practise shipping weekly, not once at the end.",
              ],
            },
            {
              title: "Remix homework",
              tag: "BETWEEN SESSIONS",
              icon: I("shuffle-sm"),
              iconLarge: I("shuffle-sm"),
              image: TOUR("remix"),
              alt: "Remix homework: swap in your own use case and run it again.",
              body: [
                "Swap in your own use case and run it again.",
                "That's how the build becomes yours.",
              ],
            },
            {
              title: "Self-paced material",
              tag: "SELF-PACED",
              icon: I("book-open-sm"),
              iconLarge: I("book-open-sm"),
              image: TOUR("material"),
              alt: "Self-paced material: 12 lessons.",
              body: [
                "12 lessons, written and recorded, with 12 months of access.",
                "Go back to any week, any time.",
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
              alt: "An Open Badge certificate for Production-Ready Agents.",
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
              body: "One stack, Mastra, Supabase, Turso and Infisical, deployed wherever you choose.",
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
        <StackPyramid
          layers={[
            {
              eyebrow: "THE AGENT",
              title: "Mastra",
              body: "Agents, tools, workflows and MCP",
              marks: [{ src: L("mastra"), alt: "Mastra" }],
              tone: "navy",
            },
            {
              eyebrow: "MEMORY",
              title: "What it remembers",
              body: "History, working memory and recall",
              marks: [{ src: I("stack-history"), alt: "" }],
            },
            {
              eyebrow: "DATA",
              title: "Where the data lives",
              body: "Postgres and auth on Supabase, or storage on Turso",
              marks: [
                { src: L("supabase"), alt: "Supabase" },
                { src: L("turso"), alt: "Turso" },
              ],
            },
            {
              eyebrow: "GUARDRAILS AND EVALS",
              title: "Keeps it on track",
              body: "Processors guard what goes in and out; scorers check it still works after a change",
              marks: [
                { src: I("stack-shield-check"), alt: "" },
                { src: I("stack-list-checks"), alt: "" },
              ],
            },
            {
              eyebrow: "OBSERVABILITY",
              title: "See what it did",
              body: "Tracing, logs and metrics, in Mastra Studio or the tool you already use",
              chips: [
                chip("mastra", "Mastra Studio"),
                chip("langfuse", "Langfuse"),
                chip("datadog", "Datadog"),
                chip("sentry", "Sentry"),
                chip("posthog", "PostHog"),
                chip("braintrust", "Braintrust"),
                chip("opentelemetry", "OpenTelemetry"),
              ],
              also: "Also Arize, Arthur, Confident AI, Laminar and LangSmith.",
            },
            {
              eyebrow: "SECRETS",
              title: "Keys, never in the code",
              body: "Every key injected at run time with Infisical",
              marks: [{ src: L("infisical"), alt: "Infisical" }],
            },
            {
              eyebrow: "WHERE IT RUNS",
              title: "Deploy",
              body: "",
              tone: "butter",
              chipRows: [
                {
                  chips: [
                    chip("vercel", "Vercel"),
                    chip("netlify", "Netlify"),
                    chip("cloudflare", "Cloudflare"),
                    chip("aws", "AWS"),
                    chip("azure", "Azure"),
                    chip("digitalocean", "DigitalOcean"),
                    chip("kubernetes", "Kubernetes"),
                    chip("render", "Render"),
                    chip("temporal", "Temporal"),
                    chip("neon", "Neon"),
                    chip("mastra", "Mastra platform"),
                  ],
                },
                {
                  label: "Or any Node.js host:",
                  chips: [
                    chip("railway", "Railway"),
                    chip("stack-server", "Your own server", true),
                  ],
                },
              ],
              also: "Also Amazon EC2, Bedrock AgentCore, Inngest.",
            },
          ]}
          builtWith={[
            chip("claude", "Claude Code"),
            chip("cursor", "Cursor"),
            chip("codex", "Codex"),
            chip("devin", "Devin"),
          ]}
          rules="THREE HOUSE RULES, EVERY SESSION:  SECRETS THROUGH INFISICAL, NEVER HARDCODED  ·  EVERY TOOL DRIVEN BY ITS COMMAND LINE  ·  ONE STACK YOU COMMIT TO"
        />
        <WhyItSticks
          notes={[
            {
              icon: I("rocket"),
              title: "You ship every week.",
              body: "Not once at the end. Every session ends with something live.",
            },
            {
              icon: I("bell-ring"),
              title: "You'll know when it breaks before your customer does.",
              body: "Tracing and evals are part of the build, not an extra.",
            },
            {
              icon: I("key-round"),
              title: "The last move you'll make.",
              body: "Your keys, your accounts, your code. Nothing left to reprice you or lock you in.",
            },
          ]}
        />
        <ProgramQuestions
          items={[
            {
              icon: I("faq-code"),
              q: "Do we need to be developers?",
              a: "No. You drive a coding agent like Claude Code, Cursor, Codex or Devin instead of typing code. The ramp is how much you direct versus write, not whether you can code.",
            },
            {
              icon: I("faq-layers"),
              q: "What stack do you teach?",
              a: "Mastra for the agent, Supabase or Turso for data, and Infisical for secrets. One stack you commit to.",
            },
            {
              icon: I("faq-server"),
              q: "Where does it run?",
              a: "Wherever you choose: Vercel, Cloudflare, AWS, Render and the other hosts Mastra supports, or any server that runs Node.js.",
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
          href={BOOK_CALL_URL}
          external
          eyebrow="INTERESTED?"
          title="Book a free call"
          body="Free, 20–30 minutes. We look at what you need and scope your program together."
        />
      </main>
      <SiteClose />
      <SiteFooter />
      <PhoneCallBar />
    </>
  );
}
