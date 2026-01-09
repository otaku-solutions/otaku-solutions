// CRM Dashboard Mock Data

export interface CRMMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface TargetProgress {
  current: number;
  goal: number;
  percentage: number;
  daysRemaining: number;
}

export interface LeadSource {
  source: string;
  count: number;
  percentage: number;
  color: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
  dueDate: string;
}

export interface PipelineStage {
  stage: string;
  count: number;
  value: number;
  percentage: number;
  color: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  status: "new" | "contacted" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  amount: number;
  source: string;
}

// Target progress
export const targetProgress: TargetProgress = {
  current: 68500,
  goal: 100000,
  percentage: 68.5,
  daysRemaining: 12,
};

// Top metrics
export const crmMetrics: CRMMetric[] = [
  { title: "Total Customers", value: "2,847", change: 8.5, isPositive: true },
  { title: "Active Deals", value: "156", change: 12.3, isPositive: true },
  { title: "Revenue", value: "$425K", change: 6.2, isPositive: true },
];

// Leads by source
export const leadsBySource: LeadSource[] = [
  { source: "Website", count: 245, percentage: 35, color: "hsl(var(--primary))" },
  { source: "Referral", count: 168, percentage: 24, color: "hsl(var(--accent))" },
  { source: "LinkedIn", count: 126, percentage: 18, color: "hsl(var(--success))" },
  { source: "Cold Outreach", count: 98, percentage: 14, color: "hsl(var(--warning))" },
  { source: "Events", count: 63, percentage: 9, color: "hsl(var(--info))" },
];

// Task list
export const tasks: Task[] = [
  {
    id: "1",
    title: "Follow up with Acme Corp",
    description: "Send proposal revision",
    completed: false,
    priority: "high",
    dueDate: "Today",
  },
  {
    id: "2",
    title: "Schedule demo with TechStart",
    description: "Product walkthrough meeting",
    completed: false,
    priority: "high",
    dueDate: "Tomorrow",
  },
  {
    id: "3",
    title: "Review contract for GlobalTech",
    description: "Legal review needed",
    completed: true,
    priority: "medium",
    dueDate: "Yesterday",
  },
  {
    id: "4",
    title: "Update CRM records",
    description: "Weekly data cleanup",
    completed: false,
    priority: "low",
    dueDate: "This week",
  },
  {
    id: "5",
    title: "Prepare Q4 forecast",
    description: "Sales projection report",
    completed: false,
    priority: "medium",
    dueDate: "Next week",
  },
];

// Sales pipeline
export const pipeline: PipelineStage[] = [
  { stage: "Lead", count: 245, value: 1225000, percentage: 100, color: "hsl(var(--text-muted))" },
  { stage: "Qualified", count: 156, value: 780000, percentage: 64, color: "hsl(var(--primary))" },
  { stage: "Proposal", count: 89, value: 445000, percentage: 36, color: "hsl(var(--accent))" },
  { stage: "Negotiation", count: 42, value: 210000, percentage: 17, color: "hsl(var(--warning))" },
  { stage: "Won", count: 28, value: 140000, percentage: 11, color: "hsl(var(--success))" },
];

// Leads table data
export const leads: Lead[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@acmecorp.com",
    company: "Acme Corp",
    status: "proposal",
    amount: 45000,
    source: "Website",
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "m.chen@techstart.io",
    company: "TechStart Inc",
    status: "qualified",
    amount: 32000,
    source: "Referral",
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@globaltech.com",
    company: "GlobalTech",
    status: "negotiation",
    amount: 78000,
    source: "LinkedIn",
  },
  {
    id: "4",
    name: "David Kim",
    email: "dkim@innovate.co",
    company: "Innovate Co",
    status: "new",
    amount: 25000,
    source: "Cold Outreach",
  },
  {
    id: "5",
    name: "Lisa Thompson",
    email: "lisa@enterprise.com",
    company: "Enterprise LLC",
    status: "won",
    amount: 92000,
    source: "Events",
  },
  {
    id: "6",
    name: "James Wilson",
    email: "jwilson@startup.io",
    company: "Startup.io",
    status: "contacted",
    amount: 18000,
    source: "Website",
  },
];

// Chart configs
export const leadsChartConfig = {
  count: {
    label: "Leads",
  },
  website: {
    label: "Website",
    color: "hsl(var(--primary))",
  },
  referral: {
    label: "Referral",
    color: "hsl(var(--accent))",
  },
  linkedin: {
    label: "LinkedIn",
    color: "hsl(var(--success))",
  },
  coldOutreach: {
    label: "Cold Outreach",
    color: "hsl(var(--warning))",
  },
  events: {
    label: "Events",
    color: "hsl(var(--info))",
  },
};

// Status badge colors
export const statusColors: Record<Lead["status"], string> = {
  new: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  contacted: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  qualified: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  proposal: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  negotiation: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  won: "bg-green-500/10 text-green-500 border-green-500/20",
  lost: "bg-red-500/10 text-red-500 border-red-500/20",
};
