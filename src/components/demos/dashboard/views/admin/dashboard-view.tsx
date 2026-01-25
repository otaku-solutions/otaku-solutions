"use client";

import { Users, Activity, Phone, DollarSign } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

const metrics = [
  { title: "Total Users", value: "12,847", change: 12.5, isPositive: true },
  { title: "Active Sessions", value: "1,234", change: 8.3, isPositive: true },
  { title: "Voice Calls Today", value: "2,156", change: 15.2, isPositive: true },
  { title: "Revenue (MTD)", value: "$48.2K", change: 22.1, isPositive: true },
];

const activityData = [
  { time: "00:00", users: 234, calls: 45 },
  { time: "04:00", users: 189, calls: 32 },
  { time: "08:00", users: 456, calls: 89 },
  { time: "12:00", users: 678, calls: 156 },
  { time: "16:00", users: 834, calls: 189 },
  { time: "20:00", users: 567, calls: 134 },
];

const activityConfig = {
  users: { label: "Active Users", color: "var(--primary)" },
  calls: { label: "Voice Calls", color: "var(--accent)" },
};

const userDistribution = [
  { name: "Free", value: 65, color: "var(--primary)" },
  { name: "Pro", value: 25, color: "var(--accent)" },
  { name: "Enterprise", value: 10, color: "var(--success)" },
];

const userDistributionConfig = {
  Free: { label: "Free", color: "var(--primary)" },
  Pro: { label: "Pro", color: "var(--accent)" },
  Enterprise: { label: "Enterprise", color: "var(--success)" },
};

const recentActivity = [
  { action: "New user signup", user: "john@example.com", time: "2 min ago" },
  { action: "Voice call completed", user: "sarah@company.com", time: "5 min ago" },
  { action: "Subscription upgraded", user: "mike@startup.io", time: "12 min ago" },
  { action: "New user signup", user: "emily@org.com", time: "18 min ago" },
];

export function AdminDashboardView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {metrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={index === 0 ? Users : index === 1 ? Activity : index === 2 ? Phone : DollarSign}
              trend={{ value: metric.change, isPositive: metric.isPositive }}
              variant={index === 0 ? "primary" : index === 2 ? "accent" : index === 3 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <AreaChartWidget
            data={activityData}
            config={activityConfig}
            dataKeys={["users", "calls"]}
            xAxisKey="time"
            title="Platform Activity"
            description="User activity and voice calls over 24 hours"
          />
        </div>
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={userDistribution}
            config={userDistributionConfig}
            title="User Distribution"
            description="By subscription tier"
            centerValue="12.8K"
            centerLabel="Total"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="animate-item opacity-0 p-3 rounded-xl bg-surface border border-border">
        <h3 className="font-semibold text-text-primary mb-3">Recent Activity</h3>
        <div className="space-y-2">
          {recentActivity.map((activity, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <p className="text-sm text-text-primary">{activity.action}</p>
                <p className="text-xs text-text-muted">{activity.user}</p>
              </div>
              <span className="text-xs text-text-muted">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
