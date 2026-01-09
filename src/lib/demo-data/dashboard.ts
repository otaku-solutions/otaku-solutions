// Dashboard Demo Data

export interface Metric {
  id: string;
  label: string;
  value: number;
  previousValue: number;
  trend: number; // percentage change
  unit?: string;
  prefix?: string;
  format?: "number" | "currency" | "percentage";
}

export interface ChartDataPoint {
  name: string;
  value: number;
  timestamp: Date;
}

export interface ActivityEvent {
  id: string;
  type: "automation" | "agent" | "integration" | "alert";
  title: string;
  description: string;
  timestamp: Date;
  status: "success" | "pending" | "error";
}

// Mock KPI metrics
export const mockMetrics: Metric[] = [
  {
    id: "revenue",
    label: "Revenue Saved",
    value: 42500,
    previousValue: 38000,
    trend: 11.8,
    prefix: "$",
    format: "currency",
  },
  {
    id: "users",
    label: "Active Users",
    value: 1247,
    previousValue: 1156,
    trend: 7.9,
    format: "number",
  },
  {
    id: "automation",
    label: "Tasks Automated",
    value: 3892,
    previousValue: 2905,
    trend: 34.0,
    format: "number",
  },
  {
    id: "savings",
    label: "Hours Saved",
    value: 156,
    previousValue: 128,
    trend: 21.9,
    format: "number",
  },
];

// Generate chart data for the last 7 days
export function generateChartData(days: number = 7): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Generate somewhat realistic looking data with upward trend
    const baseValue = 2000 + (days - i) * 150;
    const variance = Math.random() * 400 - 200;

    data.push({
      name: date.toLocaleDateString("en-US", { weekday: "short" }),
      value: Math.round(baseValue + variance),
      timestamp: date,
    });
  }

  return data;
}

// Mock activity events
export const mockActivityEvents: ActivityEvent[] = [
  {
    id: "1",
    type: "automation",
    title: "Lead Qualification Flow",
    description: "Processed 45 new leads from HubSpot",
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    status: "success",
  },
  {
    id: "2",
    type: "agent",
    title: "Voice Agent Call",
    description: "Completed appointment scheduling call",
    timestamp: new Date(Date.now() - 8 * 60 * 1000),
    status: "success",
  },
  {
    id: "3",
    type: "integration",
    title: "Supabase Sync",
    description: "Synced 128 records to database",
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    status: "success",
  },
  {
    id: "4",
    type: "automation",
    title: "Email Campaign",
    description: "Sent follow-up sequence to 234 contacts",
    timestamp: new Date(Date.now() - 32 * 60 * 1000),
    status: "success",
  },
  {
    id: "5",
    type: "alert",
    title: "Rate Limit Warning",
    description: "OpenAI API approaching rate limit",
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    status: "pending",
  },
  {
    id: "6",
    type: "agent",
    title: "Chat Agent Session",
    description: "Resolved 12 support inquiries",
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    status: "success",
  },
];

// Utility to format relative time
export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString();
}

// Simulate metric updates for real-time effect
export function simulateMetricUpdate(metric: Metric): Metric {
  const variance = (Math.random() - 0.5) * 0.02; // ±1% change
  const newValue = Math.round(metric.value * (1 + variance));

  return {
    ...metric,
    previousValue: metric.value,
    value: newValue,
    trend: ((newValue - metric.previousValue) / metric.previousValue) * 100,
  };
}
