import type { Module } from "../program/course";

/*
 * The two free courses on /free (Figma "Course · AI-First Operations" 166:2247 and
 * "Course · Vibe Code Literacy" 155:3403). Lesson visuals are exported from each lesson
 * page's "Visual" frame at 2x; the text around them carries the meaning, so they have
 * empty alt text.
 */

const C = (name: string) => `/site/icons/course/${name}.svg`;

export const AFO_MODULES: Module[] = [
  {
    name: "The foundation",
    lessons: [
      {
        title: "APIs first",
        desc: "Endpoints, authentication, JSON and webhooks: what sits under every tool.",
        more: "Learn it once and no single platform can lock you in.",
        icon: C("plug"),
        image: "/site/free/afo-01.webp",
        alt: "",
      },
    ],
  },
  {
    name: "What it is",
    lessons: [
      {
        title: "What AI-first operations is",
        desc: "Automation as a discipline, not a pile of button-clicks.",
        more: "With AI as the way you run it.",
        icon: C("lightbulb"),
        image: "/site/free/afo-02.webp",
        alt: "",
      },
      {
        title: "The building blocks",
        desc: "The building blocks every operation is made from.",
        more: "The same pieces, whichever tool you use.",
        icon: C("layers"),
        image: "/site/free/afo-03.webp",
        alt: "",
      },
    ],
  },
  {
    name: "The operator",
    lessons: [
      {
        title: "The roles of an operator",
        desc: "The roles of an operator, and the career path they add up to.",
        more: "Where you fit, and where it can go.",
        icon: C("users"),
        image: "/site/free/afo-04.webp",
        alt: "",
      },
      {
        title: "Where to start",
        desc: "An operator’s first 30 days.",
        more: "Plus the categories of tools, so you can choose your stack.",
        icon: C("compass"),
        image: "/site/free/afo-05.webp",
        alt: "",
      },
      {
        title: "Tool categories",
        desc: "The main kinds of tools an operator uses, and what each one is for.",
        more: "How to choose a stack without getting locked into one platform.",
        icon: C("wrench"),
        image: "/site/free/afo-06.webp",
        alt: "",
      },
    ],
  },
  {
    name: "Applied",
    lessons: [
      {
        title: "Portals",
        desc: "A private page where clients, members or staff log in and see their own information.",
        more: "How to build one on top of the data you already keep.",
        icon: C("lock-open"),
        image: "/site/free/afo-07.webp",
        alt: "",
      },
      {
        title: "Reporting and alerts",
        desc: "Reports that put themselves together, and alerts that tell you when something needs a look.",
        more: "So you stop checking by hand.",
        icon: C("bell-ring"),
        image: "/site/free/afo-08.webp",
        alt: "",
      },
      {
        title: "Surveys",
        desc: "Collect answers, then send each one where it needs to go.",
        more: "What happens after someone presses submit is the part you automate.",
        icon: C("clipboard-check"),
        image: "/site/free/afo-09.webp",
        alt: "",
      },
      {
        title: "Sync platforms",
        desc: "Keep the same information matching across the tools you use.",
        more: "Change it in one place and it updates everywhere else.",
        icon: C("refresh-cw"),
        image: "/site/free/afo-10.webp",
        alt: "",
      },
      {
        title: "Website builders",
        desc: "Build and update a website without writing code.",
        more: "And connect its forms and content to the rest of your operations.",
        icon: C("app-window"),
        image: "/site/free/afo-11.webp",
        alt: "",
      },
    ],
  },
  {
    name: "Strategy",
    lessons: [
      {
        title: "Does it work?",
        desc: "How to tell whether an automation is actually paying off.",
        more: "What to measure before and after you build it.",
        icon: C("scan-search"),
        image: "/site/free/afo-12.webp",
        alt: "",
      },
      {
        title: "Use cases",
        desc: "Automations, workflows, agents, alerts and apps: the five kinds of things you can build.",
        more: "How to spot which one a problem needs.",
        icon: C("target"),
        image: "/site/free/afo-13.webp",
        alt: "",
      },
      {
        title: "The benefits",
        desc: "What changes for a team once the repeat work runs on its own.",
        more: "And how to explain that to the people who sign off on it.",
        icon: C("trending-up"),
        image: "/site/free/afo-14.webp",
        alt: "",
      },
      {
        title: "What to expect next",
        desc: "Where this work is heading: AI operating the tools for you.",
        more: "Why the API foundation from lesson 1 still holds when the tools change.",
        icon: C("rocket"),
        image: "/site/free/afo-15.webp",
        alt: "",
      },
      {
        title: "Course summary",
        desc: "Everything in the course on one page.",
        more: "And where to go next: the free live workshops and the Membership.",
        icon: C("graduation-cap"),
        image: "/site/free/afo-16.webp",
        alt: "",
      },
    ],
  },
];

export const VCL_MODULES: Module[] = [
  {
    name: "Meet your builder",
    lessons: [
      {
        title: "Coding agents",
        desc: "The AI that writes, runs and fixes the code for you: Claude Code, Codex and Cursor.",
        more: "How to describe what you want so they build it right.",
        icon: C("bot"),
        image: "/site/free/vcl-01.webp",
        alt: "",
      },
      {
        title: "The command line",
        desc: "The text window where your coding agent and your tools actually run.",
        more: "Follow along, so you know what they’re doing on your machine.",
        icon: C("code"),
        image: "/site/free/vcl-02.webp",
        alt: "",
      },
    ],
  },
  {
    name: "Save and share your work",
    lessons: [
      {
        title: "Git",
        desc: "Save every version of your project as you build.",
        more: "When something breaks, go back to the last one that worked.",
        icon: C("git"),
        image: "/site/free/vcl-03.webp",
        alt: "",
      },
      {
        title: "GitHub",
        desc: "Keep your project online, backed up and shareable.",
        more: "It is also where Vercel and your server pick up each new version.",
        icon: C("github"),
        image: "/site/free/vcl-04.webp",
        alt: "",
      },
      {
        title: "Beads",
        desc: "An issue tracker your coding agent uses as its memory.",
        more: "Plans live in a dependency graph instead of messy markdown files, so long builds don’t lose their place.",
        icon: "beads",
        image: "/site/free/vcl-05.webp",
        alt: "",
      },
    ],
  },
  {
    name: "Build the app",
    lessons: [
      {
        title: "Next.js",
        desc: "One Next.js project holds both halves of your app.",
        more: "The frontend people see, and the backend that saves and fetches the data.",
        icon: C("nextjs"),
        image: "/site/free/vcl-06.webp",
        alt: "",
      },
      {
        title: "Secrets with Infisical",
        desc: "Keep API keys and passwords out of your code.",
        more: "Where they live, and why they never go on GitHub.",
        icon: C("key-round"),
        image: "/site/free/vcl-07.webp",
        alt: "",
      },
      {
        title: "Databases",
        desc: "Where your app keeps its data.",
        more: "Supabase and Turso, the two we build on.",
        icon: C("layers"),
        image: "/site/free/vcl-08.webp",
        alt: "",
      },
    ],
  },
  {
    name: "Go live",
    lessons: [
      {
        title: "Vercel",
        desc: "Put your Next.js app live at a real web address.",
        more: "Every push to GitHub can become a new version, live in minutes.",
        icon: C("vercel"),
        image: "/site/free/vcl-09.webp",
        alt: "",
      },
      {
        title: "Domains",
        desc: "Point your own web address at what you put live.",
        more: "The DNS records behind it, in plain language.",
        icon: C("compass"),
        image: "/site/free/vcl-10.webp",
        alt: "",
      },
      {
        title: "A VPS",
        desc: "Your own server, for apps that need to run all the time.",
        more: "What it is, when you need one, and when you don’t.",
        icon: C("server"),
        image: "/site/free/vcl-11.webp",
        alt: "",
      },
    ],
  },
];
