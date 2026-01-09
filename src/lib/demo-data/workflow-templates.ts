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
  // 1. Voice Agent Workflow
  {
    id: "voice-agent",
    name: "Voice Agent Workflow",
    description:
      "Automated voice agent that handles inbound calls, qualifies leads, and routes to appropriate teams.",
    category: "voice",
    difficulty: "intermediate",
    estimatedTime: "15-20 min setup",
    icon: Phone,
    tags: ["voice", "ai", "calls", "routing"],
    nodes: [
      {
        id: "v1",
        type: "webhook",
        position: { x: 50, y: 150 },
        data: { label: "Incoming Call", icon: Webhook } },
      {
        id: "v2",
        type: "ai-agent",
        position: { x: 250, y: 150 },
        data: { label: "Voice Agent", icon: Bot } },
      {
        id: "v3",
        type: "condition",
        position: { x: 450, y: 150 },
        data: { label: "Intent Check", icon: GitBranch } },
      {
        id: "v4",
        type: "database",
        position: { x: 650, y: 80 },
        data: { label: "Log Call", icon: Database } },
      {
        id: "v5",
        type: "notification",
        position: { x: 650, y: 220 },
        data: { label: "Alert Team", icon: Bell } },
    ],
    edges: [
      { id: "ev1-2", source: "v1", target: "v2" },
      { id: "ev2-3", source: "v2", target: "v3" },
      { id: "ev3-4", source: "v3", target: "v4" },
      { id: "ev3-5", source: "v3", target: "v5" },
    ] },

  // 2. Email Automation
  {
    id: "email-automation",
    name: "Email Automation",
    description:
      "Automatically process incoming emails, extract key information, and trigger appropriate responses.",
    category: "email",
    difficulty: "beginner",
    estimatedTime: "10-15 min setup",
    icon: Mail,
    tags: ["email", "automation", "responses", "extraction"],
    nodes: [
      {
        id: "e1",
        type: "webhook",
        position: { x: 50, y: 150 },
        data: { label: "New Email", icon: Mail } },
      {
        id: "e2",
        type: "transform",
        position: { x: 250, y: 150 },
        data: { label: "Parse Content", icon: Zap } },
      {
        id: "e3",
        type: "ai-agent",
        position: { x: 450, y: 150 },
        data: { label: "Classify Email", icon: Bot } },
      {
        id: "e4",
        type: "condition",
        position: { x: 650, y: 150 },
        data: { label: "Priority?", icon: GitBranch } },
      {
        id: "e5",
        type: "email",
        position: { x: 850, y: 150 },
        data: { label: "Auto Reply", icon: Mail } },
    ],
    edges: [
      { id: "ee1-2", source: "e1", target: "e2" },
      { id: "ee2-3", source: "e2", target: "e3" },
      { id: "ee3-4", source: "e3", target: "e4" },
      { id: "ee4-5", source: "e4", target: "e5" },
    ] },

  // 3. Data Processing Pipeline
  {
    id: "data-pipeline",
    name: "Data Processing Pipeline",
    description:
      "Scheduled data pipeline that fetches, transforms, and stores data with error handling.",
    category: "data",
    difficulty: "intermediate",
    estimatedTime: "20-30 min setup",
    icon: Database,
    tags: ["data", "etl", "scheduled", "processing"],
    nodes: [
      {
        id: "d1",
        type: "schedule",
        position: { x: 50, y: 150 },
        data: { label: "Daily Trigger", icon: Clock } },
      {
        id: "d2",
        type: "database",
        position: { x: 250, y: 150 },
        data: { label: "Fetch Data", icon: Database } },
      {
        id: "d3",
        type: "transform",
        position: { x: 450, y: 150 },
        data: { label: "Transform", icon: Zap } },
      {
        id: "d4",
        type: "condition",
        position: { x: 650, y: 150 },
        data: { label: "Validate", icon: GitBranch } },
      {
        id: "d5",
        type: "database",
        position: { x: 850, y: 150 },
        data: { label: "Store Results", icon: Database } },
    ],
    edges: [
      { id: "ed1-2", source: "d1", target: "d2" },
      { id: "ed2-3", source: "d2", target: "d3" },
      { id: "ed3-4", source: "d3", target: "d4" },
      { id: "ed4-5", source: "d4", target: "d5" },
    ] },

  // 4. Lead Qualifier
  {
    id: "lead-qualifier",
    name: "Lead Qualifier",
    description:
      "AI-powered lead qualification that scores incoming leads and routes them to sales or nurture campaigns.",
    category: "sales",
    difficulty: "advanced",
    estimatedTime: "25-35 min setup",
    icon: Users,
    tags: ["sales", "leads", "ai", "crm", "scoring"],
    nodes: [
      {
        id: "l1",
        type: "webhook",
        position: { x: 50, y: 150 },
        data: { label: "New Lead", icon: Webhook } },
      {
        id: "l2",
        type: "database",
        position: { x: 200, y: 150 },
        data: { label: "Enrich Data", icon: Database } },
      {
        id: "l3",
        type: "ai-agent",
        position: { x: 350, y: 150 },
        data: { label: "AI Scoring", icon: Bot } },
      {
        id: "l4",
        type: "condition",
        position: { x: 500, y: 150 },
        data: { label: "Hot Lead?", icon: GitBranch } },
      {
        id: "l5",
        type: "notification",
        position: { x: 650, y: 80 },
        data: { label: "Alert Sales", icon: Bell } },
      {
        id: "l6",
        type: "email",
        position: { x: 650, y: 220 },
        data: { label: "Nurture Email", icon: Mail } },
    ],
    edges: [
      { id: "el1-2", source: "l1", target: "l2" },
      { id: "el2-3", source: "l2", target: "l3" },
      { id: "el3-4", source: "l3", target: "l4" },
      { id: "el4-5", source: "l4", target: "l5" },
      { id: "el4-6", source: "l4", target: "l6" },
    ] },

  // 5. Customer Support
  {
    id: "customer-support",
    name: "Customer Support",
    description:
      "AI-assisted customer support that categorizes tickets, suggests responses, and escalates when needed.",
    category: "support",
    difficulty: "intermediate",
    estimatedTime: "20-25 min setup",
    icon: MessageSquare,
    tags: ["support", "tickets", "ai", "escalation"],
    nodes: [
      {
        id: "s1",
        type: "webhook",
        position: { x: 50, y: 150 },
        data: { label: "New Ticket", icon: FileText } },
      {
        id: "s2",
        type: "ai-agent",
        position: { x: 250, y: 150 },
        data: { label: "Analyze Issue", icon: Bot } },
      {
        id: "s3",
        type: "condition",
        position: { x: 450, y: 150 },
        data: { label: "Can Resolve?", icon: GitBranch } },
      {
        id: "s4",
        type: "chat",
        position: { x: 650, y: 80 },
        data: { label: "AI Response", icon: MessageSquare } },
      {
        id: "s5",
        type: "notification",
        position: { x: 650, y: 220 },
        data: { label: "Escalate", icon: Bell } },
    ],
    edges: [
      { id: "es1-2", source: "s1", target: "s2" },
      { id: "es2-3", source: "s2", target: "s3" },
      { id: "es3-4", source: "s3", target: "s4" },
      { id: "es3-5", source: "s3", target: "s5" },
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
