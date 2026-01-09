// Dashboard Variant Configurations

import type { Metric, ChartDataPoint, ActivityEvent } from "./dashboard";
import { mockMetrics, mockActivityEvents, generateChartData } from "./dashboard";

export type DashboardVariant = "general" | "voice-agent" | "content-management";

export interface DashboardVariantConfig {
  id: DashboardVariant;
  label: string;
  description: string;
  metrics: Metric[];
  activityEvents: ActivityEvent[];
  chartConfig: {
    title: string;
    yAxisFormatter: (value: number) => string;
  };
  generateChartData: (days: number) => ChartDataPoint[];
}

// Voice Agent Dashboard Metrics
const voiceAgentMetrics: Metric[] = [
  {
    id: "calls-handled",
    label: "Calls Handled",
    value: 1847,
    previousValue: 1652,
    trend: 11.8,
    format: "number",
  },
  {
    id: "avg-duration",
    label: "Avg Duration",
    value: 4.2,
    previousValue: 5.1,
    trend: -17.6,
    unit: "min",
    format: "number",
  },
  {
    id: "sentiment-score",
    label: "Sentiment Score",
    value: 87,
    previousValue: 82,
    trend: 6.1,
    unit: "%",
    format: "number",
  },
  {
    id: "escalation-rate",
    label: "Escalation Rate",
    value: 8.3,
    previousValue: 12.1,
    trend: -31.4,
    unit: "%",
    format: "number",
  },
];

// Voice Agent Activity Events
const voiceAgentEvents: ActivityEvent[] = [
  {
    id: "v1",
    type: "agent",
    title: "Appointment Scheduled",
    description: "Call #4521 - Booked dental checkup for Tuesday",
    timestamp: new Date(Date.now() - 3 * 60 * 1000),
    status: "success",
  },
  {
    id: "v2",
    type: "alert",
    title: "High Wait Time",
    description: "Queue wait time exceeds 2 minutes",
    timestamp: new Date(Date.now() - 7 * 60 * 1000),
    status: "pending",
  },
  {
    id: "v3",
    type: "automation",
    title: "Call Transferred",
    description: "Call #4518 escalated to human agent",
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    status: "success",
  },
  {
    id: "v4",
    type: "agent",
    title: "Lead Qualified",
    description: "Call #4515 - Hot lead identified, sent to CRM",
    timestamp: new Date(Date.now() - 18 * 60 * 1000),
    status: "success",
  },
  {
    id: "v5",
    type: "integration",
    title: "CRM Sync Complete",
    description: "42 call records synced to Salesforce",
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    status: "success",
  },
  {
    id: "v6",
    type: "alert",
    title: "Negative Sentiment",
    description: "Call #4512 flagged for review",
    timestamp: new Date(Date.now() - 40 * 60 * 1000),
    status: "error",
  },
];

// Content Management Dashboard Metrics
const contentManagementMetrics: Metric[] = [
  {
    id: "posts-published",
    label: "Posts Published",
    value: 47,
    previousValue: 38,
    trend: 23.7,
    format: "number",
  },
  {
    id: "engagement-rate",
    label: "Engagement Rate",
    value: 4.8,
    previousValue: 3.9,
    trend: 23.1,
    unit: "%",
    format: "number",
  },
  {
    id: "scheduled-content",
    label: "Scheduled Posts",
    value: 23,
    previousValue: 18,
    trend: 27.8,
    format: "number",
  },
  {
    id: "storage-used",
    label: "Storage Used",
    value: 67,
    previousValue: 52,
    trend: 28.8,
    unit: "%",
    format: "number",
  },
];

// Content Management Activity Events
const contentManagementEvents: ActivityEvent[] = [
  {
    id: "c1",
    type: "automation",
    title: "Blog Post Published",
    description: '"10 Tips for Remote Work" went live',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    status: "success",
  },
  {
    id: "c2",
    type: "integration",
    title: "Social Sync Complete",
    description: "Cross-posted to Twitter, LinkedIn, Facebook",
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    status: "success",
  },
  {
    id: "c3",
    type: "agent",
    title: "AI Content Generated",
    description: "Created 3 article drafts for review",
    timestamp: new Date(Date.now() - 20 * 60 * 1000),
    status: "success",
  },
  {
    id: "c4",
    type: "automation",
    title: "Newsletter Scheduled",
    description: "Weekly digest set for Monday 9 AM",
    timestamp: new Date(Date.now() - 35 * 60 * 1000),
    status: "success",
  },
  {
    id: "c5",
    type: "alert",
    title: "Image Optimization",
    description: "5 images exceed recommended size",
    timestamp: new Date(Date.now() - 50 * 60 * 1000),
    status: "pending",
  },
  {
    id: "c6",
    type: "integration",
    title: "Analytics Updated",
    description: "Imported last 7 days of engagement data",
    timestamp: new Date(Date.now() - 65 * 60 * 1000),
    status: "success",
  },
];

// Generate voice-specific chart data (call volume)
function generateVoiceChartData(days: number): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Call volume with daily patterns
    const baseValue = 150 + (days - i) * 10;
    const variance = Math.random() * 50 - 25;

    data.push({
      name: date.toLocaleDateString("en-US", { weekday: "short" }),
      value: Math.round(baseValue + variance),
      timestamp: date,
    });
  }

  return data;
}

// Generate content-specific chart data (engagement)
function generateContentChartData(days: number): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    // Engagement data with growth trend
    const baseValue = 3000 + (days - i) * 200;
    const variance = Math.random() * 800 - 400;

    data.push({
      name: date.toLocaleDateString("en-US", { weekday: "short" }),
      value: Math.round(baseValue + variance),
      timestamp: date,
    });
  }

  return data;
}

// All variant configurations
export const dashboardVariants: Record<DashboardVariant, DashboardVariantConfig> = {
  general: {
    id: "general",
    label: "Overview",
    description: "General analytics and automation metrics",
    metrics: mockMetrics,
    activityEvents: mockActivityEvents,
    chartConfig: {
      title: "Performance",
      yAxisFormatter: (value) => `${(value / 1000).toFixed(1)}k`,
    },
    generateChartData: generateChartData,
  },
  "voice-agent": {
    id: "voice-agent",
    label: "Voice Agent",
    description: "Real-time metrics for voice AI operations",
    metrics: voiceAgentMetrics,
    activityEvents: voiceAgentEvents,
    chartConfig: {
      title: "Call Volume",
      yAxisFormatter: (value) => `${value}`,
    },
    generateChartData: generateVoiceChartData,
  },
  "content-management": {
    id: "content-management",
    label: "Content Hub",
    description: "Content operations and engagement metrics",
    metrics: contentManagementMetrics,
    activityEvents: contentManagementEvents,
    chartConfig: {
      title: "Engagement",
      yAxisFormatter: (value) => `${(value / 1000).toFixed(1)}k`,
    },
    generateChartData: generateContentChartData,
  },
};

// Helper to get variant config
export function getVariantConfig(variant: DashboardVariant): DashboardVariantConfig {
  return dashboardVariants[variant];
}
