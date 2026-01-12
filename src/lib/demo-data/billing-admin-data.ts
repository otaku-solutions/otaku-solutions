// Billing Admin Dashboard Mock Data

export interface BillingMetric {
  title: string;
  value: string;
  change: number;
  isPositive: boolean;
  icon: "dollar" | "users" | "percent" | "trending";
}

export interface Subscription {
  id: string;
  customer: string;
  email: string;
  plan: "Free" | "Starter" | "Pro" | "Enterprise";
  status: "active" | "canceled" | "paused" | "trial";
  amount: number;
  startDate: string;
  nextBilling: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: string;
  amount: number;
  status: "paid" | "pending" | "overdue" | "failed";
  dueDate: string;
  paidDate: string | null;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  interval: "monthly" | "yearly";
  features: string[];
  activeCount: number;
  color: string;
}

export interface RevenueDataPoint {
  [key: string]: string | number;
  month: string;
  revenue: number;
  subscriptions: number;
}

export interface RevenueByPlan {
  plan: string;
  revenue: number;
  percentage: number;
  color: string;
}

export interface ConversionFunnelStep {
  stage: string;
  count: number;
  value: number;
  percentage: number;
  color: string;
}

// Top metrics
export const billingMetrics: BillingMetric[] = [
  { title: "Monthly Recurring Revenue", value: "$47,890", change: 12.5, isPositive: true, icon: "dollar" },
  { title: "Active Subscriptions", value: "892", change: 8.3, isPositive: true, icon: "users" },
  { title: "Churn Rate", value: "2.3%", change: -0.4, isPositive: true, icon: "percent" },
  { title: "Revenue Growth", value: "+12.5%", change: 3.2, isPositive: true, icon: "trending" },
];

// Subscriptions data
export const subscriptions: Subscription[] = [
  {
    id: "sub_001",
    customer: "Acme Corporation",
    email: "billing@acmecorp.com",
    plan: "Enterprise",
    status: "active",
    amount: 499,
    startDate: "2024-01-15",
    nextBilling: "2025-02-15",
  },
  {
    id: "sub_002",
    customer: "TechStart Inc",
    email: "admin@techstart.io",
    plan: "Pro",
    status: "active",
    amount: 79,
    startDate: "2024-03-22",
    nextBilling: "2025-02-22",
  },
  {
    id: "sub_003",
    customer: "GlobalTech Solutions",
    email: "finance@globaltech.com",
    plan: "Enterprise",
    status: "active",
    amount: 499,
    startDate: "2024-02-01",
    nextBilling: "2025-03-01",
  },
  {
    id: "sub_004",
    customer: "Startup Labs",
    email: "hello@startuplabs.co",
    plan: "Starter",
    status: "trial",
    amount: 29,
    startDate: "2025-01-01",
    nextBilling: "2025-01-15",
  },
  {
    id: "sub_005",
    customer: "Creative Agency",
    email: "team@creativeagency.com",
    plan: "Pro",
    status: "paused",
    amount: 79,
    startDate: "2024-06-10",
    nextBilling: "2025-02-10",
  },
  {
    id: "sub_006",
    customer: "DataDriven Co",
    email: "ops@datadriven.co",
    plan: "Pro",
    status: "active",
    amount: 79,
    startDate: "2024-08-15",
    nextBilling: "2025-02-15",
  },
  {
    id: "sub_007",
    customer: "Innovation Hub",
    email: "billing@innovationhub.io",
    plan: "Starter",
    status: "canceled",
    amount: 29,
    startDate: "2024-04-01",
    nextBilling: "2025-01-01",
  },
  {
    id: "sub_008",
    customer: "NextGen Systems",
    email: "accounts@nextgen.com",
    plan: "Enterprise",
    status: "active",
    amount: 499,
    startDate: "2024-05-20",
    nextBilling: "2025-02-20",
  },
];

// Invoices data
export const invoices: Invoice[] = [
  {
    id: "inv_001",
    invoiceNumber: "INV-2025-0001",
    customer: "Acme Corporation",
    amount: 499,
    status: "paid",
    dueDate: "2025-01-15",
    paidDate: "2025-01-14",
  },
  {
    id: "inv_002",
    invoiceNumber: "INV-2025-0002",
    customer: "TechStart Inc",
    amount: 79,
    status: "paid",
    dueDate: "2025-01-22",
    paidDate: "2025-01-22",
  },
  {
    id: "inv_003",
    invoiceNumber: "INV-2025-0003",
    customer: "GlobalTech Solutions",
    amount: 499,
    status: "pending",
    dueDate: "2025-02-01",
    paidDate: null,
  },
  {
    id: "inv_004",
    invoiceNumber: "INV-2025-0004",
    customer: "Creative Agency",
    amount: 79,
    status: "overdue",
    dueDate: "2025-01-10",
    paidDate: null,
  },
  {
    id: "inv_005",
    invoiceNumber: "INV-2025-0005",
    customer: "DataDriven Co",
    amount: 79,
    status: "paid",
    dueDate: "2025-01-15",
    paidDate: "2025-01-13",
  },
  {
    id: "inv_006",
    invoiceNumber: "INV-2025-0006",
    customer: "NextGen Systems",
    amount: 499,
    status: "paid",
    dueDate: "2025-01-20",
    paidDate: "2025-01-18",
  },
  {
    id: "inv_007",
    invoiceNumber: "INV-2025-0007",
    customer: "Innovation Hub",
    amount: 29,
    status: "failed",
    dueDate: "2025-01-01",
    paidDate: null,
  },
  {
    id: "inv_008",
    invoiceNumber: "INV-2025-0008",
    customer: "Startup Labs",
    amount: 29,
    status: "pending",
    dueDate: "2025-01-15",
    paidDate: null,
  },
  {
    id: "inv_009",
    invoiceNumber: "INV-2024-0156",
    customer: "Acme Corporation",
    amount: 499,
    status: "paid",
    dueDate: "2024-12-15",
    paidDate: "2024-12-14",
  },
  {
    id: "inv_010",
    invoiceNumber: "INV-2024-0157",
    customer: "TechStart Inc",
    amount: 79,
    status: "paid",
    dueDate: "2024-12-22",
    paidDate: "2024-12-20",
  },
];

// Plans data
export const plans: Plan[] = [
  {
    id: "plan_free",
    name: "Free",
    price: 0,
    interval: "monthly",
    features: ["Up to 3 users", "Basic analytics", "Email support", "1GB storage"],
    activeCount: 1245,
    color: "hsl(var(--text-muted))",
  },
  {
    id: "plan_starter",
    name: "Starter",
    price: 29,
    interval: "monthly",
    features: ["Up to 10 users", "Advanced analytics", "Priority support", "10GB storage", "API access"],
    activeCount: 456,
    color: "hsl(var(--primary))",
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: 79,
    interval: "monthly",
    features: ["Up to 50 users", "Full analytics suite", "24/7 support", "100GB storage", "API access", "Custom integrations"],
    activeCount: 312,
    color: "hsl(var(--accent))",
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    price: 499,
    interval: "monthly",
    features: ["Unlimited users", "Enterprise analytics", "Dedicated support", "Unlimited storage", "Full API access", "Custom integrations", "SLA guarantee"],
    activeCount: 124,
    color: "hsl(var(--warning))",
  },
];

// Revenue data for AreaChart (12 months)
export const revenueData: RevenueDataPoint[] = [
  { month: "Feb", revenue: 32500, subscriptions: 645 },
  { month: "Mar", revenue: 34200, subscriptions: 672 },
  { month: "Apr", revenue: 36800, subscriptions: 698 },
  { month: "May", revenue: 38100, subscriptions: 721 },
  { month: "Jun", revenue: 39500, subscriptions: 748 },
  { month: "Jul", revenue: 41200, subscriptions: 779 },
  { month: "Aug", revenue: 42800, subscriptions: 805 },
  { month: "Sep", revenue: 44100, subscriptions: 832 },
  { month: "Oct", revenue: 45300, subscriptions: 851 },
  { month: "Nov", revenue: 46200, subscriptions: 869 },
  { month: "Dec", revenue: 47100, subscriptions: 881 },
  { month: "Jan", revenue: 47890, subscriptions: 892 },
];

// Revenue by plan for DonutChart
export const revenueByPlan: RevenueByPlan[] = [
  { plan: "Enterprise", revenue: 61876, percentage: 52, color: "hsl(var(--warning))" },
  { plan: "Pro", revenue: 24648, percentage: 21, color: "hsl(var(--accent))" },
  { plan: "Starter", revenue: 13224, percentage: 11, color: "hsl(var(--primary))" },
  { plan: "Free", revenue: 0, percentage: 0, color: "hsl(var(--text-muted))" },
];

// Conversion funnel for FunnelChart
export const conversionFunnel: ConversionFunnelStep[] = [
  { stage: "Trial Started", count: 1250, value: 1250, percentage: 100, color: "hsl(var(--text-muted))" },
  { stage: "Trial Active", count: 875, value: 875, percentage: 70, color: "hsl(var(--primary))" },
  { stage: "Converted to Paid", count: 456, value: 456, percentage: 36, color: "hsl(var(--accent))" },
  { stage: "Upgraded Plan", count: 189, value: 189, percentage: 15, color: "hsl(var(--success))" },
];

// Chart configs
export const revenueChartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--primary))",
  },
  subscriptions: {
    label: "Subscriptions",
    color: "hsl(var(--accent))",
  },
};

export const planChartConfig = {
  enterprise: {
    label: "Enterprise",
    color: "hsl(var(--warning))",
  },
  pro: {
    label: "Pro",
    color: "hsl(var(--accent))",
  },
  starter: {
    label: "Starter",
    color: "hsl(var(--primary))",
  },
  free: {
    label: "Free",
    color: "hsl(var(--text-muted))",
  },
};

// Status badge colors
export const subscriptionStatusColors: Record<Subscription["status"], string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  canceled: "bg-red-500/10 text-red-500 border-red-500/20",
  paused: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  trial: "bg-blue-500/10 text-blue-500 border-blue-500/20",
};

export const invoiceStatusColors: Record<Invoice["status"], string> = {
  paid: "bg-green-500/10 text-green-500 border-green-500/20",
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  overdue: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  failed: "bg-red-500/10 text-red-500 border-red-500/20",
};

// Plan badge colors
export const planColors: Record<Subscription["plan"], string> = {
  Free: "bg-slate-500/10 text-slate-500 border-slate-500/20",
  Starter: "bg-primary/10 text-primary border-primary/20",
  Pro: "bg-accent/10 text-accent border-accent/20",
  Enterprise: "bg-amber-500/10 text-amber-500 border-amber-500/20",
};
