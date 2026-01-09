"use client";

import { BarChart3, Users, Globe, Clock, MousePointer } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Analytics stats
const analyticsStats = [
  { title: "Total Views", value: "248.5K", change: 18.2, isPositive: true },
  { title: "Unique Visitors", value: "42.3K", change: 12.5, isPositive: true },
  { title: "Avg. Session", value: "4m 32s", change: 5.8, isPositive: true },
  { title: "Bounce Rate", value: "32.4%", change: -3.2, isPositive: true },
];

// Traffic over time
const trafficData = [
  { date: "Jan", views: 18500, visitors: 4200 },
  { date: "Feb", views: 22400, visitors: 5100 },
  { date: "Mar", views: 28900, visitors: 6800 },
  { date: "Apr", views: 32100, visitors: 7500 },
  { date: "May", views: 38700, visitors: 8900 },
  { date: "Jun", views: 45200, visitors: 10200 },
];

const trafficConfig = {
  views: { label: "Page Views", color: "hsl(var(--primary))" },
  visitors: { label: "Visitors", color: "hsl(var(--accent))" } };

// Traffic sources (reduced for compact view)
const sourceData = [
  { source: "Organic", visits: 18420, percentage: 42 },
  { source: "Direct", visits: 12560, percentage: 28 },
  { source: "Referral", visits: 6780, percentage: 15 },
];

// Device breakdown
const deviceData = [
  { name: "Desktop", value: 58, color: "hsl(var(--primary))" },
  { name: "Mobile", value: 35, color: "hsl(var(--accent))" },
  { name: "Tablet", value: 7, color: "hsl(var(--success))" },
];

const deviceConfig = {
  Desktop: { label: "Desktop", color: "hsl(var(--primary))" },
  Mobile: { label: "Mobile", color: "hsl(var(--accent))" },
  Tablet: { label: "Tablet", color: "hsl(var(--success))" } };

// Page performance (reduced for compact view)
const topPages = [
  { path: "/", title: "Homepage", views: 45230, avgTime: "2:34", bounce: "28%" },
  { path: "/products", title: "Products", views: 32150, avgTime: "3:45", bounce: "35%" },
  { path: "/pricing", title: "Pricing", views: 28900, avgTime: "2:12", bounce: "42%" },
];

// Real-time visitors
const realtimeData = [
  { time: "Now", visitors: 127 },
  { time: "1m", visitors: 134 },
  { time: "2m", visitors: 118 },
  { time: "3m", visitors: 142 },
  { time: "4m", visitors: 156 },
  { time: "5m", visitors: 138 },
];

const realtimeConfig = {
  visitors: { label: "Active Visitors", color: "hsl(var(--success))" } };

export function OverviewAnalyticsView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {analyticsStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? BarChart3 : index === 1 ? Users : index === 2 ? Clock : MousePointer}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 1 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Traffic Chart */}
      <div className="animate-item opacity-0">
        <AreaChartWidget
          data={trafficData}
          config={trafficConfig}
          dataKeys={["views", "visitors"]}
          xAxisKey="date"
          title="Traffic Overview"
          description="Page views and unique visitors over the past 6 months"
        />
      </div>

      {/* Sources and Devices */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Traffic Sources */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Traffic Sources</h3>
          <div className="space-y-3">
            {sourceData.map((source) => (
              <div key={source.source} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-text-muted" />
                    <span className="text-sm font-medium text-text-primary">{source.source}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-text-muted">{source.visits.toLocaleString()} visits</span>
                    <span className="text-sm font-medium text-text-primary w-12 text-right">{source.percentage}%</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Breakdown */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={deviceData}
            config={deviceConfig}
            title="Devices"
            description="Visitor device breakdown"
            centerValue="42K"
            centerLabel="Visitors"
          />
        </div>
      </div>

      {/* Real-time and Top Pages */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Real-time Visitors */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <BarChartWidget
            data={realtimeData}
            config={realtimeConfig}
            dataKeys={["visitors"]}
            xAxisKey="time"
            title="Real-time Visitors"
            description="Active users right now"
          />
        </div>

        {/* Top Pages */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Top Pages</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-sm font-medium text-text-muted">Page</th>
                  <th className="text-right py-2 px-3 text-sm font-medium text-text-muted">Views</th>
                  <th className="text-right py-2 px-3 text-sm font-medium text-text-muted">Avg. Time</th>
                  <th className="text-right py-2 px-3 text-sm font-medium text-text-muted">Bounce</th>
                </tr>
              </thead>
              <tbody>
                {topPages.map((page) => (
                  <tr key={page.path} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                    <td className="py-3 px-3">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{page.title}</p>
                        <p className="text-xs text-text-muted">{page.path}</p>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-sm text-text-primary">{page.views.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-sm text-text-muted">{page.avgTime}</span>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <span className="text-sm text-text-muted">{page.bounce}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
