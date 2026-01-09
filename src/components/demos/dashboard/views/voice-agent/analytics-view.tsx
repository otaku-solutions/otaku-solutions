"use client";

import { BarChart3, TrendingUp, Clock, Smile, Phone, Users, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Analytics stats
const analyticsStats = [
  { title: "Total Calls (Week)", value: "12,847", change: 18.5, isPositive: true },
  { title: "Avg Handle Time", value: "4:12", change: -12.3, isPositive: true },
  { title: "CSAT Score", value: "4.6/5", change: 8.2, isPositive: true },
  { title: "Cost Savings", value: "$45.2K", change: 23.1, isPositive: true },
];

// Weekly trend
const weeklyTrend = [
  { day: "Mon", calls: 1847, handled: 1789, satisfaction: 92 },
  { day: "Tue", calls: 2134, handled: 2067, satisfaction: 94 },
  { day: "Wed", calls: 1956, handled: 1898, satisfaction: 91 },
  { day: "Thu", calls: 2245, handled: 2178, satisfaction: 95 },
  { day: "Fri", calls: 2456, handled: 2389, satisfaction: 93 },
  { day: "Sat", calls: 1234, handled: 1198, satisfaction: 96 },
  { day: "Sun", calls: 975, handled: 945, satisfaction: 94 },
];

const trendConfig = {
  calls: { label: "Total Calls", color: "hsl(var(--primary))" },
  handled: { label: "Handled", color: "hsl(var(--success))" },
};

// Call reasons
const callReasons = [
  { reason: "Support", calls: 4521 },
  { reason: "Appointments", calls: 3245 },
  { reason: "Billing", calls: 2134 },
  { reason: "Sales", calls: 1876 },
  { reason: "Returns", calls: 1071 },
];

const reasonsConfig = {
  calls: { label: "Calls", color: "hsl(var(--accent))" },
};

// Resolution breakdown
const resolutionData = [
  { name: "First Call", value: 78, color: "hsl(var(--success))" },
  { name: "Escalated", value: 14, color: "hsl(var(--warning))" },
  { name: "Callback", value: 8, color: "hsl(var(--primary))" },
];

const resolutionConfig = {
  "First Call": { label: "First Call Resolution", color: "hsl(var(--success))" },
  "Escalated": { label: "Escalated", color: "hsl(var(--warning))" },
  "Callback": { label: "Callback Required", color: "hsl(var(--primary))" },
};

// Performance metrics
const performanceMetrics = [
  { label: "First Response", value: "< 3 sec", target: "5 sec", status: "good" },
  { label: "Resolution Time", value: "4.2 min", target: "5 min", status: "good" },
  { label: "Abandonment Rate", value: "2.1%", target: "< 3%", status: "good" },
  { label: "Transfer Rate", value: "8.3%", target: "< 10%", status: "good" },
  { label: "Queue Wait", value: "1.8 min", target: "< 2 min", status: "good" },
  { label: "Agent Utilization", value: "89%", target: "> 80%", status: "good" },
];

// Comparison metrics
const comparisonMetrics = [
  { label: "vs Last Week", calls: "+18.5%", satisfaction: "+3.2%", cost: "-12.4%" },
  { label: "vs Last Month", calls: "+42.1%", satisfaction: "+8.7%", cost: "-28.9%" },
];

export function VoiceAgentAnalyticsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {analyticsStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Phone : index === 1 ? Clock : index === 2 ? Smile : TrendingUp}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 2 ? "success" : index === 3 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Weekly Trend */}
      <div className="animate-item opacity-0">
        <AreaChartWidget
          data={weeklyTrend}
          config={trendConfig}
          dataKeys={["calls", "handled"]}
          xAxisKey="day"
          title="Weekly Call Trend"
          description="Total calls and successfully handled calls this week"
        />
      </div>

      {/* Call Reasons and Resolution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Call Reasons */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <BarChartWidget
            data={callReasons}
            config={reasonsConfig}
            dataKeys={["calls"]}
            xAxisKey="reason"
            title="Calls by Reason"
            description="Distribution of call purposes"
          />
        </div>

        {/* Resolution Breakdown */}
        <div className="animate-item opacity-0 lg:col-span-4">
          <DonutChartWidget
            data={resolutionData}
            config={resolutionConfig}
            title="Resolution Type"
            description="How calls are resolved"
            centerValue="78%"
            centerLabel="FCR"
          />
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="font-semibold text-text-primary mb-4">Performance Metrics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {performanceMetrics.map((metric) => (
            <div key={metric.label} className="p-3 rounded-lg bg-surface-light text-center">
              <p className="text-lg font-bold text-text-primary">{metric.value}</p>
              <p className="text-xs text-text-muted mb-1">{metric.label}</p>
              <p className="text-xs text-success">Target: {metric.target}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comparisons and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Period Comparison */}
        <div className="animate-item opacity-0 lg:col-span-6 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Period Comparison</h3>
          <div className="space-y-4">
            {comparisonMetrics.map((period) => (
              <div key={period.label} className="p-3 rounded-lg bg-surface-light">
                <p className="text-sm font-medium text-text-primary mb-3">{period.label}</p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center gap-1">
                      <ArrowUpRight className="w-4 h-4 text-success" />
                      <span className="text-sm font-bold text-success">{period.calls}</span>
                    </div>
                    <p className="text-xs text-text-muted">Call Volume</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <ArrowUpRight className="w-4 h-4 text-success" />
                      <span className="text-sm font-bold text-success">{period.satisfaction}</span>
                    </div>
                    <p className="text-xs text-text-muted">Satisfaction</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1">
                      <ArrowDownRight className="w-4 h-4 text-success" />
                      <span className="text-sm font-bold text-success">{period.cost}</span>
                    </div>
                    <p className="text-xs text-text-muted">Cost/Call</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Insights */}
        <div className="animate-item opacity-0 lg:col-span-6 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Key Insights</h3>
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-success/5 border border-success/20">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-sm font-medium text-success">Positive Trend</span>
              </div>
              <p className="text-sm text-text-secondary">First call resolution improved by 12% this month, reducing repeat calls.</p>
            </div>
            <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Capacity Opportunity</span>
              </div>
              <p className="text-sm text-text-secondary">Peak hours (10AM-2PM) show 94% utilization. Consider adding an agent.</p>
            </div>
            <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
              <div className="flex items-center gap-2 mb-1">
                <BarChart3 className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium text-accent">Cost Efficiency</span>
              </div>
              <p className="text-sm text-text-secondary">AI handling 92% of calls autonomously, saving $45.2K vs human agents.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
