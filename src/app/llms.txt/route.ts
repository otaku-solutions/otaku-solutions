import { PROGRAM_COURSES } from "@/components/site/program/program-courses";
import { tutorials } from "@/lib/content/tutorials-content";

/*
 * /llms.txt (llmstxt.org): a plain Markdown map of the public site for AI assistants.
 * Page lines reuse each page's meta description; tutorials and courses come from the same
 * data as sitemap.ts, so new ones appear here automatically.
 */

export const dynamic = "force-static";

const SITE = "https://otakusolutions.io";

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${SITE}${path})${note ? `: ${note}` : ""}`;

const SECTIONS: [string, string[]][] = [
  [
    "Work with us",
    [
      link("Services", "/services", "Buy a block of hours and use it for any mix of AI education, consulting and development."),
      link("Retainer", "/retainer", "A flat monthly fee for unlimited automation requests, one active at a time. Pause any month."),
      link("Book a free call", "/book", "A free 20–30 minute call about the process costing you the most time."),
    ],
  ],
  [
    "For individuals",
    [
      link("Membership", "/membership", "The four team programs, self-paced, plus a weekly live workshop, office hours and a members' community. From $99 a month."),
      link("Live cohort", "/cohort", "A 5-week live cohort: go from never having built software to shipping a real app or tool with an AI coding agent."),
    ],
  ],
  [
    "For companies",
    [
      link("Otaku for Teams", "/teams", "Weekly live workshops, office hours and all four programs for every employee, all year."),
      link("AI Education", "/programs/ai-education", "A 5–6 week program: learn how AI assistants really work, then put them on the jobs your team still does by hand."),
      link("AI Cowork", "/programs/ai-cowork", "A 5–10 week program: connect Claude or ChatGPT to the tools you already use and hand it your daily work."),
      link("AI Automation", "/programs/ai-automation", "A 5–6 week program: build the automations and agents your business runs on, on platforms you already pay for."),
      link("Production-Ready Agents", "/programs/production-ready-agents", "A 5–8 week program: run AI agents properly with tracing, guardrails and evals, on infrastructure you control."),
      link("Custom workshops", "/workshops", "A hands-on AI and automation workshop built around your team's work, from 90 minutes to a full day."),
    ],
  ],
  [
    "Program courses",
    Object.values(PROGRAM_COURSES).map((c) => link(`${c.program} course`, `/programs/${c.slug}/course`)),
  ],
  [
    "Free",
    [
      link("Start free", "/free", "Free self-paced courses, live workshops and videos."),
      link("Tutorials", "/resources/tutorials", "Free step-by-step guides to automation and AI. No sign-up."),
    ],
  ],
  ["Tutorials", tutorials.map((t) => link(t.title, `/resources/tutorials/${t.slug}`, t.description))],
  [
    "Company",
    [
      link("About", "/about", "Otaku Solutions teaches, consults on and builds AI automation. Led by Tylan Miller, CAO · CTO."),
      link("Partners", "/partners", "Affiliates sell products, partners refer business, strategic partners build business together. By application."),
      link("Privacy policy", "/privacy"),
      link("Terms of service", "/terms"),
      link("Refund policy", "/refunds"),
    ],
  ],
];

export function GET() {
  const body = [
    "# Otaku Solutions",
    "",
    "> We teach teams to use AI, plan what to automate, and build the automations and agents your business runs on. Where your systems and agents come to life.",
    "",
    ...SECTIONS.flatMap(([heading, lines]) => [`## ${heading}`, "", ...lines, ""]),
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
