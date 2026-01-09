"use client";

import { Phone, PhoneIncoming, PhoneOff, Clock, TrendingUp, Smile, Frown, Meh, Users } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Call metrics
const callMetrics = [
  { title: "Calls Today", value: "1,847", change: 12.5, isPositive: true },
  { title: "Avg Duration", value: "4.2 min", change: -8.3, isPositive: true },
  { title: "Resolution Rate", value: "92%", change: 5.2, isPositive: true },
  { title: "Active Now", value: "24", change: 15, isPositive: true },
];

// Call volume data
const callVolumeData = [
  { time: "8AM", inbound: 45, outbound: 12, completed: 52 },
  { time: "9AM", inbound: 89, outbound: 23, completed: 98 },
  { time: "10AM", inbound: 156, outbound: 45, completed: 178 },
  { time: "11AM", inbound: 189, outbound: 56, completed: 212 },
  { time: "12PM", inbound: 134, outbound: 34, completed: 156 },
  { time: "1PM", inbound: 167, outbound: 48, completed: 189 },
  { time: "2PM", inbound: 201, outbound: 62, completed: 234 },
  { time: "3PM", inbound: 178, outbound: 54, completed: 198 },
];

const callVolumeConfig = {
  inbound: { label: "Inbound", color: "hsl(var(--primary))" },
  outbound: { label: "Outbound", color: "hsl(var(--accent))" },
  completed: { label: "Completed", color: "hsl(var(--success))" },
};

// Sentiment data
const sentimentData = [
  { name: "Positive", value: 68, color: "hsl(var(--success))" },
  { name: "Neutral", value: 24, color: "hsl(var(--warning))" },
  { name: "Negative", value: 8, color: "hsl(var(--destructive))" },
];

const sentimentConfig = {
  Positive: { label: "Positive", color: "hsl(var(--success))" },
  Neutral: { label: "Neutral", color: "hsl(var(--warning))" },
  Negative: { label: "Negative", color: "hsl(var(--destructive))" },
};

// Active calls (reduced for compact view)
const activeCalls = [
  { id: 1, caller: "+1 (555) 123-4567", agent: "AI Agent #1", duration: "3:24", sentiment: "positive", type: "inbound" },
  { id: 2, caller: "+1 (555) 234-5678", agent: "AI Agent #2", duration: "1:45", sentiment: "neutral", type: "inbound" },
  { id: 3, caller: "+1 (555) 345-6789", agent: "AI Agent #3", duration: "5:12", sentiment: "positive", type: "outbound" },
];

// Recent activity (reduced for compact view)
const recentActivity = [
  { id: 1, type: "completed", message: "Call completed - Appointment scheduled", time: "2 min ago", sentiment: "positive" },
  { id: 2, type: "escalated", message: "Call escalated to human agent", time: "5 min ago", sentiment: "negative" },
  { id: 3, type: "completed", message: "Call completed - Issue resolved", time: "8 min ago", sentiment: "positive" },
];

export function VoiceAgentDashboardView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {callMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={index === 0 ? Phone : index === 1 ? Clock : index === 2 ? TrendingUp : Users}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 2 ? "success" : index === 3 ? "accent" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Call Volume Chart */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <AreaChartWidget
            data={callVolumeData}
            config={callVolumeConfig}
            dataKeys={["inbound", "completed"]}
            xAxisKey="time"
            title="Call Volume Today"
            description="Inbound calls and completed calls by hour"
          />
        </div>

        {/* Sentiment Distribution */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={sentimentData}
            config={sentimentConfig}
            title="Sentiment Analysis"
            description="Customer mood distribution"
            centerValue="68%"
            centerLabel="Positive"
          />
        </div>
      </div>

      {/* Active Calls and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Active Calls */}
        <div className="animate-item opacity-0 lg:col-span-7 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-text-primary">Active Calls</h3>
            <span className="px-2 py-0.5 rounded bg-success/10 text-success text-xs font-medium">
              {activeCalls.length} Live
            </span>
          </div>
          <div className="space-y-2">
            {activeCalls.map((call) => (
              <div key={call.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  call.type === "inbound" ? "bg-primary/10" : "bg-accent/10"
                }`}>
                  {call.type === "inbound" ? (
                    <PhoneIncoming className="w-5 h-5 text-primary" />
                  ) : (
                    <Phone className="w-5 h-5 text-accent" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{call.caller}</p>
                  <p className="text-xs text-text-muted">{call.agent}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-text-primary">{call.duration}</p>
                  <div className="flex items-center justify-end gap-1">
                    {call.sentiment === "positive" ? (
                      <Smile className="w-3 h-3 text-success" />
                    ) : call.sentiment === "negative" ? (
                      <Frown className="w-3 h-3 text-destructive" />
                    ) : (
                      <Meh className="w-3 h-3 text-yellow-500" />
                    )}
                    <span className="text-xs text-text-muted capitalize">{call.sentiment}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="animate-item opacity-0 lg:col-span-5 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center mt-0.5 ${
                  activity.type === "completed" ? "bg-success/10" :
                  activity.type === "escalated" ? "bg-destructive/10" :
                  "bg-yellow-500/10"
                }`}>
                  {activity.type === "completed" ? (
                    <Phone className="w-4 h-4 text-success" />
                  ) : activity.type === "escalated" ? (
                    <Users className="w-4 h-4 text-destructive" />
                  ) : (
                    <PhoneOff className="w-4 h-4 text-yellow-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{activity.message}</p>
                  <p className="text-xs text-text-muted">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
