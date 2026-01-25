/**
 * Mode-specific descriptions for demos
 */

import type { ModeDescriptions } from "../types";

export const modeIntroText = {
  educate: "See what you'll learn to build in our hands-on courses",
  consult: "Interactive examples of what we can help you implement",
  build: "Production-ready components we can deliver for your team",
};

export const modeSectionTitle = {
  educate: "What We Teach",
  consult: "How We Consult",
  build: "What We Build",
};

export const modeBadgeText = {
  educate: "CURRICULUM",
  consult: "CONSULTING",
  build: "SOLUTIONS",
};

export const workflowDescriptions: ModeDescriptions = {
  educate: {
    "voice-agent": "Learn to build AI voice agents from scratch",
    "email-automation": "Master automated email workflows step by step",
    "data-pipeline": "Understand ETL and data processing patterns",
    "lead-qualifier": "Build AI-powered lead scoring systems",
    "customer-support": "Create intelligent support automation",
  },
  consult: {
    "voice-agent": "We help implement voice AI for your call center",
    "email-automation": "Optimize your email operations with AI",
    "data-pipeline": "Streamline your data infrastructure",
    "lead-qualifier": "Improve lead quality and conversion rates",
    "customer-support": "Reduce support costs with AI triage",
  },
  build: {
    "voice-agent": "Production-ready voice agent for your team",
    "email-automation": "Custom email automation solution",
    "data-pipeline": "Scalable data processing pipeline",
    "lead-qualifier": "Enterprise lead qualification system",
    "customer-support": "Full-service AI support platform",
  },
};

export const dashboardDescriptions: ModeDescriptions = {
  educate: {
    overview: "Learn dashboard design fundamentals",
    "voice-agent": "Understand call analytics dashboards",
    "content-hub": "Build content management interfaces",
    analytics: "Master data visualization techniques",
    crm: "Create sales pipeline dashboards",
    sales: "Design e-commerce analytics views",
  },
  consult: {
    overview: "Audit and optimize your current dashboards",
    "voice-agent": "Track voice AI performance metrics",
    "content-hub": "Improve content team productivity",
    analytics: "Get actionable insights from your data",
    crm: "Optimize your sales process visibility",
    sales: "Increase revenue with better tracking",
  },
  build: {
    overview: "Custom analytics dashboard for your KPIs",
    "voice-agent": "Real-time call center monitoring",
    "content-hub": "Enterprise content management system",
    analytics: "Advanced BI dashboard with AI insights",
    crm: "Tailored CRM dashboard for your workflow",
    sales: "Complete e-commerce analytics suite",
  },
};

export const agentDescriptions: ModeDescriptions = {
  educate: {
    general: "Learn multi-agent orchestration patterns",
    "research-project": "Build research automation workflows",
    "code-review": "Create AI-powered code review systems",
    "content-hub": "Master AI content generation tools",
  },
  consult: {
    general: "Evaluate AI agents for your use case",
    "research-project": "Automate competitive research",
    "code-review": "Improve code quality with AI review",
    "content-hub": "Scale content creation with AI",
  },
  build: {
    general: "Custom multi-agent system for your team",
    "research-project": "Enterprise research automation",
    "code-review": "Production code review pipeline",
    "content-hub": "AI content factory for your brand",
  },
};

export const voiceDescriptions: ModeDescriptions = {
  educate: {
    "customer-support": "Learn AI voice agent fundamentals",
    "sales-assistant": "Build sales conversation AI",
    "appointment-booking": "Create scheduling voice bots",
    "technical-support": "Design technical support flows",
  },
  consult: {
    "customer-support": "Reduce call center costs with AI",
    "sales-assistant": "Increase sales team efficiency",
    "appointment-booking": "Automate appointment scheduling",
    "technical-support": "First-line technical triage",
  },
  build: {
    "customer-support": "24/7 AI customer support agent",
    "sales-assistant": "Outbound sales AI assistant",
    "appointment-booking": "Full scheduling automation",
    "technical-support": "Intelligent tech support system",
  },
};

export const adminDescriptions: ModeDescriptions = {
  educate: {
    "user-management": "Learn role-based access patterns",
    "system-settings": "Understand config management",
    "billing-admin": "Build subscription billing UIs",
    "content-moderation": "Create moderation workflows",
    "api-developer": "Design developer portals",
    "support-tickets": "Build helpdesk systems",
  },
  consult: {
    "user-management": "Optimize team permissions",
    "system-settings": "Audit your integrations",
    "billing-admin": "Improve billing operations",
    "content-moderation": "Scale content review process",
    "api-developer": "Better developer experience",
    "support-tickets": "Streamline support workflow",
  },
  build: {
    "user-management": "Enterprise user management system",
    "system-settings": "Custom admin configuration panel",
    "billing-admin": "Full billing administration suite",
    "content-moderation": "AI-powered moderation platform",
    "api-developer": "Complete developer portal",
    "support-tickets": "Integrated helpdesk solution",
  },
};

export const modeHintText = {
  workflows: {
    educate: "Click any workflow to learn how to build it",
    consult: "Click any workflow to see how we can help",
    build: "Click any workflow to see our solution",
  },
  dashboards: {
    educate: "Click any dashboard to learn the patterns",
    consult: "Click any dashboard to see our approach",
    build: "Click any dashboard to explore our solution",
  },
  agents: {
    educate: "Click any workspace to learn agent patterns",
    consult: "Click any workspace to explore agent options",
    build: "Click any workspace to see our agent solutions",
  },
  voice: {
    educate: "Click any scenario to learn voice AI",
    consult: "Click any scenario to explore voice options",
    build: "Click any scenario to see our voice solutions",
  },
  admin: {
    educate: "Click any panel to learn admin patterns",
    consult: "Click any panel to see our optimization approach",
    build: "Click any panel to explore our admin solution",
  },
};
