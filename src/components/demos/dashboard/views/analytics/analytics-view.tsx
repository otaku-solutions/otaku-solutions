"use client";

import { TrendingUp, TrendingDown, Eye, MousePointer, Timer, ArrowUpRight } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DataTableWidget } from "../../widgets/data-table-widget";

// Mock data for Analytics view
const analyticsStats = [
  { title: "Page Views", value: "156.8K", change: 12.5, isPositive: true },
  { title: "Unique Visitors", value: "42.3K", change: 8.2, isPositive: true },
  { title: "Bounce Rate", value: "32.4%", change: -5.1, isPositive: true },
  { title: "Avg. Session", value: "4m 32s", change: 15.3, isPositive: true },
];

const statIcons = [Eye, MousePointer, ArrowUpRight, Timer];

const pageViewsData = [
  { date: "Mon", views: 12400, sessions: 8200 },
  { date: "Tue", views: 14200, sessions: 9100 },
  { date: "Wed", views: 15800, sessions: 10200 },
  { date: "Thu", views: 13600, sessions: 8800 },
  { date: "Fri", views: 16200, sessions: 11400 },
  { date: "Sat", views: 11800, sessions: 7600 },
  { date: "Sun", views: 10400, sessions: 6800 },
];

const pageViewsConfig = {
  views: { label: "Page Views", color: "hsl(var(--primary))" },
  sessions: { label: "Sessions", color: "hsl(var(--accent))" },
};

interface TopPage {
  id: string;
  page: string;
  views: number;
  avgTime: string;
  bounceRate: string;
}

const topPages: TopPage[] = [
  { id: "1", page: "/home", views: 45200, avgTime: "3m 24s", bounceRate: "28%" },
  { id: "2", page: "/products", views: 32100, avgTime: "4m 12s", bounceRate: "22%" },
  { id: "3", page: "/about", views: 18600, avgTime: "2m 45s", bounceRate: "35%" },
  { id: "4", page: "/blog", views: 15400, avgTime: "5m 32s", bounceRate: "18%" },
  { id: "5", page: "/contact", views: 12300, avgTime: "1m 58s", bounceRate: "42%" },
  { id: "6", page: "/pricing", views: 11200, avgTime: "3m 45s", bounceRate: "25%" },
];

const pageColumns = [
  {
    key: "page" as const,
    label: "Page",
    render: (item: TopPage) => (
      <span className="font-medium text-primary">{item.page}</span>
    ),
  },
  {
    key: "views" as const,
    label: "Views",
    className: "text-right",
    render: (item: TopPage) => (
      <span className="text-text-primary">{item.views.toLocaleString()}</span>
    ),
  },
  {
    key: "avgTime" as const,
    label: "Avg. Time",
    render: (item: TopPage) => (
      <span className="text-text-muted">{item.avgTime}</span>
    ),
  },
  {
    key: "bounceRate" as const,
    label: "Bounce Rate",
    render: (item: TopPage) => (
      <span className="text-text-muted">{item.bounceRate}</span>
    ),
  },
];

export function AnalyticsAnalyticsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={statIcons[index]}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 1 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Page Views Chart */}
      <div className="animate-item opacity-0">
        <AreaChartWidget
          data={pageViewsData}
          config={pageViewsConfig}
          dataKeys={["views", "sessions"]}
          xAxisKey="date"
          title="Page Views & Sessions"
          description="Daily traffic breakdown for the last 7 days"
        />
      </div>

      {/* Top Pages Table */}
      <div className="animate-item opacity-0">
        <DataTableWidget
          data={topPages}
          columns={pageColumns}
          title="Top Pages"
          description="Most visited pages on your website"
        />
      </div>

      {/* Real-time Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-sm text-text-muted">Active Now</span>
          </div>
          <p className="text-3xl font-bold text-text-primary">247</p>
          <p className="text-xs text-text-muted mt-1">Users on site</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-sm text-text-muted">Peak Today</span>
          </div>
          <p className="text-3xl font-bold text-text-primary">1,284</p>
          <p className="text-xs text-text-muted mt-1">At 2:30 PM</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-destructive" />
            <span className="text-sm text-text-muted">Low Today</span>
          </div>
          <p className="text-3xl font-bold text-text-primary">89</p>
          <p className="text-xs text-text-muted mt-1">At 4:00 AM</p>
        </div>
      </div>
    </div>
  );
}
