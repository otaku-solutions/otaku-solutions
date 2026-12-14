/**
 * Tutorial Data
 * Content for /resources/tutorials
 */

import type {
  Tutorial,
  TutorialCategory,
  TutorialCategoryItem,
  SortOption,
} from "./types";

// Re-export types for convenience
export type {
  Tutorial,
  TutorialCategory,
  TutorialSection,
  TutorialContent,
  SortOption,
} from "./types";

export const tutorialCategories: TutorialCategoryItem[] = [
  { id: "all", label: "All", icon: "Grid" },
  { id: "automation-basics", label: "Automation Basics", icon: "Zap" },
  { id: "ai-agents", label: "AI Agents", icon: "Bot" },
  { id: "make", label: "Make", icon: "Workflow" },
  { id: "ai-api", label: "AI API", icon: "Code" },
  { id: "zapier", label: "Zapier", icon: "Link" },
  { id: "n8n", label: "n8n", icon: "GitBranch" },
  { id: "airtable", label: "Airtable", icon: "Table" },
  { id: "notion", label: "Notion", icon: "FileText" },
  { id: "youtube", label: "YouTube", icon: "Play" },
  { id: "linkedin", label: "LinkedIn", icon: "Linkedin" },
  { id: "google-sheets", label: "Google Sheets", icon: "Sheet" },
  { id: "perplexity", label: "Perplexity", icon: "Search" },
  { id: "chatgpt", label: "ChatGPT", icon: "MessageSquare" },
  { id: "fluent", label: "Fluent", icon: "Users" },
];

export const tutorials: Tutorial[] = [
  // Automation Basics
  {
    id: "1",
    slug: "what-is-automation",
    title: "What is Automation? A Beginner's Guide",
    description:
      "Learn the fundamentals of automation, why it matters, and how to identify opportunities to automate in your workflow.",
    category: "automation-basics",
    tags: ["beginner", "concepts", "workflow"],
    views: 12500,
    likes: 892,
    duration: "8 min read",
    content: {
      intro:
        "Automation is the practice of using technology to perform tasks with minimal human intervention. In this guide, we'll explore what automation means, its benefits, and how you can start automating your workflows today.",
      sections: [
        {
          title: "Understanding Automation",
          content:
            "At its core, automation replaces repetitive manual tasks with systems that run automatically. This can range from simple email filters to complex AI-powered workflows that handle entire business processes.",
        },
        {
          title: "Benefits of Automation",
          content:
            "Automation saves time, reduces errors, improves consistency, and allows you to focus on higher-value work. Studies show that knowledge workers spend up to 40% of their time on repetitive tasks that could be automated.",
        },
        {
          title: "Identifying Automation Opportunities",
          content:
            "Look for tasks that are repetitive, rule-based, time-consuming, and prone to human error. Common examples include data entry, email responses, report generation, and file organization.",
        },
      ],
      conclusion:
        "Start small with one simple automation, measure the time saved, and gradually expand. The key is to begin—even a 5-minute daily automation saves over 30 hours per year.",
    },
    relatedTutorials: ["triggers-and-actions", "first-zapier-zap"],
  },
  {
    id: "2",
    slug: "triggers-and-actions",
    title: "Understanding Triggers and Actions",
    description:
      "Master the core concepts of triggers and actions that power every automation workflow.",
    category: "automation-basics",
    tags: ["beginner", "concepts", "triggers", "actions"],
    views: 9800,
    likes: 654,
    duration: "6 min read",
    content: {
      intro:
        "Every automation follows a simple pattern: when something happens (trigger), do something else (action). Understanding this pattern is the key to building powerful automations.",
      sections: [
        {
          title: "What Are Triggers?",
          content:
            "A trigger is the event that starts your automation. It could be receiving an email, a form submission, a scheduled time, or changes in a database. Triggers answer the question: 'When should this automation run?'",
        },
        {
          title: "What Are Actions?",
          content:
            "Actions are what your automation does in response to a trigger. Examples include sending emails, creating records, updating spreadsheets, or posting to social media. Actions answer: 'What should happen?'",
        },
        {
          title: "Building Trigger-Action Chains",
          content:
            "Most platforms let you chain multiple actions together. For example: When a form is submitted (trigger) → Create a contact in CRM (action 1) → Send welcome email (action 2) → Notify team in Slack (action 3).",
        },
      ],
      conclusion:
        "Think of automations as 'If This, Then That' statements. The clearer you can define your triggers and actions, the more effective your automations will be.",
    },
    relatedTutorials: ["what-is-automation", "first-zapier-zap"],
  },

  // AI Agents
  {
    id: "3",
    slug: "intro-to-ai-agents",
    title: "Introduction to AI Agents",
    description:
      "Discover what AI agents are, how they work, and why they're revolutionizing automation.",
    category: "ai-agents",
    tags: ["ai", "agents", "beginner"],
    views: 15200,
    likes: 1124,
    duration: "10 min read",
    content: {
      intro:
        "AI agents represent the next evolution of automation. Unlike traditional workflows that follow rigid rules, AI agents can reason, make decisions, and adapt to complex situations.",
      sections: [
        {
          title: "What Makes AI Agents Different",
          content:
            "Traditional automation follows explicit rules: IF condition THEN action. AI agents use language models to understand context, interpret instructions, and decide the best course of action—much like a human assistant would.",
        },
        {
          title: "Components of an AI Agent",
          content:
            "An AI agent typically consists of: a language model (the brain), tools (capabilities like search, code execution, or API calls), memory (context from previous interactions), and a prompt (instructions defining behavior).",
        },
        {
          title: "Use Cases for AI Agents",
          content:
            "AI agents excel at tasks requiring judgment: customer support, research, content creation, data analysis, and complex multi-step workflows. They can handle edge cases that would break traditional rule-based automations.",
        },
      ],
      conclusion:
        "AI agents are powerful but require thoughtful design. Start by clearly defining your agent's purpose, the tools it needs, and the guardrails to keep it on track.",
    },
    relatedTutorials: ["building-first-agent", "agent-tools-explained"],
  },
  {
    id: "4",
    slug: "building-first-agent",
    title: "Build Your First AI Agent in 30 Minutes",
    description:
      "Step-by-step guide to building a functional AI agent that can search the web and answer questions.",
    category: "ai-agents",
    tags: ["ai", "agents", "tutorial", "hands-on"],
    views: 22300,
    likes: 1876,
    duration: "15 min read",
    content: {
      intro:
        "Ready to build your first AI agent? In this tutorial, we'll create a research assistant that can search the web, summarize information, and answer questions—all in about 30 minutes.",
      sections: [
        {
          title: "Setting Up Your Environment",
          content:
            "We'll use Python with the OpenAI API and a search tool. First, install the required packages and set up your API keys. You'll need an OpenAI API key and optionally a Tavily or SerpAPI key for web search.",
          code: {
            language: "bash",
            code: "pip install openai tavily-python\nexport OPENAI_API_KEY='your-key-here'\nexport TAVILY_API_KEY='your-key-here'",
          },
        },
        {
          title: "Defining the Agent's Tools",
          content:
            "Tools give your agent capabilities. We'll define a web search tool that the agent can call when it needs to find information online.",
          code: {
            language: "python",
            code: `from tavily import TavilyClient

def search_web(query: str) -> str:
    """Search the web for information."""
    client = TavilyClient()
    results = client.search(query, max_results=5)
    return "\\n".join([r["content"] for r in results["results"]])`,
          },
        },
        {
          title: "Building the Agent Loop",
          content:
            "The agent loop is where the magic happens. The agent receives a query, decides if it needs to use tools, executes them, and formulates a response.",
          code: {
            language: "python",
            code: `from openai import OpenAI

client = OpenAI()

def run_agent(query: str) -> str:
    messages = [
        {"role": "system", "content": "You are a helpful research assistant."},
        {"role": "user", "content": query}
    ]

    response = client.chat.completions.create(
        model="gpt-4",
        messages=messages,
        tools=[{"type": "function", "function": {...}}]
    )

    # Handle tool calls and return final response
    return response.choices[0].message.content`,
          },
        },
      ],
      conclusion:
        "Congratulations! You've built your first AI agent. From here, you can add more tools, improve the prompts, and expand its capabilities.",
    },
    relatedTutorials: ["intro-to-ai-agents", "agent-tools-explained"],
  },
  {
    id: "5",
    slug: "agent-tools-explained",
    title: "AI Agent Tools: A Complete Guide",
    description:
      "Learn how to give your AI agents superpowers with tools—from web search to code execution.",
    category: "ai-agents",
    tags: ["ai", "agents", "tools", "advanced"],
    views: 11800,
    likes: 945,
    duration: "12 min read",
    content: {
      intro:
        "Tools are what transform a language model from a chatbot into a capable AI agent. This guide covers everything you need to know about designing, implementing, and orchestrating agent tools.",
      sections: [
        {
          title: "Types of Tools",
          content:
            "Common tool categories include: Information retrieval (web search, database queries), Actions (send email, create calendar event), Computation (run code, calculate), and Integration (API calls to external services).",
        },
        {
          title: "Designing Effective Tools",
          content:
            "Good tools have clear names, detailed descriptions, well-defined parameters, and predictable outputs. The language model uses the description to decide when to call a tool, so clarity is crucial.",
        },
        {
          title: "Tool Orchestration Patterns",
          content:
            "Advanced agents use multiple tools together. Common patterns include: sequential (tool A then B), parallel (A and B simultaneously), conditional (if X then tool A, else tool B), and recursive (tool A calls tool B which calls A).",
        },
      ],
      conclusion:
        "Start with a small set of well-designed tools and expand based on actual agent usage patterns. Monitor which tools are used most and refine their implementations.",
    },
    relatedTutorials: ["building-first-agent", "intro-to-ai-agents"],
  },

  // Make.com
  {
    id: "6",
    slug: "make-getting-started",
    title: "Getting Started with Make.com",
    description:
      "Your first steps in Make.com—create your account, understand the interface, and build your first scenario.",
    category: "make",
    tags: ["make", "beginner", "tutorial"],
    views: 18500,
    likes: 1432,
    duration: "10 min read",
    content: {
      intro:
        "Make.com (formerly Integromat) is one of the most powerful automation platforms available. It offers visual workflow building, deep app integrations, and advanced features that scale from simple to enterprise-grade automations.",
      sections: [
        {
          title: "Creating Your Account",
          content:
            "Sign up at make.com with email or Google. The free tier includes 1,000 operations per month—plenty to learn and build useful automations. No credit card required to start.",
        },
        {
          title: "Understanding the Interface",
          content:
            "Make uses a visual canvas where you drag and drop modules (apps and actions) and connect them with lines showing data flow. The left sidebar contains your apps and scenarios, while the main area is your workflow canvas.",
        },
        {
          title: "Building Your First Scenario",
          content:
            "Let's create a simple automation: when you receive a Gmail with an attachment, save it to Google Drive. Click 'Create a new scenario', add Gmail as trigger, connect Google Drive as action, map the attachment data, and activate.",
        },
      ],
      conclusion:
        "You've created your first Make scenario! Next, explore the 1,500+ app integrations and advanced features like routers, filters, and error handling.",
    },
    relatedTutorials: ["make-advanced-routing", "make-http-module"],
  },
  {
    id: "7",
    slug: "make-advanced-routing",
    title: "Advanced Routing in Make.com",
    description:
      "Master routers, filters, and conditional logic to build sophisticated multi-path automations.",
    category: "make",
    tags: ["make", "advanced", "routing", "filters"],
    views: 8900,
    likes: 712,
    duration: "12 min read",
    content: {
      intro:
        "Routing lets you send data down different paths based on conditions. This is essential for handling different scenarios in a single workflow—like routing support tickets by priority or processing orders by type.",
      sections: [
        {
          title: "Understanding Routers",
          content:
            "A router creates multiple branches from a single module. Each branch can have its own filter condition, and data flows through all branches where conditions are met (or a fallback if none match).",
        },
        {
          title: "Setting Up Filters",
          content:
            "Filters determine which data passes through each route. You can combine multiple conditions with AND/OR logic, use text operators (contains, matches), numeric comparisons, and date functions.",
        },
        {
          title: "Practical Examples",
          content:
            "Example: Route incoming emails by sender domain—internal emails to Slack, support requests to helpdesk, sales inquiries to CRM. Each path processes the email differently based on its source.",
        },
      ],
      conclusion:
        "Routers are the key to building smart automations that handle real-world complexity. Combine them with error handlers and you'll have bulletproof workflows.",
    },
    relatedTutorials: ["make-getting-started", "make-http-module"],
  },
  {
    id: "8",
    slug: "make-http-module",
    title: "Make.com HTTP Module: Connect Any API",
    description:
      "Learn to use Make's HTTP module to connect with any REST API, even without a native integration.",
    category: "make",
    tags: ["make", "api", "http", "advanced"],
    views: 14200,
    likes: 1089,
    duration: "14 min read",
    content: {
      intro:
        "The HTTP module is Make's secret weapon. When there's no native app integration, you can use HTTP requests to connect with virtually any service that has an API.",
      sections: [
        {
          title: "HTTP Module Basics",
          content:
            "The HTTP module lets you make GET, POST, PUT, PATCH, and DELETE requests. You'll configure the URL, headers (including authentication), query parameters, and request body.",
        },
        {
          title: "Authentication Methods",
          content:
            "Most APIs require authentication. Common methods include API keys (in headers or URL), Bearer tokens, Basic auth, and OAuth 2.0. Make supports all of these in the HTTP module.",
          code: {
            language: "json",
            code: `{
  "headers": {
    "Authorization": "Bearer your-api-token",
    "Content-Type": "application/json"
  }
}`,
          },
        },
        {
          title: "Parsing API Responses",
          content:
            "APIs return data in JSON or XML. Make automatically parses JSON responses, letting you map specific fields to subsequent modules. Use the JSON parse module for nested data structures.",
        },
      ],
      conclusion:
        "With the HTTP module, there's virtually no API you can't connect to Make. Start with well-documented APIs, test in tools like Postman first, then replicate in Make.",
    },
    relatedTutorials: ["make-getting-started", "make-advanced-routing"],
  },

  // AI API
  {
    id: "9",
    slug: "openai-api-basics",
    title: "OpenAI API: Getting Started Guide",
    description:
      "Everything you need to know to start using the OpenAI API—from API keys to your first request.",
    category: "ai-api",
    tags: ["openai", "api", "beginner"],
    views: 28500,
    likes: 2341,
    duration: "10 min read",
    content: {
      intro:
        "The OpenAI API gives you access to powerful language models like GPT-4. This guide covers everything from getting your API key to making your first request and understanding the response.",
      sections: [
        {
          title: "Getting Your API Key",
          content:
            "Sign up at platform.openai.com, navigate to API Keys, and create a new secret key. Store it securely—you won't be able to see it again. Set up billing to enable API access beyond the free trial.",
        },
        {
          title: "Making Your First Request",
          content:
            "The Chat Completions endpoint is the most commonly used. Send a POST request with your messages array and receive the model's response.",
          code: {
            language: "python",
            code: `from openai import OpenAI

client = OpenAI()

response = client.chat.completions.create(
    model="gpt-4",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "What is automation?"}
    ]
)

print(response.choices[0].message.content)`,
          },
        },
        {
          title: "Understanding the Response",
          content:
            "The response includes the generated text, token usage (for billing), and metadata. Pay attention to finish_reason—it tells you if the response was complete or cut off by token limits.",
        },
      ],
      conclusion:
        "You're now ready to integrate AI into your applications. Explore parameters like temperature (creativity) and max_tokens (response length) to fine-tune outputs.",
    },
    relatedTutorials: ["anthropic-api-guide", "ai-api-best-practices"],
  },
  {
    id: "10",
    slug: "anthropic-api-guide",
    title: "Anthropic Claude API: Complete Guide",
    description:
      "Learn to use Anthropic's Claude API—setup, making requests, and leveraging Claude's unique capabilities.",
    category: "ai-api",
    tags: ["anthropic", "claude", "api"],
    views: 19200,
    likes: 1567,
    duration: "12 min read",
    content: {
      intro:
        "Anthropic's Claude models offer excellent reasoning capabilities and a large context window. This guide covers everything you need to start building with the Claude API.",
      sections: [
        {
          title: "Setting Up",
          content:
            "Create an account at console.anthropic.com, set up billing, and generate an API key. Claude's API follows a similar pattern to OpenAI but with some unique parameters.",
        },
        {
          title: "Making API Requests",
          content:
            "Claude uses the Messages API. The structure is similar to OpenAI but with different parameter names and additional features like system prompts as a separate field.",
          code: {
            language: "python",
            code: `from anthropic import Anthropic

client = Anthropic()

message = client.messages.create(
    model="claude-sonnet-4-20250514",
    max_tokens=1024,
    system="You are a helpful assistant.",
    messages=[
        {"role": "user", "content": "Explain AI automation."}
    ]
)

print(message.content[0].text)`,
          },
        },
        {
          title: "Claude's Unique Features",
          content:
            "Claude excels at following complex instructions, handling long documents (200K tokens), and maintaining consistent persona. It also supports vision (image analysis) and tool use for building agents.",
        },
      ],
      conclusion:
        "Claude is excellent for tasks requiring nuanced understanding and long-form content. Experiment with different models (Haiku for speed, Opus for complexity) to find the right fit.",
    },
    relatedTutorials: ["openai-api-basics", "ai-api-best-practices"],
  },
  {
    id: "11",
    slug: "ai-api-best-practices",
    title: "AI API Best Practices: Error Handling & Optimization",
    description:
      "Production-ready patterns for working with AI APIs—handling errors, managing costs, and optimizing performance.",
    category: "ai-api",
    tags: ["api", "best-practices", "production"],
    views: 11400,
    likes: 923,
    duration: "14 min read",
    content: {
      intro:
        "Taking AI from prototype to production requires attention to reliability, cost management, and performance. This guide covers the patterns that will save you headaches at scale.",
      sections: [
        {
          title: "Error Handling & Retries",
          content:
            "AI APIs can fail due to rate limits, overload, or network issues. Implement exponential backoff with jitter for retries. Always handle specific error codes (429 for rate limits, 500 for server errors).",
          code: {
            language: "python",
            code: `import time
from tenacity import retry, wait_exponential, stop_after_attempt

@retry(wait=wait_exponential(min=1, max=60), stop=stop_after_attempt(5))
def call_api_with_retry(prompt):
    return client.chat.completions.create(...)`,
          },
        },
        {
          title: "Cost Management",
          content:
            "Monitor token usage closely. Use smaller models (GPT-3.5, Claude Haiku) for simple tasks. Cache common responses. Set max_tokens limits. Consider batching requests for bulk operations.",
        },
        {
          title: "Performance Optimization",
          content:
            "Use streaming for better perceived latency. Implement request queuing for high-volume applications. Consider running inference in parallel when tasks are independent.",
        },
      ],
      conclusion:
        "Production AI applications need the same engineering rigor as any critical system. Invest in monitoring, alerting, and graceful degradation.",
    },
    relatedTutorials: ["openai-api-basics", "anthropic-api-guide"],
  },

  // Zapier
  {
    id: "12",
    slug: "first-zapier-zap",
    title: "Create Your First Zapier Zap",
    description:
      "Build your first automation in Zapier—from choosing a trigger to testing your completed Zap.",
    category: "zapier",
    tags: ["zapier", "beginner", "tutorial"],
    views: 21300,
    likes: 1678,
    duration: "8 min read",
    content: {
      intro:
        "Zapier is the most popular automation platform, connecting over 6,000 apps. In this tutorial, you'll create your first Zap—an automation that connects two apps without any coding.",
      sections: [
        {
          title: "Choosing Your Trigger",
          content:
            "Start by deciding what event should trigger your automation. Click 'Create Zap', search for your trigger app (e.g., Gmail), and select an event like 'New Email'. Connect your account and configure the trigger.",
        },
        {
          title: "Adding Your Action",
          content:
            "Next, define what happens when the trigger fires. Add an action step, choose your destination app (e.g., Slack), select an action like 'Send Channel Message'. Map fields from your trigger to the action.",
        },
        {
          title: "Testing and Publishing",
          content:
            "Zapier lets you test each step. Test your trigger to pull in sample data, then test your action to verify it works. Once confirmed, turn on your Zap—it's now running automatically.",
        },
      ],
      conclusion:
        "You've built your first Zap! Start simple and add complexity over time. Explore multi-step Zaps, filters, and paths for more sophisticated automations.",
    },
    relatedTutorials: ["zapier-filters-paths", "what-is-automation"],
  },
  {
    id: "13",
    slug: "zapier-filters-paths",
    title: "Zapier Filters and Paths: Conditional Logic",
    description:
      "Control when your Zaps run with filters and create branching workflows with paths.",
    category: "zapier",
    tags: ["zapier", "filters", "paths", "intermediate"],
    views: 12100,
    likes: 934,
    duration: "10 min read",
    content: {
      intro:
        "Not every trigger should result in an action. Filters let you add conditions to your Zaps, while Paths create multiple branches that handle different scenarios in a single workflow.",
      sections: [
        {
          title: "Using Filters",
          content:
            "Add a Filter step between your trigger and action. Set conditions like 'Only continue if email subject contains URGENT'. The Zap only runs subsequent steps when conditions are met.",
        },
        {
          title: "Creating Paths",
          content:
            "Paths split your Zap into multiple branches. Each path has its own conditions and actions. For example: if lead score > 80, add to priority list; if score > 50, send nurture email; else, add to general newsletter.",
        },
        {
          title: "Combining Filters and Paths",
          content:
            "Use filters for simple yes/no decisions. Use paths when you need multiple different outcomes. You can even nest filters within path branches for complex logic.",
        },
      ],
      conclusion:
        "Conditional logic transforms simple automations into intelligent workflows. Start with filters for basic conditions, graduate to paths for complex branching.",
    },
    relatedTutorials: ["first-zapier-zap", "zapier-advanced-techniques"],
  },

  // n8n
  {
    id: "14",
    slug: "n8n-self-hosted-setup",
    title: "Self-Host n8n: Complete Setup Guide",
    description:
      "Deploy n8n on your own server for unlimited automations with full data control.",
    category: "n8n",
    tags: ["n8n", "self-hosted", "docker", "setup"],
    views: 16800,
    likes: 1345,
    duration: "15 min read",
    content: {
      intro:
        "n8n is an open-source automation platform you can self-host for free. This gives you unlimited workflows, complete data privacy, and no per-execution costs. Let's set it up.",
      sections: [
        {
          title: "Prerequisites",
          content:
            "You'll need a server (VPS, cloud instance, or local machine) with Docker installed. A domain name is recommended for HTTPS. Minimum specs: 1 vCPU, 1GB RAM, 10GB storage.",
        },
        {
          title: "Docker Deployment",
          content:
            "The simplest deployment uses Docker Compose. Create a docker-compose.yml file with n8n and a database (SQLite for small deployments, PostgreSQL for production).",
          code: {
            language: "yaml",
            code: `version: "3"
services:
  n8n:
    image: n8nio/n8n
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=secure-password
    volumes:
      - n8n_data:/home/node/.n8n
volumes:
  n8n_data:`,
          },
        },
        {
          title: "Securing Your Instance",
          content:
            "Set up HTTPS using a reverse proxy like Nginx or Traefik. Enable basic auth or configure OAuth. Regularly backup your data volume and keep n8n updated.",
        },
      ],
      conclusion:
        "You now have your own private automation server. Self-hosting requires maintenance but gives you complete control over your data and unlimited executions.",
    },
    relatedTutorials: ["n8n-ai-nodes", "n8n-advanced-workflows"],
  },
  {
    id: "15",
    slug: "n8n-ai-nodes",
    title: "n8n AI Nodes: Building AI-Powered Workflows",
    description:
      "Use n8n's AI nodes to add language models, embeddings, and vector databases to your automations.",
    category: "n8n",
    tags: ["n8n", "ai", "langchain", "advanced"],
    views: 13500,
    likes: 1123,
    duration: "14 min read",
    content: {
      intro:
        "n8n has built-in support for AI through Langchain nodes. You can add ChatGPT, Claude, embeddings, vector stores, and even build complete AI agents—all with a visual interface.",
      sections: [
        {
          title: "AI Model Nodes",
          content:
            "n8n supports OpenAI, Anthropic, Google, and local models like Ollama. Add a model node, configure your API key, and connect it to other nodes that need AI capabilities.",
        },
        {
          title: "Building a RAG Pipeline",
          content:
            "Retrieval-Augmented Generation combines your data with AI. Use the Document Loader to ingest files, Embeddings node to vectorize content, Vector Store to save them, and Retriever to fetch relevant context.",
        },
        {
          title: "AI Agents in n8n",
          content:
            "The AI Agent node lets you create autonomous agents with tools. Connect tools like HTTP Request, Code, or any n8n node. The agent decides which tools to use based on the task.",
        },
      ],
      conclusion:
        "n8n makes AI accessible through visual workflows. Combine AI nodes with n8n's 400+ integrations for powerful automations that were previously impossible without code.",
    },
    relatedTutorials: ["n8n-self-hosted-setup", "intro-to-ai-agents"],
  },

  // Airtable
  {
    id: "16",
    slug: "airtable-automations-guide",
    title: "Airtable Automations: Complete Guide",
    description:
      "Master Airtable's built-in automations to trigger actions, send notifications, and connect with other apps.",
    category: "airtable",
    tags: ["airtable", "automations", "no-code"],
    views: 14200,
    likes: 1087,
    duration: "12 min read",
    content: {
      intro:
        "Airtable's built-in automations let you automate tasks directly within your bases—no external tools required. From sending emails to updating records, you can build powerful workflows.",
      sections: [
        {
          title: "Automation Triggers",
          content:
            "Airtable automations start with triggers: when a record is created, matches conditions, enters a view, or at scheduled times. Form submissions and button clicks can also trigger automations.",
        },
        {
          title: "Available Actions",
          content:
            "Actions include: send email, send Slack message, create/update records, run scripts, call webhooks, and connect to external apps. Chain multiple actions for complex workflows.",
        },
        {
          title: "Scripting for Power Users",
          content:
            "The Run Script action lets you write JavaScript for custom logic. Access record data, make calculations, call external APIs, and create sophisticated automations.",
          code: {
            language: "javascript",
            code: `// Get the triggering record
let record = input.config();

// Calculate something
let total = record.quantity * record.price;

// Output for next action
output.set('total', total);`,
          },
        },
      ],
      conclusion:
        "Airtable automations handle many use cases natively. For more complex integrations, combine with Make or Zapier using the webhook actions.",
    },
    relatedTutorials: ["airtable-api-integration", "make-getting-started"],
  },
  {
    id: "17",
    slug: "airtable-api-integration",
    title: "Airtable API: Read and Write Data Programmatically",
    description:
      "Connect your applications to Airtable using the API—query records, create entries, and sync data.",
    category: "airtable",
    tags: ["airtable", "api", "integration"],
    views: 10800,
    likes: 856,
    duration: "10 min read",
    content: {
      intro:
        "The Airtable API lets you interact with your bases programmatically. Read records, create entries, update data, and build custom integrations with your existing tools.",
      sections: [
        {
          title: "Getting Your API Credentials",
          content:
            "Go to airtable.com/create/tokens to create a personal access token. Select the scopes you need (data.records:read, data.records:write) and the bases you want to access.",
        },
        {
          title: "Reading Records",
          content:
            "Fetch records from a table using GET requests. Filter, sort, and paginate results. The API returns JSON with record IDs and field values.",
          code: {
            language: "python",
            code: `import requests

headers = {"Authorization": "Bearer YOUR_TOKEN"}
url = "https://api.airtable.com/v0/BASE_ID/TABLE_NAME"

response = requests.get(url, headers=headers)
records = response.json()["records"]`,
          },
        },
        {
          title: "Creating and Updating Records",
          content:
            "Use POST to create records and PATCH to update them. You can batch operations for up to 10 records per request. Handle rate limits (5 requests per second).",
        },
      ],
      conclusion:
        "The Airtable API is straightforward and well-documented. Use it to build custom dashboards, sync with other systems, or create applications powered by Airtable data.",
    },
    relatedTutorials: ["airtable-automations-guide", "ai-api-best-practices"],
  },

  // Notion
  {
    id: "18",
    slug: "notion-api-getting-started",
    title: "Notion API: Connect Your Workspace",
    description:
      "Learn to use the Notion API to read, create, and update pages and databases programmatically.",
    category: "notion",
    tags: ["notion", "api", "integration"],
    views: 17600,
    likes: 1423,
    duration: "12 min read",
    content: {
      intro:
        "The Notion API opens up endless possibilities for automation. Sync your Notion workspace with other tools, build custom integrations, and automate content creation.",
      sections: [
        {
          title: "Creating an Integration",
          content:
            "Go to notion.so/my-integrations to create a new integration. Give it a name, select capabilities (read, update, insert), and save your secret token. Then share specific pages/databases with your integration.",
        },
        {
          title: "Working with Databases",
          content:
            "Query database entries, filter by properties, and create new items. Notion databases are perfect for CRM, content calendars, and project management.",
          code: {
            language: "python",
            code: `from notion_client import Client

notion = Client(auth="your-integration-token")

# Query a database
results = notion.databases.query(
    database_id="your-database-id",
    filter={"property": "Status", "status": {"equals": "In Progress"}}
)`,
          },
        },
        {
          title: "Creating Rich Content",
          content:
            "Pages in Notion use blocks—paragraphs, headings, lists, code, etc. Build complex documents programmatically by appending blocks with the API.",
        },
      ],
      conclusion:
        "The Notion API enables powerful integrations. Popular use cases include auto-generating meeting notes, syncing with CRMs, and building content pipelines.",
    },
    relatedTutorials: ["notion-automations-make", "airtable-api-integration"],
  },
  {
    id: "19",
    slug: "notion-automations-make",
    title: "Notion + Make.com: Powerful Automations",
    description:
      "Connect Notion to hundreds of apps using Make.com—sync data, automate workflows, and extend your workspace.",
    category: "notion",
    tags: ["notion", "make", "automation"],
    views: 9400,
    likes: 756,
    duration: "10 min read",
    content: {
      intro:
        "Notion lacks built-in automations, but Make.com fills the gap perfectly. Connect Notion to your email, calendar, CRM, and hundreds of other apps.",
      sections: [
        {
          title: "Connecting Notion to Make",
          content:
            "Add the Notion module in Make. You'll need to authorize with your Notion workspace and select which pages/databases the integration can access.",
        },
        {
          title: "Common Automation Patterns",
          content:
            "Popular Notion automations: Create page from form submission, sync calendar events to database, generate weekly reports, archive completed tasks, cross-post content to social media.",
        },
        {
          title: "Building a Content Pipeline",
          content:
            "Example workflow: When a Notion database item moves to 'Published', extract content, format for platform, post to social media, and update Notion with the live link.",
        },
      ],
      conclusion:
        "Make.com transforms Notion from a static workspace into an automated productivity hub. Start with one simple automation and expand from there.",
    },
    relatedTutorials: ["notion-api-getting-started", "make-getting-started"],
  },

  // Google Sheets
  {
    id: "20",
    slug: "google-sheets-automation",
    title: "Google Sheets Automation with Apps Script",
    description:
      "Automate spreadsheet tasks with Google Apps Script—from simple triggers to complex workflows.",
    category: "google-sheets",
    tags: ["google-sheets", "apps-script", "automation"],
    views: 15300,
    likes: 1234,
    duration: "14 min read",
    content: {
      intro:
        "Google Apps Script lets you automate Google Sheets beyond what formulas can do. Send emails from spreadsheet data, sync with external APIs, and create custom menu items.",
      sections: [
        {
          title: "Getting Started with Apps Script",
          content:
            "Open your spreadsheet, go to Extensions > Apps Script. This opens the script editor. Scripts run on Google's servers and can access all Google Workspace services.",
        },
        {
          title: "Triggers and Automation",
          content:
            "Set up triggers to run scripts automatically: on edit, on form submit, time-driven (hourly, daily), or on spreadsheet open. Time-driven triggers are perfect for scheduled reports.",
          code: {
            language: "javascript",
            code: `function onEdit(e) {
  // Runs when any cell is edited
  const sheet = e.source.getActiveSheet();
  const range = e.range;

  if (sheet.getName() === 'Orders' && range.getColumn() === 5) {
    // Status column changed, send notification
    sendNotification(e.value);
  }
}`,
          },
        },
        {
          title: "Connecting External Services",
          content:
            "Use UrlFetchApp to call external APIs. Send data to webhooks, fetch information from services, and integrate Sheets with virtually any web application.",
        },
      ],
      conclusion:
        "Apps Script extends Sheets far beyond its native capabilities. For non-coders, consider Make or Zapier for similar results without writing code.",
    },
    relatedTutorials: ["google-sheets-zapier", "airtable-api-integration"],
  },
  {
    id: "21",
    slug: "google-sheets-zapier",
    title: "Google Sheets + Zapier: No-Code Automation",
    description:
      "Connect Google Sheets to thousands of apps with Zapier—no coding required.",
    category: "google-sheets",
    tags: ["google-sheets", "zapier", "no-code"],
    views: 12700,
    likes: 1023,
    duration: "8 min read",
    content: {
      intro:
        "Don't want to code? Zapier connects Google Sheets to 6,000+ apps without writing a single line. Trigger workflows from spreadsheet changes and automatically add data from other apps.",
      sections: [
        {
          title: "Sheets as a Trigger",
          content:
            "Use 'New Spreadsheet Row' or 'New or Updated Row' as triggers. When someone adds data to your sheet, Zapier automatically sends it to your CRM, email tool, or any connected app.",
        },
        {
          title: "Sheets as a Destination",
          content:
            "Use 'Create Spreadsheet Row' or 'Update Row' as actions. Log form submissions, track metrics, create simple databases—all automatically populated by your other tools.",
        },
        {
          title: "Two-Way Sync Patterns",
          content:
            "Combine triggers and actions for two-way sync. Example: New CRM contact → Add to Sheets for reporting. Updated Sheet row → Update CRM contact. Be careful to avoid infinite loops!",
        },
      ],
      conclusion:
        "Google Sheets + Zapier is perfect for lightweight databases and integration hubs. For complex logic, add filters and paths or graduate to Make.com.",
    },
    relatedTutorials: ["google-sheets-automation", "first-zapier-zap"],
  },

  // LinkedIn
  {
    id: "22",
    slug: "linkedin-automation-guide",
    title: "LinkedIn Automation: Strategies That Work",
    description:
      "Automate your LinkedIn presence ethically—from content scheduling to lead tracking.",
    category: "linkedin",
    tags: ["linkedin", "social-media", "automation"],
    views: 19800,
    likes: 1567,
    duration: "12 min read",
    content: {
      intro:
        "LinkedIn automation can save hours weekly while growing your network—but it must be done carefully. This guide covers effective strategies that won't get your account restricted.",
      sections: [
        {
          title: "What You Can Automate",
          content:
            "Safe to automate: content scheduling, post analytics tracking, CRM integration, lead list building from comments/reactions. Risky: connection requests, direct messages, profile visits.",
        },
        {
          title: "Content Scheduling Workflows",
          content:
            "Use tools like Buffer, Hootsuite, or Make.com to schedule posts. Create content in batches, set optimal posting times (typically Tuesday-Thursday mornings), and track engagement.",
        },
        {
          title: "Lead Tracking with Automation",
          content:
            "When someone engages with your content, capture their profile data and add to your CRM. Tools like Phantombuster can extract profile data (within LinkedIn's rate limits).",
        },
      ],
      conclusion:
        "Focus on automating the administrative tasks around LinkedIn while keeping engagement genuine. Automated connection requests and messages often backfire.",
    },
    relatedTutorials: ["social-media-automation", "make-getting-started"],
  },

  // YouTube
  {
    id: "23",
    slug: "youtube-api-automation",
    title: "YouTube API: Automate Your Channel Management",
    description:
      "Use the YouTube Data API to manage videos, track analytics, and automate channel operations.",
    category: "youtube",
    tags: ["youtube", "api", "automation"],
    views: 11200,
    likes: 892,
    duration: "14 min read",
    content: {
      intro:
        "The YouTube Data API lets you programmatically manage your channel, upload videos, read analytics, and respond to comments. Perfect for creators who want to automate repetitive tasks.",
      sections: [
        {
          title: "Setting Up API Access",
          content:
            "Create a project in Google Cloud Console, enable the YouTube Data API v3, and create OAuth 2.0 credentials. You'll need to verify your app for sensitive scopes.",
        },
        {
          title: "Automating Video Management",
          content:
            "Common automations: scheduled uploads with metadata, bulk update video titles/descriptions, manage playlists programmatically, and auto-respond to common comment questions.",
          code: {
            language: "python",
            code: `from googleapiclient.discovery import build

youtube = build('youtube', 'v3', credentials=credentials)

# Update video metadata
youtube.videos().update(
    part='snippet',
    body={
        'id': 'VIDEO_ID',
        'snippet': {
            'title': 'Updated Title',
            'description': 'New description...'
        }
    }
).execute()`,
          },
        },
        {
          title: "Analytics and Reporting",
          content:
            "Pull view counts, watch time, and engagement metrics via the YouTube Analytics API. Build custom dashboards or sync data to spreadsheets for analysis.",
        },
      ],
      conclusion:
        "The YouTube API is powerful for channel management at scale. Combine with Make or n8n for workflows that don't require coding.",
    },
    relatedTutorials: ["social-media-automation", "google-sheets-automation"],
  },

  // Perplexity
  {
    id: "24",
    slug: "perplexity-api-guide",
    title: "Perplexity API: AI Search for Your Applications",
    description:
      "Integrate Perplexity's AI search into your workflows for real-time, cited answers.",
    category: "perplexity",
    tags: ["perplexity", "ai", "search", "api"],
    views: 8900,
    likes: 723,
    duration: "10 min read",
    content: {
      intro:
        "Perplexity combines web search with AI to provide accurate, cited answers. The API lets you build applications with research capabilities—perfect for AI agents that need current information.",
      sections: [
        {
          title: "Getting Started",
          content:
            "Sign up at perplexity.ai, navigate to API settings, and generate an API key. Perplexity uses a pay-per-token model similar to OpenAI. The API is OpenAI-compatible.",
        },
        {
          title: "Making Search Requests",
          content:
            "Use the chat completions endpoint with online models for search capabilities. The response includes citations so you can verify sources.",
          code: {
            language: "python",
            code: `from openai import OpenAI

client = OpenAI(
    api_key="your-perplexity-key",
    base_url="https://api.perplexity.ai"
)

response = client.chat.completions.create(
    model="llama-3.1-sonar-large-128k-online",
    messages=[{"role": "user", "content": "What are the latest AI developments?"}]
)`,
          },
        },
        {
          title: "Use Cases",
          content:
            "Perplexity excels at: research assistants, fact-checking workflows, competitive intelligence gathering, news monitoring, and any application needing current information with sources.",
        },
      ],
      conclusion:
        "Perplexity is ideal when you need AI with access to current information and verifiable sources. Consider it as a search tool for your AI agents.",
    },
    relatedTutorials: ["building-first-agent", "openai-api-basics"],
  },

  // ChatGPT
  {
    id: "25",
    slug: "chatgpt-custom-instructions",
    title: "ChatGPT Custom Instructions: Get Better Results",
    description:
      "Master custom instructions to make ChatGPT work exactly how you need it to.",
    category: "chatgpt",
    tags: ["chatgpt", "prompting", "tips"],
    views: 24500,
    likes: 2012,
    duration: "8 min read",
    content: {
      intro:
        "Custom Instructions let you set persistent context for ChatGPT—your preferences, background, and desired response style apply to every conversation without repeating yourself.",
      sections: [
        {
          title: "Understanding Custom Instructions",
          content:
            "Custom Instructions have two parts: 'What would you like ChatGPT to know about you?' (context) and 'How would you like ChatGPT to respond?' (behavior). Both persist across all chats.",
        },
        {
          title: "Effective Context Setting",
          content:
            "In the first field, include: your profession/role, technical level, industry context, common tasks you need help with, and any constraints (word limits, formats, etc.).",
        },
        {
          title: "Behavior Instructions",
          content:
            "In the second field, specify: response format (concise vs detailed), tone (professional vs casual), whether to ask clarifying questions, preferred frameworks or methods, and what to avoid.",
        },
      ],
      conclusion:
        "Well-crafted custom instructions dramatically improve ChatGPT's usefulness. Treat them as onboarding a new assistant—the more context, the better the results.",
    },
    relatedTutorials: ["chatgpt-prompting-techniques", "openai-api-basics"],
  },
  {
    id: "26",
    slug: "chatgpt-prompting-techniques",
    title: "Advanced ChatGPT Prompting Techniques",
    description:
      "Level up your prompts with techniques like chain-of-thought, few-shot learning, and role prompting.",
    category: "chatgpt",
    tags: ["chatgpt", "prompting", "advanced"],
    views: 31200,
    likes: 2567,
    duration: "15 min read",
    content: {
      intro:
        "The difference between a mediocre and excellent ChatGPT response often comes down to how you ask. These advanced techniques will help you get consistently better results.",
      sections: [
        {
          title: "Chain-of-Thought Prompting",
          content:
            "Ask ChatGPT to 'think step by step' or 'explain your reasoning'. This improves accuracy on complex tasks by making the model show its work rather than jumping to conclusions.",
        },
        {
          title: "Few-Shot Learning",
          content:
            "Provide examples of the input-output format you want. Show 2-3 examples before your actual request. This is especially powerful for formatting, classification, and consistent style.",
        },
        {
          title: "Role and Persona Prompting",
          content:
            "Assign a specific role: 'You are a senior software architect reviewing code' or 'You are a marketing strategist for B2B SaaS'. This primes relevant knowledge and appropriate response style.",
        },
        {
          title: "Structured Output Prompts",
          content:
            "Request specific formats: 'Respond in JSON with fields: title, summary, action_items' or 'Use markdown with H2 headers for each section'. Be explicit about structure.",
        },
      ],
      conclusion:
        "Combine these techniques for best results. A well-structured prompt with role-setting, examples, and step-by-step instructions consistently outperforms simple queries.",
    },
    relatedTutorials: ["chatgpt-custom-instructions", "intro-to-ai-agents"],
  },

  // Additional tutorials
  {
    id: "27",
    slug: "email-dns-setup-resend",
    title: "Email DNS Setup: DKIM, SPF, and DMARC Explained",
    description:
      "Configure your domain for reliable email delivery with proper DNS records.",
    category: "automation-basics",
    tags: ["email", "dns", "deliverability"],
    views: 7800,
    likes: 612,
    duration: "12 min read",
    content: {
      intro:
        "Email deliverability depends on properly configured DNS records. DKIM, SPF, and DMARC authenticate your emails, telling recipients' servers that messages from your domain are legitimate.",
      sections: [
        {
          title: "Understanding Email Authentication",
          content:
            "Without authentication, your emails may land in spam or be rejected entirely. SPF tells servers which IPs can send for your domain. DKIM adds a cryptographic signature. DMARC defines what to do with failures.",
        },
        {
          title: "Setting Up SPF Records",
          content:
            "Add a TXT record to your domain's DNS. It lists authorized senders. Example: v=spf1 include:_spf.google.com include:amazonses.com ~all",
        },
        {
          title: "Configuring DKIM",
          content:
            "Your email provider gives you a DKIM record to add (usually a TXT or CNAME). This contains a public key that recipients use to verify your email signatures.",
        },
        {
          title: "Implementing DMARC",
          content:
            "DMARC tells receivers how to handle emails that fail SPF or DKIM. Start with monitoring mode (p=none), then move to quarantine, and finally reject.",
        },
      ],
      conclusion:
        "Proper email authentication is essential for deliverability. Set it up once, verify with tools like MXToolbox, and your emails will reach their destination.",
    },
    relatedTutorials: ["what-is-automation", "make-http-module"],
  },
  {
    id: "28",
    slug: "webhook-fundamentals",
    title: "Webhooks Explained: Real-Time Data Delivery",
    description:
      "Understand webhooks—what they are, how they work, and how to use them in your automations.",
    category: "automation-basics",
    tags: ["webhooks", "api", "integration"],
    views: 13400,
    likes: 1078,
    duration: "10 min read",
    content: {
      intro:
        "Webhooks are automated messages sent between apps when something happens. Instead of constantly checking for updates (polling), webhooks push data to you in real-time.",
      sections: [
        {
          title: "How Webhooks Work",
          content:
            "You provide a URL (endpoint) to the service you want to receive updates from. When an event occurs (new order, form submission, etc.), the service sends an HTTP POST request to your URL with event data.",
        },
        {
          title: "Setting Up a Webhook Endpoint",
          content:
            "Your endpoint must: accept POST requests, respond with 200 OK quickly, and process the payload appropriately. Automation platforms like Make and Zapier provide webhook URLs automatically.",
        },
        {
          title: "Security Considerations",
          content:
            "Verify webhook signatures when provided. Use HTTPS only. Implement rate limiting. Don't trust the payload blindly—validate and sanitize data before using it.",
        },
      ],
      conclusion:
        "Webhooks enable real-time automations without the overhead of polling. Most SaaS apps support webhooks—check their API documentation to get started.",
    },
    relatedTutorials: ["triggers-and-actions", "make-http-module"],
  },
  {
    id: "29",
    slug: "google-sheet-to-fluentcommunity-member",
    title: "Google Sheet to Community Member on the Free Fluent Plugins",
    description:
      "Turn a new row in a Google Sheet into a WordPress user who is in your FluentCommunity space, enrolled in a course, and emailed a link to set a password.",
    category: "fluent",
    tags: ["fluentcrm", "fluentcommunity", "google-sheets", "apps-script", "wordpress"],
    views: 0,
    likes: 0,
    duration: "8 min read",
    content: {
      intro:
        "People sign up somewhere else (a sales call, an event list, a form in another tool) and land in a Google Sheet. This automation reads each new row every five minutes, makes the person a WordPress user, adds them to a FluentCommunity space, enrolls them in a course, and FluentCRM emails them a link to set their password. Everything here runs on the free FluentCRM and FluentCommunity plugins from wordpress.org.",
      sections: [
        {
          title: "What You Need",
          content:
            "A WordPress site with FluentCRM and FluentCommunity installed (we tested FluentCRM 3.3.7 and FluentCommunity 2.18.0), an application password for an admin user (Users > Profile > Application Passwords), and a Google Sheet whose first three columns are Email, First name and Last name. The fourth column is left empty: the script writes what it did there.",
        },
        {
          title: "Why the Sheet Makes the Calls",
          content:
            "On the free plugins, FluentCRM's \"Create WordPress User\" action and FluentCommunity's \"Add to Space\" and \"Enroll to Courses\" automation actions are Pro features, and so are FluentCommunity's incoming webhooks. WordPress's own REST API and FluentCommunity's REST routes are free, so the sheet does the work with three calls, signed in with the application password.",
          code: {
            language: "http",
            code: `POST /wp-json/wp/v2/users
{ "username": "dee-4821", "email": "dee@example.com", "password": "<long random>" }

POST /wp-json/fluent-community/v2/spaces/members/members
{ "user_id": 3 }

POST /wp-json/fluent-community/v2/admin/courses/2/students
{ "user_id": 3 }`,
          },
        },
        {
          title: "The Welcome Email",
          content:
            "Adding someone to a space or a course sends no email by itself, so the person needs a way in. In FluentCRM, make a new automation with the free \"New User Sign Up\" trigger and one \"Send Custom Email\" action. Put the smart code {{user.password_reset_direct_link}} in the email as the button link: it takes them straight to the page where they choose a password, then they log in to your community portal.",
        },
        {
          title: "Watch the User Roles Filter",
          content:
            "The \"New User Sign Up\" trigger has a Targeted User Roles filter. Leave it empty for this setup. When a user is made through the REST API with a role, WordPress adds the role after the sign-up event fires, so a filter set to Subscriber skips them and no email goes out. Leave the role out of the call, as the script does, and the user gets your site's default role.",
        },
        {
          title: "The Apps Script",
          content:
            "In the sheet, open Extensions > Apps Script, paste the script, fill in the settings and run setup() once. It saves the application password in the script's properties, adds a trigger that runs every five minutes, and handles the first rows. Each row gets \"Added\" with the date and user ID, or the error WordPress gave. If the email already has an account, the script uses it instead of making a second one, and rows that already have a status are skipped.",
          code: {
            language: "javascript",
            code: `const SETTINGS = {
  siteUrl: 'https://your-site.com',  // no trailing slash
  wpUser: 'admin',                     // an admin username
  appPassword: '',                     // the application password
  spaceSlug: 'members',                // the space's slug
  courseId: 0,                         // the course's ID (0 = skip)
};`,
          },
        },
        {
          title: "Try It in WordPress Playground",
          content:
            "This link opens a throwaway WordPress in your browser with both plugins, a Members space, a Getting Started course, the welcome automation, and one sample member already added by the same three calls. It opens on the FluentCRM dashboard, which shows the welcome email that went out. Playground lives only in your browser tab, so a Google Sheet can't reach it: connect the script to a real site when you're ready.",
          links: [
            {
              label: "Open the example in WordPress Playground",
              href: "https://playground.wordpress.net/#%7B%22%24schema%22%3A%22https%3A%2F%2Fplayground.wordpress.net%2Fblueprint-schema.json%22%2C%22meta%22%3A%7B%22title%22%3A%22FluentCRM%20%2B%20FluentCommunity%3A%20welcome%20new%20members%22%2C%22author%22%3A%22chowderr%22%7D%2C%22preferredVersions%22%3A%7B%22php%22%3A%228.3%22%2C%22wp%22%3A%22latest%22%7D%2C%22landingPage%22%3A%22%2Fwp-admin%2Fadmin.php%3Fpage%3Dfluentcrm-admin%22%2C%22login%22%3Atrue%2C%22plugins%22%3A%5B%22fluent-crm%22%2C%22fluent-community%22%5D%2C%22steps%22%3A%5B%7B%22step%22%3A%22setSiteOptions%22%2C%22options%22%3A%7B%22permalink_structure%22%3A%22%2F%25postname%25%2F%22%7D%7D%2C%7B%22step%22%3A%22runPHP%22%2C%22code%22%3A%22%3C%3Fphp%5Cnrequire%20%27%2Fwordpress%2Fwp-load.php%27%3B%5Cnwp_set_current_user%281%29%3B%5Cnfluentcrm_update_option%28%27fluentcrm_setup_wizard_ran%27%2C%20%27yes%27%29%3B%5Cnfunction%20ap_rest%28%24method%2C%20%24route%2C%20%24body%20%3D%20%5B%5D%29%20%7B%5Cn%20%20%20%20%24req%20%3D%20new%20WP_REST_Request%28%24method%2C%20%24route%29%3B%5Cn%20%20%20%20if%20%28%24body%29%20%7B%20%24req-%3Eset_header%28%27content-type%27%2C%20%27application%2Fjson%27%29%3B%20%24req-%3Eset_body%28wp_json_encode%28%24body%29%29%3B%20%7D%5Cn%20%20%20%20return%20rest_do_request%28%24req%29-%3Eget_data%28%29%3B%5Cn%7D%5Cnap_rest%28%27POST%27%2C%20%27%2Ffluent-community%2Fv2%2Fspaces%27%2C%20%5B%27space%27%20%3D%3E%20%5B%27title%27%20%3D%3E%20%27Members%27%2C%20%27privacy%27%20%3D%3E%20%27private%27%2C%20%27description%27%20%3D%3E%20%27Members%20only%27%5D%5D%29%3B%5Cnap_rest%28%27POST%27%2C%20%27%2Ffluent-community%2Fv2%2Fadmin%2Fcourses%27%2C%20%5B%27title%27%20%3D%3E%20%27Getting%20Started%27%2C%20%27description%27%20%3D%3E%20%27Start%20here%27%2C%20%27privacy%27%20%3D%3E%20%27private%27%2C%20%27course_type%27%20%3D%3E%20%27self_paced%27%2C%20%27status%27%20%3D%3E%20%27published%27%5D%29%3B%5Cn%24f%20%3D%20ap_rest%28%27POST%27%2C%20%27%2Ffluent-crm%2Fv2%2Ffunnels%27%2C%20%5B%27funnel%27%20%3D%3E%20%5B%27title%27%20%3D%3E%20%27Welcome%20new%20members%27%2C%20%27trigger_name%27%20%3D%3E%20%27user_register%27%5D%5D%29%3B%5Cnap_rest%28%27POST%27%2C%20%27%2Ffluent-crm%2Fv2%2Ffunnels%2F%27%20.%20%24f%5B%27funnel%27%5D-%3Eid%20.%20%27%2Fsequences%27%2C%20json_decode%28%27%7B%5C%22funnel_settings%5C%22%3A%20%7B%5C%22subscription_status%5C%22%3A%20%5C%22subscribed%5C%22%7D%2C%20%5C%22conditions%5C%22%3A%20%7B%5C%22update_type%5C%22%3A%20%5C%22update%5C%22%2C%20%5C%22user_roles%5C%22%3A%20%5B%5D%7D%2C%20%5C%22status%5C%22%3A%20%5C%22published%5C%22%2C%20%5C%22sequences%5C%22%3A%20%5B%7B%5C%22action_name%5C%22%3A%20%5C%22send_custom_email%5C%22%2C%20%5C%22type%5C%22%3A%20%5C%22action%5C%22%2C%20%5C%22title%5C%22%3A%20%5C%22Send%20Custom%20Email%5C%22%2C%20%5C%22description%5C%22%3A%20%5C%22Welcome%20email%5C%22%2C%20%5C%22settings%5C%22%3A%20%7B%5C%22send_email_to_type%5C%22%3A%20%5C%22contact%5C%22%2C%20%5C%22send_email_custom%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22is_scheduled%5C%22%3A%20%5C%22no%5C%22%2C%20%5C%22campaign%5C%22%3A%20%7B%5C%22email_subject%5C%22%3A%20%5C%22Your%20account%20is%20ready%5C%22%2C%20%5C%22email_pre_header%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22email_body%5C%22%3A%20%5C%22%3Cp%3EHi%20%7B%7Bcontact.first_name%7D%7D%2C%3C%2Fp%3E%3Cp%3EYour%20account%20is%20ready.%20Set%20your%20password%20here%3A%3C%2Fp%3E%3Cp%3E%3Ca%20href%3D%5C%5C%5C%5C%5C%22%7B%7Buser.password_reset_direct_link%7D%7D%5C%5C%5C%5C%5C%22%3ESet%20my%20password%3C%2Fa%3E%3C%2Fp%3E%3Cp%3EThen%20sign%20in%20to%20the%20community%3A%20%3Ca%20href%3D%5C%5C%5C%5C%5C%22%7B%7Bwp.url%7D%7D%2Fportal%5C%5C%5C%5C%5C%22%3E%7B%7Bwp.url%7D%7D%2Fportal%3C%2Fa%3E%3C%2Fp%3E%5C%22%2C%20%5C%22design_template%5C%22%3A%20%5C%22simple%5C%22%2C%20%5C%22template_id%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22settings%5C%22%3A%20%7B%5C%22mailer_settings%5C%22%3A%20%7B%5C%22from_name%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22from_email%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22reply_to_name%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22reply_to_email%5C%22%3A%20%5C%22%5C%22%2C%20%5C%22is_custom%5C%22%3A%20%5C%22no%5C%22%7D%7D%7D%7D%7D%5D%7D%27%2C%20true%29%29%3B%5Cn%22%7D%2C%7B%22step%22%3A%22runPHP%22%2C%22code%22%3A%22%3C%3Fphp%5Cnrequire%20%27%2Fwordpress%2Fwp-load.php%27%3B%5Cnwp_set_current_user%281%29%3B%5Cnfunction%20ap_rest%28%24method%2C%20%24route%2C%20%24body%20%3D%20%5B%5D%29%20%7B%5Cn%20%20%20%20%24req%20%3D%20new%20WP_REST_Request%28%24method%2C%20%24route%29%3B%5Cn%20%20%20%20if%20%28%24body%29%20%7B%20%24req-%3Eset_header%28%27content-type%27%2C%20%27application%2Fjson%27%29%3B%20%24req-%3Eset_body%28wp_json_encode%28%24body%29%29%3B%20%7D%5Cn%20%20%20%20return%20rest_do_request%28%24req%29-%3Eget_data%28%29%3B%5Cn%7D%5Cn%24course%20%3D%20%5C%5CFluentCommunity%5C%5CModules%5C%5CCourse%5C%5CModel%5C%5CCourse%3A%3Awhere%28%27slug%27%2C%20%27getting-started%27%29-%3Efirst%28%29%3B%5Cn%2F%2F%20What%20your%20outside%20app%20does%20for%20each%20new%20person%3A%20three%20REST%20calls.%5Cn%24user%20%3D%20ap_rest%28%27POST%27%2C%20%27%2Fwp%2Fv2%2Fusers%27%2C%20%5B%27username%27%20%3D%3E%20%27cora%27%2C%20%27email%27%20%3D%3E%20%27cora%40example.com%27%2C%20%27first_name%27%20%3D%3E%20%27Cora%27%2C%20%27last_name%27%20%3D%3E%20%27Ellis%27%2C%20%27password%27%20%3D%3E%20wp_generate_password%2824%29%5D%29%3B%5Cnap_rest%28%27POST%27%2C%20%27%2Ffluent-community%2Fv2%2Fspaces%2Fmembers%2Fmembers%27%2C%20%5B%27user_id%27%20%3D%3E%20%24user%5B%27id%27%5D%5D%29%3B%5Cnap_rest%28%27POST%27%2C%20%27%2Ffluent-community%2Fv2%2Fadmin%2Fcourses%2F%27%20.%20%24course-%3Eid%20.%20%27%2Fstudents%27%2C%20%5B%27user_id%27%20%3D%3E%20%24user%5B%27id%27%5D%5D%29%3B%5Cn%22%7D%5D%7D",
            },
          ],
        },
      ],
      conclusion:
        "Three REST calls and one free FluentCRM automation give you sign-ups from anywhere without Pro add-ons. The same calls work from any tool that can send a web request, so the sheet is only one way to start them.",
    },
    relatedTutorials: ["google-sheets-automation", "webhook-fundamentals"],
    files: {
      interest: "sheet-to-member",
      title: "Get the files",
      description:
        "We'll email you the full Apps Script and the Playground setup file. You'll also get our newsletter, and you can leave it any time.",
    },
  },
];

// Helper function to get tutorial by slug
export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return tutorials.find((t) => t.slug === slug);
}

// Helper function to get tutorials by category
export function getTutorialsByCategory(
  category: TutorialCategory | "all"
): Tutorial[] {
  if (category === "all") return tutorials;
  return tutorials.filter((t) => t.category === category);
}

// Helper function to search tutorials
export function searchTutorials(query: string): Tutorial[] {
  const lowerQuery = query.toLowerCase();
  return tutorials.filter(
    (t) =>
      t.title.toLowerCase().includes(lowerQuery) ||
      t.description.toLowerCase().includes(lowerQuery) ||
      t.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}

// Helper function to get related tutorials
export function getRelatedTutorials(tutorial: Tutorial): Tutorial[] {
  if (!tutorial.relatedTutorials) return [];
  return tutorial.relatedTutorials
    .map((slug) => getTutorialBySlug(slug))
    .filter((t): t is Tutorial => t !== undefined);
}

// Sort functions
export function sortTutorials(
  tutorials: Tutorial[],
  sortBy: SortOption
): Tutorial[] {
  const sorted = [...tutorials];
  switch (sortBy) {
    case "popular":
      return sorted.sort((a, b) => b.views - a.views);
    case "newest":
      return sorted.sort(
        (a, b) => parseInt(b.id) - parseInt(a.id)
      );
    case "alphabetical":
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return sorted;
  }
}
