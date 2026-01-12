// Support Tickets Dashboard Mock Data

export interface Ticket {
  id: string;
  ticketNumber: string;
  subject: string;
  customer: string;
  email: string;
  priority: "high" | "medium" | "low";
  status: "open" | "in-progress" | "pending" | "resolved" | "closed";
  assignedTo: string;
  createdAt: string;
  updatedAt: string;
}

export interface Agent {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "away" | "offline";
  openTickets: number;
  resolvedToday: number;
  avgRating: number;
  avgResponseTime: string;
}

export interface SLATier {
  id: string;
  name: string;
  responseTime: string;
  resolutionTime: string;
  compliance: number;
}

export interface Template {
  id: string;
  name: string;
  category: string;
  content: string;
  usageCount: number;
}

export interface TicketMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface TicketVolumeData {
  [key: string]: string | number;
  date: string;
  opened: number;
  resolved: number;
}

export interface TicketsByPriority {
  priority: string;
  count: number;
  percentage: number;
  color: string;
}

export interface ResolutionFunnel {
  stage: string;
  count: number;
  value: number;
  percentage: number;
  color: string;
}

// Top metrics
export const ticketMetrics: TicketMetric[] = [
  { title: "Open Tickets", value: "127", change: -8.5, isPositive: true },
  { title: "Avg Resolution Time", value: "4.2h", change: -12.3, isPositive: true },
  { title: "CSAT Score", value: "4.7/5", change: 3.2, isPositive: true },
  { title: "SLA Compliance", value: "94.2%", change: 2.1, isPositive: true },
];

// Tickets list
export const tickets: Ticket[] = [
  {
    id: "1",
    ticketNumber: "TKT-001234",
    subject: "Unable to access dashboard after update",
    customer: "Sarah Johnson",
    email: "sarah@acmecorp.com",
    priority: "high",
    status: "open",
    assignedTo: "Mike Chen",
    createdAt: "2024-01-08T09:30:00Z",
    updatedAt: "2024-01-08T10:15:00Z",
  },
  {
    id: "2",
    ticketNumber: "TKT-001233",
    subject: "Billing discrepancy on invoice #4521",
    customer: "Michael Chen",
    email: "m.chen@techstart.io",
    priority: "high",
    status: "in-progress",
    assignedTo: "Emily Rodriguez",
    createdAt: "2024-01-08T08:45:00Z",
    updatedAt: "2024-01-08T11:30:00Z",
  },
  {
    id: "3",
    ticketNumber: "TKT-001232",
    subject: "Feature request: Dark mode support",
    customer: "Emily Rodriguez",
    email: "emily@globaltech.com",
    priority: "low",
    status: "pending",
    assignedTo: "David Kim",
    createdAt: "2024-01-07T16:20:00Z",
    updatedAt: "2024-01-08T09:00:00Z",
  },
  {
    id: "4",
    ticketNumber: "TKT-001231",
    subject: "Integration API returning 500 errors",
    customer: "David Kim",
    email: "dkim@innovate.co",
    priority: "high",
    status: "in-progress",
    assignedTo: "Lisa Thompson",
    createdAt: "2024-01-07T14:10:00Z",
    updatedAt: "2024-01-08T08:45:00Z",
  },
  {
    id: "5",
    ticketNumber: "TKT-001230",
    subject: "Password reset not working",
    customer: "Lisa Thompson",
    email: "lisa@enterprise.com",
    priority: "medium",
    status: "resolved",
    assignedTo: "Mike Chen",
    createdAt: "2024-01-07T11:00:00Z",
    updatedAt: "2024-01-07T15:30:00Z",
  },
  {
    id: "6",
    ticketNumber: "TKT-001229",
    subject: "Mobile app crashes on launch",
    customer: "James Wilson",
    email: "jwilson@startup.io",
    priority: "high",
    status: "open",
    assignedTo: "Emily Rodriguez",
    createdAt: "2024-01-07T10:30:00Z",
    updatedAt: "2024-01-07T10:30:00Z",
  },
  {
    id: "7",
    ticketNumber: "TKT-001228",
    subject: "Export feature not generating CSV",
    customer: "Anna Martinez",
    email: "anna@dataflow.com",
    priority: "medium",
    status: "pending",
    assignedTo: "David Kim",
    createdAt: "2024-01-06T15:45:00Z",
    updatedAt: "2024-01-07T09:20:00Z",
  },
  {
    id: "8",
    ticketNumber: "TKT-001227",
    subject: "Request for bulk user import",
    customer: "Robert Brown",
    email: "rbrown@corporate.net",
    priority: "low",
    status: "closed",
    assignedTo: "Lisa Thompson",
    createdAt: "2024-01-06T09:00:00Z",
    updatedAt: "2024-01-07T14:00:00Z",
  },
  {
    id: "9",
    ticketNumber: "TKT-001226",
    subject: "SSO configuration issues",
    customer: "Jennifer Lee",
    email: "jlee@securetech.io",
    priority: "high",
    status: "in-progress",
    assignedTo: "Mike Chen",
    createdAt: "2024-01-05T16:30:00Z",
    updatedAt: "2024-01-08T07:15:00Z",
  },
  {
    id: "10",
    ticketNumber: "TKT-001225",
    subject: "Webhook notifications delayed",
    customer: "Thomas Anderson",
    email: "tanderson@matrix.com",
    priority: "medium",
    status: "resolved",
    assignedTo: "Emily Rodriguez",
    createdAt: "2024-01-05T11:20:00Z",
    updatedAt: "2024-01-06T16:45:00Z",
  },
  {
    id: "11",
    ticketNumber: "TKT-001224",
    subject: "Custom report template not saving",
    customer: "Michelle Davis",
    email: "mdavis@analytics.co",
    priority: "medium",
    status: "open",
    assignedTo: "David Kim",
    createdAt: "2024-01-05T08:00:00Z",
    updatedAt: "2024-01-05T08:00:00Z",
  },
  {
    id: "12",
    ticketNumber: "TKT-001223",
    subject: "Account upgrade assistance needed",
    customer: "Kevin White",
    email: "kwhite@growthco.com",
    priority: "low",
    status: "closed",
    assignedTo: "Lisa Thompson",
    createdAt: "2024-01-04T14:15:00Z",
    updatedAt: "2024-01-05T10:30:00Z",
  },
];

// Support agents
export const agents: Agent[] = [
  {
    id: "1",
    name: "Mike Chen",
    avatar: "MC",
    status: "online",
    openTickets: 8,
    resolvedToday: 12,
    avgRating: 4.8,
    avgResponseTime: "3.2m",
  },
  {
    id: "2",
    name: "Emily Rodriguez",
    avatar: "ER",
    status: "online",
    openTickets: 6,
    resolvedToday: 15,
    avgRating: 4.9,
    avgResponseTime: "2.8m",
  },
  {
    id: "3",
    name: "David Kim",
    avatar: "DK",
    status: "away",
    openTickets: 5,
    resolvedToday: 8,
    avgRating: 4.6,
    avgResponseTime: "4.1m",
  },
  {
    id: "4",
    name: "Lisa Thompson",
    avatar: "LT",
    status: "online",
    openTickets: 7,
    resolvedToday: 11,
    avgRating: 4.7,
    avgResponseTime: "3.5m",
  },
  {
    id: "5",
    name: "James Wilson",
    avatar: "JW",
    status: "offline",
    openTickets: 0,
    resolvedToday: 0,
    avgRating: 4.5,
    avgResponseTime: "4.8m",
  },
  {
    id: "6",
    name: "Sarah Park",
    avatar: "SP",
    status: "online",
    openTickets: 4,
    resolvedToday: 9,
    avgRating: 4.8,
    avgResponseTime: "2.5m",
  },
];

// SLA Tiers
export const slaTiers: SLATier[] = [
  {
    id: "1",
    name: "Standard",
    responseTime: "24 hours",
    resolutionTime: "72 hours",
    compliance: 96.5,
  },
  {
    id: "2",
    name: "Priority",
    responseTime: "4 hours",
    resolutionTime: "24 hours",
    compliance: 94.2,
  },
  {
    id: "3",
    name: "Enterprise",
    responseTime: "1 hour",
    resolutionTime: "8 hours",
    compliance: 91.8,
  },
];

// Canned response templates
export const templates: Template[] = [
  {
    id: "1",
    name: "Initial Response",
    category: "General",
    content: "Thank you for contacting support. We have received your request and are looking into it. You can expect a detailed response within [SLA_TIME].",
    usageCount: 1245,
  },
  {
    id: "2",
    name: "Password Reset Instructions",
    category: "Account",
    content: "To reset your password, please visit [RESET_LINK] and follow the instructions. If you continue to experience issues, please let us know.",
    usageCount: 892,
  },
  {
    id: "3",
    name: "Bug Acknowledgment",
    category: "Technical",
    content: "We have reproduced the issue you reported and our engineering team is actively working on a fix. We will update you once a resolution is available.",
    usageCount: 567,
  },
  {
    id: "4",
    name: "Feature Request Logged",
    category: "Product",
    content: "Thank you for your feature suggestion! We have logged this with our product team for consideration in upcoming releases.",
    usageCount: 423,
  },
  {
    id: "5",
    name: "Billing Clarification",
    category: "Billing",
    content: "I have reviewed your account and can confirm [BILLING_DETAILS]. If you have any further questions about your invoice, please let us know.",
    usageCount: 678,
  },
  {
    id: "6",
    name: "Resolution Confirmation",
    category: "General",
    content: "Great news! The issue has been resolved. Please verify on your end and let us know if everything is working as expected. We are closing this ticket.",
    usageCount: 1089,
  },
];

// Ticket volume data for AreaChart (14 days)
export const ticketVolumeData: TicketVolumeData[] = [
  { date: "Dec 26", opened: 45, resolved: 42 },
  { date: "Dec 27", opened: 52, resolved: 48 },
  { date: "Dec 28", opened: 38, resolved: 45 },
  { date: "Dec 29", opened: 42, resolved: 40 },
  { date: "Dec 30", opened: 35, resolved: 38 },
  { date: "Dec 31", opened: 28, resolved: 32 },
  { date: "Jan 1", opened: 22, resolved: 25 },
  { date: "Jan 2", opened: 48, resolved: 35 },
  { date: "Jan 3", opened: 55, resolved: 52 },
  { date: "Jan 4", opened: 62, resolved: 58 },
  { date: "Jan 5", opened: 58, resolved: 55 },
  { date: "Jan 6", opened: 45, resolved: 48 },
  { date: "Jan 7", opened: 52, resolved: 50 },
  { date: "Jan 8", opened: 48, resolved: 45 },
];

// Tickets by priority for DonutChart
export const ticketsByPriority: TicketsByPriority[] = [
  { priority: "High", count: 32, percentage: 25, color: "hsl(var(--destructive))" },
  { priority: "Medium", count: 58, percentage: 46, color: "hsl(var(--warning))" },
  { priority: "Low", count: 37, percentage: 29, color: "hsl(var(--success))" },
];

// Resolution funnel data for FunnelChart
export const resolutionFunnel: ResolutionFunnel[] = [
  { stage: "New", count: 127, value: 127, percentage: 100, color: "hsl(var(--primary))" },
  { stage: "In Progress", count: 85, value: 85, percentage: 67, color: "hsl(var(--accent))" },
  { stage: "Pending", count: 42, value: 42, percentage: 33, color: "hsl(var(--warning))" },
  { stage: "Resolved", count: 892, value: 892, percentage: 100, color: "hsl(var(--success))" },
];

// Chart configs
export const ticketVolumeChartConfig = {
  opened: {
    label: "Opened",
    color: "hsl(var(--primary))",
  },
  resolved: {
    label: "Resolved",
    color: "hsl(var(--success))",
  },
};

export const priorityChartConfig = {
  count: {
    label: "Tickets",
  },
  high: {
    label: "High",
    color: "hsl(var(--destructive))",
  },
  medium: {
    label: "Medium",
    color: "hsl(var(--warning))",
  },
  low: {
    label: "Low",
    color: "hsl(var(--success))",
  },
};

// Status badge colors
export const statusColors: Record<Ticket["status"], string> = {
  open: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  "in-progress": "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  pending: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  resolved: "bg-green-500/10 text-green-500 border-green-500/20",
  closed: "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

// Priority badge colors
export const priorityColors: Record<Ticket["priority"], string> = {
  high: "bg-red-500/10 text-red-500 border-red-500/20",
  medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  low: "bg-green-500/10 text-green-500 border-green-500/20",
};

// Agent status colors
export const agentStatusColors: Record<Agent["status"], string> = {
  online: "bg-green-500",
  away: "bg-yellow-500",
  offline: "bg-gray-500",
};
