// Workflow Templates for Template Gallery
import {
  Webhook,
  Clock,
  Mail,
  Bot,
  GitBranch,
  Database,
  Zap,
  MessageSquare,
  Bell,
  Phone,
  FileText,
  Users,
  type LucideIcon } from "lucide-react";
import type { WorkflowNode, WorkflowEdge } from "./workflow";

export type TemplateCategory = "voice" | "email" | "data" | "sales" | "support";
export type TemplateDifficulty = "beginner" | "intermediate" | "advanced";

export interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  difficulty: TemplateDifficulty;
  estimatedTime: string;
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  tags: string[];
  icon: LucideIcon;
}

export const workflowTemplates: WorkflowTemplate[] = [
  // 1. E-commerce Order Processing (9 nodes)
  {
    id: "voice-agent",
    name: "E-commerce Order Flow",
    description:
      "Order processing with fraud detection, inventory checks, payment processing, and customer notifications.",
    category: "voice",
    difficulty: "advanced",
    estimatedTime: "25-35 min setup",
    icon: Phone,
    tags: ["ecommerce", "payments", "fraud", "inventory"],
    nodes: [
      { id: "v1", type: "webhook", position: { x: 50, y: 250 }, data: { label: "New Order", icon: Webhook } },
      { id: "v2", type: "ai-agent", position: { x: 250, y: 250 }, data: { label: "Fraud Check", icon: Bot } },
      { id: "v3", type: "condition", position: { x: 450, y: 250 }, data: { label: "Risk Level?", icon: GitBranch } },

      // High risk path
      { id: "v4", type: "notification", position: { x: 650, y: 150 }, data: { label: "Alert Security", icon: Bell } },

      // Low risk - check inventory
      { id: "v5", type: "database", position: { x: 650, y: 330 }, data: { label: "Check Stock", icon: Database } },
      { id: "v6", type: "condition", position: { x: 850, y: 330 }, data: { label: "In Stock?", icon: GitBranch } },

      // Process payment
      { id: "v7", type: "webhook", position: { x: 1050, y: 330 }, data: { label: "Process Payment", icon: Webhook } },
      { id: "v8", type: "database", position: { x: 1250, y: 330 }, data: { label: "Update Inventory", icon: Database } },
      { id: "v9", type: "email", position: { x: 1450, y: 330 }, data: { label: "Send Confirmation", icon: Mail } },
    ],
    edges: [
      { id: "ev1-2", source: "v1", target: "v2" },
      { id: "ev2-3", source: "v2", target: "v3" },
      { id: "ev3-4", source: "v3", target: "v4" },
      { id: "ev3-5", source: "v3", target: "v5" },
      { id: "ev5-6", source: "v5", target: "v6" },
      { id: "ev6-7", source: "v6", target: "v7" },
      { id: "ev7-8", source: "v7", target: "v8" },
      { id: "ev8-9", source: "v8", target: "v9" },
    ] },

  // 2. Lead Nurturing Campaign (9 nodes)
  {
    id: "email-automation",
    name: "Lead Nurturing Campaign",
    description:
      "Multi-stage lead nurturing with behavior tracking, personalized content, and progressive engagement scoring.",
    category: "email",
    difficulty: "advanced",
    estimatedTime: "30-40 min setup",
    icon: Mail,
    tags: ["nurturing", "leads", "scoring", "personalization"],
    nodes: [
      { id: "e1", type: "webhook", position: { x: 50, y: 250 }, data: { label: "New Lead", icon: Webhook } },
      { id: "e2", type: "database", position: { x: 250, y: 250 }, data: { label: "Enrich Profile", icon: Database } },
      { id: "e3", type: "email", position: { x: 450, y: 250 }, data: { label: "Welcome Email", icon: Mail } },
      { id: "e4", type: "schedule", position: { x: 650, y: 250 }, data: { label: "Wait 3 Days", icon: Clock } },
      { id: "e5", type: "condition", position: { x: 850, y: 250 }, data: { label: "Engaged?", icon: GitBranch } },

      // High engagement
      { id: "e6", type: "notification", position: { x: 1050, y: 150 }, data: { label: "Alert Sales", icon: Bell } },
      { id: "e7", type: "database", position: { x: 1250, y: 150 }, data: { label: "Score +20", icon: Database } },

      // Low engagement
      { id: "e8", type: "ai-agent", position: { x: 1050, y: 350 }, data: { label: "Personalize", icon: Bot } },
      { id: "e9", type: "email", position: { x: 1250, y: 350 }, data: { label: "Re-engage", icon: Mail } },
    ],
    edges: [
      { id: "ee1-2", source: "e1", target: "e2" },
      { id: "ee2-3", source: "e2", target: "e3" },
      { id: "ee3-4", source: "e3", target: "e4" },
      { id: "ee4-5", source: "e4", target: "e5" },
      { id: "ee5-6", source: "e5", target: "e6" },
      { id: "ee6-7", source: "e6", target: "e7" },
      { id: "ee5-8", source: "e5", target: "e8" },
      { id: "ee8-9", source: "e8", target: "e9" },
    ] },

  // 3. Data Enrichment Pipeline (9 nodes)
  {
    id: "data-pipeline",
    name: "Data Enrichment Pipeline",
    description:
      "Real-time data enrichment with API integrations, parallel processing, validation, and quality scoring.",
    category: "data",
    difficulty: "advanced",
    estimatedTime: "35-45 min setup",
    icon: Database,
    tags: ["data", "enrichment", "apis", "validation"],
    nodes: [
      { id: "d1", type: "schedule", position: { x: 50, y: 250 }, data: { label: "Hourly Trigger", icon: Clock } },
      { id: "d2", type: "database", position: { x: 250, y: 250 }, data: { label: "Fetch Records", icon: Database } },
      { id: "d3", type: "transform", position: { x: 450, y: 250 }, data: { label: "Parse & Clean", icon: Zap } },

      // Parallel enrichment
      { id: "d4", type: "webhook", position: { x: 650, y: 180 }, data: { label: "Clearbit API", icon: Webhook } },
      { id: "d5", type: "webhook", position: { x: 650, y: 320 }, data: { label: "LinkedIn API", icon: Webhook } },

      { id: "d6", type: "transform", position: { x: 850, y: 250 }, data: { label: "Merge Data", icon: Zap } },
      { id: "d7", type: "ai-agent", position: { x: 1050, y: 250 }, data: { label: "Score Quality", icon: Bot } },
      { id: "d8", type: "condition", position: { x: 1250, y: 250 }, data: { label: "Valid?", icon: GitBranch } },
      { id: "d9", type: "database", position: { x: 1450, y: 250 }, data: { label: "Store Enriched", icon: Database } },
    ],
    edges: [
      { id: "ed1-2", source: "d1", target: "d2" },
      { id: "ed2-3", source: "d2", target: "d3" },
      { id: "ed3-4", source: "d3", target: "d4" },
      { id: "ed3-5", source: "d3", target: "d5" },
      { id: "ed4-6", source: "d4", target: "d6" },
      { id: "ed5-6", source: "d5", target: "d6" },
      { id: "ed6-7", source: "d6", target: "d7" },
      { id: "ed7-8", source: "d7", target: "d8" },
      { id: "ed8-9", source: "d8", target: "d9" },
    ] },

  // 4. Sales Pipeline Automation (10 nodes)
  {
    id: "lead-qualifier",
    name: "Sales Pipeline Automation",
    description:
      "Intelligent lead scoring, territory routing, and multi-tier nurture sequences based on engagement levels.",
    category: "sales",
    difficulty: "advanced",
    estimatedTime: "40-50 min setup",
    icon: Users,
    tags: ["sales", "crm", "ai", "scoring"],
    nodes: [
      { id: "l1", type: "webhook", position: { x: 50, y: 280 }, data: { label: "Lead Captured", icon: Webhook } },
      { id: "l2", type: "database", position: { x: 250, y: 280 }, data: { label: "Check CRM", icon: Database } },
      { id: "l3", type: "webhook", position: { x: 450, y: 280 }, data: { label: "Enrich Data", icon: Webhook } },
      { id: "l4", type: "ai-agent", position: { x: 650, y: 280 }, data: { label: "AI Scoring", icon: Bot } },
      { id: "l5", type: "condition", position: { x: 850, y: 280 }, data: { label: "Score Tier?", icon: GitBranch } },

      // Hot leads (>80)
      { id: "l6", type: "notification", position: { x: 1050, y: 150 }, data: { label: "Alert Rep", icon: Bell } },
      { id: "l7", type: "email", position: { x: 1250, y: 150 }, data: { label: "Meeting Link", icon: Mail } },

      // Warm leads (50-80)
      { id: "l8", type: "email", position: { x: 1050, y: 280 }, data: { label: "Product Demo", icon: Mail } },

      // Cold leads (<50)
      { id: "l9", type: "database", position: { x: 1050, y: 410 }, data: { label: "Nurture Queue", icon: Database } },
      { id: "l10", type: "schedule", position: { x: 1250, y: 410 }, data: { label: "Follow-up", icon: Clock } },
    ],
    edges: [
      { id: "el1-2", source: "l1", target: "l2" },
      { id: "el2-3", source: "l2", target: "l3" },
      { id: "el3-4", source: "l3", target: "l4" },
      { id: "el4-5", source: "l4", target: "l5" },
      { id: "el5-6", source: "l5", target: "l6" },
      { id: "el6-7", source: "l6", target: "l7" },
      { id: "el5-8", source: "l5", target: "l8" },
      { id: "el5-9", source: "l5", target: "l9" },
      { id: "el9-10", source: "l9", target: "l10" },
    ] },

  // 5. Omnichannel Support System (10 nodes)
  {
    id: "customer-support",
    name: "Omnichannel Support System",
    description:
      "Multi-channel support intake with AI triage, sentiment analysis, knowledge base matching, and intelligent routing.",
    category: "support",
    difficulty: "advanced",
    estimatedTime: "45-55 min setup",
    icon: MessageSquare,
    tags: ["support", "ai", "omnichannel", "sentiment"],
    nodes: [
      // Multi-channel intake
      { id: "s1", type: "webhook", position: { x: 50, y: 220 }, data: { label: "Email", icon: Mail } },
      { id: "s2", type: "webhook", position: { x: 50, y: 290 }, data: { label: "Chat", icon: MessageSquare } },
      { id: "s3", type: "webhook", position: { x: 50, y: 360 }, data: { label: "Phone", icon: Phone } },

      { id: "s4", type: "transform", position: { x: 250, y: 290 }, data: { label: "Normalize", icon: Zap } },
      { id: "s5", type: "database", position: { x: 450, y: 290 }, data: { label: "Load Profile", icon: Database } },
      { id: "s6", type: "ai-agent", position: { x: 650, y: 290 }, data: { label: "Analyze Sentiment", icon: Bot } },
      { id: "s7", type: "webhook", position: { x: 850, y: 290 }, data: { label: "Search KB", icon: Webhook } },
      { id: "s8", type: "condition", position: { x: 1050, y: 290 }, data: { label: "KB Match?", icon: GitBranch } },

      // Auto-resolve
      { id: "s9", type: "chat", position: { x: 1250, y: 200 }, data: { label: "Send Solution", icon: MessageSquare } },

      // Escalate
      { id: "s10", type: "notification", position: { x: 1250, y: 380 }, data: { label: "Route Agent", icon: Bell } },
    ],
    edges: [
      { id: "es1-4", source: "s1", target: "s4" },
      { id: "es2-4", source: "s2", target: "s4" },
      { id: "es3-4", source: "s3", target: "s4" },
      { id: "es4-5", source: "s4", target: "s5" },
      { id: "es5-6", source: "s5", target: "s6" },
      { id: "es6-7", source: "s6", target: "s7" },
      { id: "es7-8", source: "s7", target: "s8" },
      { id: "es8-9", source: "s8", target: "s9" },
      { id: "es8-10", source: "s8", target: "s10" },
    ] },
];

// Get templates by category
export function getTemplatesByCategory(
  category: TemplateCategory
): WorkflowTemplate[] {
  return workflowTemplates.filter((t) => t.category === category);
}

// Get template by ID
export function getTemplateById(id: string): WorkflowTemplate | undefined {
  return workflowTemplates.find((t) => t.id === id);
}

// Get category display info
export const categoryInfo: Record<
  TemplateCategory,
  { label: string; color: string }
> = {
  voice: { label: "Voice & Calls", color: "var(--success)" },
  email: { label: "Email", color: "var(--accent)" },
  data: { label: "Data Processing", color: "var(--primary)" },
  sales: { label: "Sales & CRM", color: "var(--warning)" },
  support: { label: "Customer Support", color: "var(--info)" } };

// Get difficulty display info
export const difficultyInfo: Record<
  TemplateDifficulty,
  { label: string; color: string }
> = {
  beginner: { label: "Beginner", color: "var(--success)" },
  intermediate: { label: "Intermediate", color: "var(--warning)" },
  advanced: { label: "Advanced", color: "var(--destructive)" } };
