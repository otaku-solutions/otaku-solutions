import type { Module } from "../free/course";

/*
 * The self-paced course inside each program (Figma "Course · AI Education" 206:4529,
 * "Course · AI Cowork" 210:5091, "Course · AI Automation" 213:5923, "Course ·
 * Production-Ready Agents" 220:5541). Lesson visuals are exported from each lesson page's
 * "Visual" frame at 2x; the text around them carries the meaning, so they have empty alt.
 */

const C = (name: string) => `/site/icons/course/${name}.svg`;

export type ProgramCourse = {
  /** Program page slug, and the folder of the course's own page. */
  slug: string;
  program: string;
  code: string;
  sideTitle: string;
  eyebrow: string;
  title: string;
  intro: string;
  modules: Module[];
};

export const PROGRAM_COURSES: Record<string, ProgramCourse> = {
  "ai-education": {
    slug: "ai-education",
    program: "AI Education",
    code: "AI EDUCATION",
    sideTitle: "The AI Operator course",
    eyebrow: "PART OF AI EDUCATION · SELF-PACED · 12 MONTHS ACCESS",
    title: "The AI Operator course",
    intro:
      "The self-paced course inside AI Education. How these tools work, how to get what you asked for, and how to use them safely. Each lesson is the idea plus hands-on practice.",
    modules: [
      {
        name: "How AI works",
        lessons: [
          {
            title: "What generative AI is",
            desc: "What generative AI is, and the kinds of things it can make.",
            more: "The words you will hear everywhere, explained once.",
            icon: C("lightbulb"),
            image: "/site/programs/course/aied-01.webp",
            alt: "",
          },
          {
            title: "How the models actually work",
            desc: "What happens between your question and its answer.",
            more: "Why the same question can get a different answer.",
            icon: C("layers"),
            image: "/site/programs/course/aied-02.webp",
            alt: "",
          },
          {
            title: "The different assistants",
            desc: "Claude, ChatGPT, Gemini and Copilot, side by side.",
            more: "Which one fits which job.",
            icon: C("bot"),
            image: "/site/programs/course/aied-03.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Get what you asked for",
        lessons: [
          {
            title: "Writing prompts that work",
            desc: "How to ask so you get it right the first time.",
            more: "The parts of a prompt that make the biggest difference.",
            icon: C("message-square-text"),
            image: "/site/programs/course/aied-04.webp",
            alt: "",
          },
          {
            title: "Settings that change the answer",
            desc: "The settings behind the chat box, and what each one changes.",
            more: "When to change them and when to leave them alone.",
            icon: C("settings"),
            image: "/site/programs/course/aied-05.webp",
            alt: "",
          },
          {
            title: "Finding your own use cases",
            desc: "How to spot the work in your week that AI can take on.",
            more: "Which ones are worth starting with.",
            icon: C("search"),
            image: "/site/programs/course/aied-06.webp",
            alt: "",
          },
          {
            title: "Turning a task into a workflow",
            desc: "Turn a task you do every week into steps AI runs the same way each time.",
            more: "Build it once and keep using it.",
            icon: C("workflow"),
            image: "/site/programs/course/aied-07.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Use it safely",
        lessons: [
          {
            title: "Where AI falls down",
            desc: "The mistakes AI makes, and how to spot them.",
            more: "Why it can sound certain and still be wrong.",
            icon: C("ban"),
            image: "/site/programs/course/aied-08.webp",
            alt: "",
          },
          {
            title: "Working around its limits",
            desc: "Simple habits that catch mistakes before they reach anyone.",
            more: "How to check its work without redoing it.",
            icon: C("shield-check"),
            image: "/site/programs/course/aied-09.webp",
            alt: "",
          },
          {
            title: "HIPAA, PII and client data",
            desc: "What you can and cannot put into an AI assistant under US rules.",
            more: "Health information, personal details and client files, in plain words.",
            icon: C("key-round"),
            image: "/site/programs/course/aied-10.webp",
            alt: "",
          },
          {
            title: "The EU AI Act",
            desc: "What the EU AI Act asks of companies that use AI.",
            more: "And when it can apply to you, even outside Europe.",
            icon: C("scale"),
            image: "/site/programs/course/aied-11.webp",
            alt: "",
          },
        ],
      },
    ],
  },
  "ai-cowork": {
    slug: "ai-cowork",
    program: "AI Cowork",
    code: "AI COWORK",
    sideTitle: "The AI Cowork course",
    eyebrow: "PART OF AI COWORK · SELF-PACED · 12 MONTHS ACCESS",
    title: "The AI Cowork course",
    intro:
      "The self-paced course inside AI Cowork, for whichever assistant your team uses. Hand it real work, set it up as your own assistant, and share what you build with your team.",
    modules: [
      {
        name: "Hand it real work",
        lessons: [
          {
            title: "What a working assistant is",
            desc: "An assistant that does the work, not just answers questions.",
            more: "What changes when it can open files and use your tools.",
            icon: C("bot"),
            image: "/site/programs/course/cowork-01.webp",
            alt: "",
          },
          {
            title: "Getting set up",
            desc: "Getting your assistant installed and ready for real work.",
            more: "Your first small task, start to finish.",
            icon: C("settings"),
            image: "/site/programs/course/cowork-02.webp",
            alt: "",
          },
          {
            title: "How to think about handing work over",
            desc: "Which work is worth handing over, and which is not.",
            more: "How to ask so it comes back right.",
            icon: C("hand"),
            image: "/site/programs/course/cowork-03.webp",
            alt: "",
          },
          {
            title: "How sessions work",
            desc: "What happens while it works, and when it checks with you.",
            more: "How long a job can run, and how to steer it.",
            icon: C("clock"),
            image: "/site/programs/course/cowork-04.webp",
            alt: "",
          },
          {
            title: "Working with your files",
            desc: "Letting it read, sort and write the files you work with.",
            more: "Keeping it to the folders it should touch.",
            icon: C("library"),
            image: "/site/programs/course/cowork-05.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Set it up as your own assistant",
        lessons: [
          {
            title: "Connecting your tools",
            desc: "Hooking your assistant up to the tools you already use.",
            more: "So it can pull what it needs and act where the work is.",
            icon: C("plug"),
            image: "/site/programs/course/cowork-06.webp",
            alt: "",
          },
          {
            title: "Custom connections",
            desc: "Connecting a tool that is not on the list yet.",
            more: "What an API is, just enough to do it.",
            icon: C("wrench"),
            image: "/site/programs/course/cowork-07.webp",
            alt: "",
          },
          {
            title: "Working in your browser",
            desc: "Letting it work in web pages for you.",
            more: "Where that helps, and where to keep it on a short leash.",
            icon: C("app-window"),
            image: "/site/programs/course/cowork-08.webp",
            alt: "",
          },
          {
            title: "Giving it your context",
            desc: "Teaching it how you work, so you stop repeating yourself.",
            more: "The instructions that make it feel like yours.",
            icon: C("user-cog"),
            image: "/site/programs/course/cowork-09.webp",
            alt: "",
          },
          {
            title: "Projects",
            desc: "Keeping each piece of work in its own project.",
            more: "With its own files and instructions ready every time.",
            icon: C("layers"),
            image: "/site/programs/course/cowork-10.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Share it with your team",
        lessons: [
          {
            title: "Skills",
            desc: "Turning a task you do often into a skill it runs on request.",
            more: "Build it once, use it every week.",
            icon: C("hammer"),
            image: "/site/programs/course/cowork-11.webp",
            alt: "",
          },
          {
            title: "Sharing skills with your team",
            desc: "Getting a skill from your laptop to everyone on the team.",
            more: "So the best way to do a task becomes the normal way.",
            icon: C("share-2"),
            image: "/site/programs/course/cowork-12.webp",
            alt: "",
          },
          {
            title: "Team folders",
            desc: "Working from shared folders instead of personal copies.",
            more: "What one person sets up, everyone can use.",
            icon: C("users"),
            image: "/site/programs/course/cowork-13.webp",
            alt: "",
          },
          {
            title: "Your demo day workflow",
            desc: "Choosing the workflow you will hand over and present.",
            more: "Getting it ready to show the team on demo day.",
            icon: C("presentation"),
            image: "/site/programs/course/cowork-14.webp",
            alt: "",
          },
        ],
      },
    ],
  },
  "ai-automation": {
    slug: "ai-automation",
    program: "AI Automation",
    code: "AI AUTOMATION",
    sideTitle: "The AI Automation course",
    eyebrow: "PART OF AI AUTOMATION · SELF-PACED · 12 MONTHS ACCESS",
    title: "The AI Automation course",
    intro:
      "The self-paced course inside AI Automation. Pick the right work, learn what sits under every tool, then build automations, AI workflows and agents on the platforms you already use.",
    modules: [
      {
        name: "Pick the right work",
        lessons: [
          {
            title: "Spotting what to automate",
            desc: "How to find the work that is worth automating, and the work that is not.",
            more: "The questions to ask before you build anything.",
            icon: C("scan-search"),
            image: "/site/programs/course/auto-01.webp",
            alt: "",
          },
          {
            title: "Scoping a process",
            desc: "Mapping a process before you touch a tool.",
            more: "So you know exactly what you are building.",
            icon: C("map"),
            image: "/site/programs/course/auto-02.webp",
            alt: "",
          },
          {
            title: "Shipping it, not half-building it",
            desc: "Getting a build from working-on-my-machine to running for real.",
            more: "And keeping it running after launch.",
            icon: C("rocket"),
            image: "/site/programs/course/auto-03.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Data and databases",
        lessons: [
          {
            title: "How the web works",
            desc: "What actually happens when one tool talks to another.",
            more: "Just enough to stop it feeling like magic.",
            icon: C("app-window"),
            image: "/site/programs/course/auto-04.webp",
            alt: "",
          },
          {
            title: "Objects and data types",
            desc: "The kinds of data every tool passes around.",
            more: "Why a date or a list breaks your automation, and how to fix it.",
            icon: C("layers"),
            image: "/site/programs/course/auto-05.webp",
            alt: "",
          },
          {
            title: "Transforming data",
            desc: "Getting data from the shape it arrives in to the shape you need.",
            more: "Formatting, splitting and merging without a spreadsheet.",
            icon: C("shuffle"),
            image: "/site/programs/course/auto-06.webp",
            alt: "",
          },
          {
            title: "Databases and schema",
            desc: "Where your data lives, and how to set it up so it stays useful.",
            more: "Tables, fields and how they connect.",
            icon: C("server"),
            image: "/site/programs/course/auto-07.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Work with APIs",
        lessons: [
          {
            title: "Reading API documentation",
            desc: "How to read the manual every tool publishes for its API.",
            more: "Finding what you need without reading all of it.",
            icon: C("book-open"),
            image: "/site/programs/course/auto-08.webp",
            alt: "",
          },
          {
            title: "Making API requests",
            desc: "Asking another tool for data, or telling it to do something.",
            more: "Your first requests, step by step.",
            icon: C("plug"),
            image: "/site/programs/course/auto-09.webp",
            alt: "",
          },
          {
            title: "Working with JSON",
            desc: "The format almost every tool uses to send data.",
            more: "How to read it and pull out what you need.",
            icon: C("code"),
            image: "/site/programs/course/auto-10.webp",
            alt: "",
          },
          {
            title: "Setting up webhooks",
            desc: "Letting one tool tell another the moment something happens.",
            more: "So your automations start on their own.",
            icon: C("zap"),
            image: "/site/programs/course/auto-11.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Build it",
        lessons: [
          {
            title: "Building automations",
            desc: "Putting it together into automations on Zapier, Make or n8n.",
            more: "The same pattern, whichever platform you use.",
            icon: C("workflow"),
            image: "/site/programs/course/auto-12.webp",
            alt: "",
          },
          {
            title: "AI workflows",
            desc: "Adding an AI step to an automation.",
            more: "Summaries, extraction and drafts that run on their own.",
            icon: C("refresh-cw"),
            image: "/site/programs/course/auto-13.webp",
            alt: "",
          },
          {
            title: "AI agents",
            desc: "Agents that decide what to do next, not just follow steps.",
            more: "Where they help, and where a plain automation is better.",
            icon: C("bot"),
            image: "/site/programs/course/auto-14.webp",
            alt: "",
          },
          {
            title: "Connecting AI to your tools (MCP)",
            desc: "The standard way to give an AI assistant access to your tools.",
            more: "Setting one up and keeping it safe.",
            icon: C("share-2"),
            image: "/site/programs/course/auto-15.webp",
            alt: "",
          },
          {
            title: "Alerts, apps and internal tools",
            desc: "The rest of what you can build: alerts, portals, dashboards and apps.",
            more: "So you know what is possible, not just what your tool supports.",
            icon: C("bell-ring"),
            image: "/site/programs/course/auto-16.webp",
            alt: "",
          },
        ],
      },
    ],
  },
  "production-ready-agents": {
    slug: "production-ready-agents",
    program: "Production-Ready Agents",
    code: "PRODUCTION-READY AGENTS",
    sideTitle: "The Production-Ready Agents course",
    eyebrow: "PART OF PRODUCTION-READY AGENTS · SELF-PACED · 12 MONTHS ACCESS",
    title: "The Production-Ready Agents course",
    intro:
      "The self-paced course inside Production-Ready Agents. Build an agent that does a real job, give it memory and data, keep it working, and run it on accounts you control.",
    modules: [
      {
        name: "Build the agent",
        lessons: [
          {
            title: "Your coding agent and the command line",
            desc: "Setting up the coding agent you will drive for the whole program.",
            more: "Why every tool here is driven from the command line, not a dashboard.",
            icon: C("code"),
            image: "/site/programs/course/pra-01.webp",
            alt: "",
          },
          {
            title: "Your first Mastra agent",
            desc: "Building your first agent with Mastra.",
            more: "A real job, not a chat demo, from the first session.",
            icon: C("bot"),
            image: "/site/programs/course/pra-02.webp",
            alt: "",
          },
          {
            title: "Tools and MCP",
            desc: "Giving your agent tools so it can act, not just answer.",
            more: "Connecting it to your systems through MCP.",
            icon: C("wrench"),
            image: "/site/programs/course/pra-03.webp",
            alt: "",
          },
          {
            title: "Workflows",
            desc: "Chaining steps into a workflow the agent runs the same way every time.",
            more: "When to use a workflow and when to let the agent decide.",
            icon: C("workflow"),
            image: "/site/programs/course/pra-04.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Memory and data",
        lessons: [
          {
            title: "Memory",
            desc: "What your agent remembers between messages and between sessions.",
            more: "Message history, working memory and semantic recall.",
            icon: C("history"),
            image: "/site/programs/course/pra-05.webp",
            alt: "",
          },
          {
            title: "Your data on Supabase or Turso",
            desc: "Where your agent keeps its data, and who can reach it.",
            more: "Postgres and auth on Supabase, or storage on Turso.",
            icon: C("server"),
            image: "/site/programs/course/pra-06.webp",
            alt: "",
          },
          {
            title: "Secrets with Infisical",
            desc: "Keeping every key out of your code.",
            more: "Injecting secrets at run time with Infisical.",
            icon: C("key-round"),
            image: "/site/programs/course/pra-07.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Keep it working",
        lessons: [
          {
            title: "Guardrails",
            desc: "Processors that check what goes into your agent and what comes out.",
            more: "So it stays on track with real users.",
            icon: C("shield-check"),
            image: "/site/programs/course/pra-08.webp",
            alt: "",
          },
          {
            title: "Evals",
            desc: "Scorers that tell you whether it still works after you change something.",
            more: "Catching problems before your customer does.",
            icon: C("list-checks"),
            image: "/site/programs/course/pra-09.webp",
            alt: "",
          },
          {
            title: "Tracing and observability",
            desc: "Seeing exactly what your agent did, step by step.",
            more: "In Mastra Studio or the tool you already use.",
            icon: C("activity"),
            image: "/site/programs/course/pra-10.webp",
            alt: "",
          },
        ],
      },
      {
        name: "Run it for real",
        lessons: [
          {
            title: "Deploying it",
            desc: "Putting your agent live on a real URL.",
            more: "On the host you choose, or any server that runs Node.js.",
            icon: C("rocket"),
            image: "/site/programs/course/pra-11.webp",
            alt: "",
          },
          {
            title: "Moving off a rented platform",
            desc: "Bringing over something you already built on a rented platform.",
            more: "So nothing is left to reprice you or lock you in.",
            icon: C("repeat"),
            image: "/site/programs/course/pra-12.webp",
            alt: "",
          },
        ],
      },
    ],
  },
};
