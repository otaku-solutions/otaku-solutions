"use client";

import { Activity, TrendingUp, Users, Zap, CheckCircle2, AlertCircle } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";

// Overview metrics
const overviewMetrics = [
  { title: "Total Revenue", value: "$48.2K", change: 12.5, isPositive: true },
  { title: "Active Users", value: "2,847", change: 8.3, isPositive: true },
  { title: "Automations Run", value: "12,459", change: 23.1, isPositive: true },
  { title: "Success Rate", value: "98.5%", change: 2.1, isPositive: true },
];

// Performance data for chart
const performanceData = [
  { date: "Mon", value: 2400, automations: 1800 },
  { date: "Tue", value: 1398, automations: 2100 },
  { date: "Wed", value: 9800, automations: 2400 },
  { date: "Thu", value: 3908, automations: 2800 },
  { date: "Fri", value: 4800, automations: 3200 },
  { date: "Sat", value: 3800, automations: 2900 },
  { date: "Sun", value: 4300, automations: 2600 },
];

const chartConfig = {
  value: { label: "Revenue", color: "hsl(var(--primary))" },
  automations: { label: "Automations", color: "hsl(var(--accent))" } };

// Activity feed (reduced for compact view)
const recentActivity = [
  { id: 1, type: "success", title: "Workflow Completed", description: "Lead nurture campaign finished", time: "2 min ago" },
  { id: 2, type: "info", title: "New Integration", description: "Slack connected successfully", time: "15 min ago" },
  { id: 3, type: "success", title: "Data Synced", description: "CRM records updated (1,234 contacts)", time: "32 min ago" },
];

// Quick stats for sidebar
const quickStats = [
  { label: "Uptime", value: 99.9, suffix: "%" },
  { label: "API Health", value: 100, suffix: "%" },
  { label: "Queue", value: 12, suffix: " tasks" },
];

export function OverviewDashboardView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {overviewMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={index === 0 ? TrendingUp : index === 1 ? Users : index === 2 ? Zap : Activity}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive }}
              variant={index === 0 ? "primary" : index === 2 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Performance Chart */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <AreaChartWidget
            data={performanceData}
            config={chartConfig}
            dataKeys={["value", "automations"]}
            xAxisKey="date"
            title="Weekly Performance"
            description="Revenue and automation activity over the past week"
          />
        </div>

        {/* System Status */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">System Status</h3>
          <div className="space-y-3">
            {quickStats.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">{stat.label}</span>
                  <span className="text-text-primary font-medium">
                    {stat.value}{stat.suffix}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className="h-full rounded-full bg-success transition-all"
                    style={{ width: `${Math.min(stat.value, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 p-2 rounded-lg bg-success/10 border border-success/20">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">All Systems Operational</span>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Feed and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Activity Feed */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-surface-light">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === "success" ? "bg-success/10" :
                  activity.type === "warning" ? "bg-yellow-500/10" :
                  "bg-primary/10"
                }`}>
                  {activity.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : activity.type === "warning" ? (
                    <AlertCircle className="w-4 h-4 text-yellow-500" />
                  ) : (
                    <Activity className="w-4 h-4 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{activity.title}</p>
                  <p className="text-xs text-text-muted">{activity.description}</p>
                </div>
                <span className="text-xs text-text-muted">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <div className="p-3 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-2">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full p-2 rounded-lg bg-primary/10 border border-primary/20 text-left hover:bg-primary/20 transition-colors">
                <span className="text-sm font-medium text-primary">Create Automation</span>
              </button>
              <button className="w-full p-2 rounded-lg bg-accent/10 border border-accent/20 text-left hover:bg-accent/20 transition-colors">
                <span className="text-sm font-medium text-accent">Add Integration</span>
              </button>
              <button className="w-full p-2 rounded-lg bg-surface-light border border-border text-left hover:bg-surface transition-colors">
                <span className="text-sm font-medium text-text-primary">View Reports</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
