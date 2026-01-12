// System Settings Admin Dashboard Mock Data

export interface SettingsMetric {
  title: string;
  value: string | number;
  change?: number;
  isPositive?: boolean;
  icon: "integrations" | "api" | "webhooks" | "uptime";
}

export interface Integration {
  id: string;
  name: string;
  icon: "slack" | "github" | "zapier" | "stripe" | "hubspot" | "salesforce";
  status: "connected" | "disconnected" | "error";
  lastSync: string;
  description: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string; // masked
  createdAt: string;
  lastUsed: string;
  status: "active" | "revoked";
}

export interface Webhook {
  id: string;
  url: string;
  events: string[];
  status: "active" | "inactive";
  lastTriggered: string;
  successRate: number;
}

export interface ApiUsagePoint {
  [key: string]: string | number;
  hour: string;
  requests: number;
  errors: number;
}

export interface SystemHealthItem {
  service: string;
  status: "operational" | "degraded" | "outage";
  uptime: number;
  latency: number;
}

// Top metrics
export const settingsMetrics: SettingsMetric[] = [
  { title: "Active Integrations", value: "12", change: 2, isPositive: true, icon: "integrations" },
  { title: "API Calls (24h)", value: "45,230", change: 8.5, isPositive: true, icon: "api" },
  { title: "Webhook Events", value: "1,847", change: 12.3, isPositive: true, icon: "webhooks" },
  { title: "System Uptime", value: "99.9%", icon: "uptime" },
];

// Integrations
export const integrations: Integration[] = [
  {
    id: "int-1",
    name: "Slack",
    icon: "slack",
    status: "connected",
    lastSync: "2 minutes ago",
    description: "Team notifications and alerts",
  },
  {
    id: "int-2",
    name: "GitHub",
    icon: "github",
    status: "connected",
    lastSync: "5 minutes ago",
    description: "Repository and CI/CD integration",
  },
  {
    id: "int-3",
    name: "Zapier",
    icon: "zapier",
    status: "connected",
    lastSync: "15 minutes ago",
    description: "Workflow automation",
  },
  {
    id: "int-4",
    name: "Stripe",
    icon: "stripe",
    status: "connected",
    lastSync: "1 hour ago",
    description: "Payment processing",
  },
  {
    id: "int-5",
    name: "HubSpot",
    icon: "hubspot",
    status: "error",
    lastSync: "Failed 3 hours ago",
    description: "CRM and marketing automation",
  },
  {
    id: "int-6",
    name: "Salesforce",
    icon: "salesforce",
    status: "disconnected",
    lastSync: "Never connected",
    description: "Enterprise CRM platform",
  },
];

// API Keys
export const apiKeys: ApiKey[] = [
  {
    id: "key-1",
    name: "Production API Key",
    key: "sk_live_****************************7f2e",
    createdAt: "Jan 15, 2024",
    lastUsed: "Just now",
    status: "active",
  },
  {
    id: "key-2",
    name: "Development API Key",
    key: "sk_test_****************************3a1b",
    createdAt: "Dec 8, 2023",
    lastUsed: "5 minutes ago",
    status: "active",
  },
  {
    id: "key-3",
    name: "Mobile App Key",
    key: "sk_live_****************************9c4d",
    createdAt: "Nov 22, 2023",
    lastUsed: "2 hours ago",
    status: "active",
  },
  {
    id: "key-4",
    name: "Legacy Integration Key",
    key: "sk_live_****************************5e8f",
    createdAt: "Aug 10, 2023",
    lastUsed: "30 days ago",
    status: "revoked",
  },
  {
    id: "key-5",
    name: "Partner Access Key",
    key: "sk_live_****************************2b7a",
    createdAt: "Oct 5, 2023",
    lastUsed: "1 week ago",
    status: "active",
  },
];

// Webhooks
export const webhooks: Webhook[] = [
  {
    id: "wh-1",
    url: "https://api.example.com/webhooks/orders",
    events: ["order.created", "order.updated", "order.completed"],
    status: "active",
    lastTriggered: "2 minutes ago",
    successRate: 99.8,
  },
  {
    id: "wh-2",
    url: "https://api.example.com/webhooks/users",
    events: ["user.created", "user.updated"],
    status: "active",
    lastTriggered: "15 minutes ago",
    successRate: 100,
  },
  {
    id: "wh-3",
    url: "https://api.example.com/webhooks/payments",
    events: ["payment.succeeded", "payment.failed", "refund.created"],
    status: "active",
    lastTriggered: "1 hour ago",
    successRate: 97.5,
  },
  {
    id: "wh-4",
    url: "https://legacy.example.com/callback",
    events: ["invoice.created"],
    status: "inactive",
    lastTriggered: "30 days ago",
    successRate: 85.2,
  },
];

// API Usage Data (24 hours)
export const apiUsageData: ApiUsagePoint[] = [
  { hour: "00:00", requests: 1245, errors: 12 },
  { hour: "01:00", requests: 892, errors: 8 },
  { hour: "02:00", requests: 654, errors: 5 },
  { hour: "03:00", requests: 423, errors: 3 },
  { hour: "04:00", requests: 312, errors: 2 },
  { hour: "05:00", requests: 456, errors: 4 },
  { hour: "06:00", requests: 789, errors: 7 },
  { hour: "07:00", requests: 1567, errors: 15 },
  { hour: "08:00", requests: 2345, errors: 23 },
  { hour: "09:00", requests: 3456, errors: 34 },
  { hour: "10:00", requests: 4123, errors: 41 },
  { hour: "11:00", requests: 4567, errors: 45 },
  { hour: "12:00", requests: 4234, errors: 42 },
  { hour: "13:00", requests: 3987, errors: 39 },
  { hour: "14:00", requests: 4123, errors: 41 },
  { hour: "15:00", requests: 4567, errors: 45 },
  { hour: "16:00", requests: 4890, errors: 48 },
  { hour: "17:00", requests: 4234, errors: 42 },
  { hour: "18:00", requests: 3456, errors: 34 },
  { hour: "19:00", requests: 2789, errors: 27 },
  { hour: "20:00", requests: 2345, errors: 23 },
  { hour: "21:00", requests: 1987, errors: 19 },
  { hour: "22:00", requests: 1654, errors: 16 },
  { hour: "23:00", requests: 1432, errors: 14 },
];

// System Health
export const systemHealth: SystemHealthItem[] = [
  { service: "API Gateway", status: "operational", uptime: 99.99, latency: 45 },
  { service: "Database", status: "operational", uptime: 99.95, latency: 12 },
  { service: "Authentication", status: "operational", uptime: 99.99, latency: 28 },
  { service: "File Storage", status: "degraded", uptime: 98.5, latency: 156 },
  { service: "Email Service", status: "operational", uptime: 99.8, latency: 234 },
  { service: "Background Jobs", status: "operational", uptime: 99.7, latency: 89 },
];

// Chart config
export const apiUsageChartConfig = {
  requests: {
    label: "Requests",
    color: "hsl(var(--primary))",
  },
  errors: {
    label: "Errors",
    color: "hsl(var(--destructive))",
  },
};

// Status badge colors
export const integrationStatusColors: Record<Integration["status"], string> = {
  connected: "bg-green-500/10 text-green-500 border-green-500/20",
  disconnected: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  error: "bg-red-500/10 text-red-500 border-red-500/20",
};

export const apiKeyStatusColors: Record<ApiKey["status"], string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  revoked: "bg-red-500/10 text-red-500 border-red-500/20",
};

export const webhookStatusColors: Record<Webhook["status"], string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  inactive: "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

export const systemHealthStatusColors: Record<SystemHealthItem["status"], string> = {
  operational: "bg-green-500/10 text-green-500 border-green-500/20",
  degraded: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  outage: "bg-red-500/10 text-red-500 border-red-500/20",
};
