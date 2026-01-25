"use client";

import { Phone, Clock, TrendingUp, Users } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

const voiceMetrics = [
  { title: "Total Calls Today", value: "2,156", change: 15.2, isPositive: true },
  { title: "Avg Duration", value: "4.5 min", change: -5.1, isPositive: true },
  { title: "Resolution Rate", value: "94%", change: 3.2, isPositive: true },
  { title: "Active Agents", value: "12", change: 0, isPositive: true },
];

const callVolumeData = [
  { time: "8AM", calls: 145 },
  { time: "10AM", calls: 289 },
  { time: "12PM", calls: 356 },
  { time: "2PM", calls: 412 },
  { time: "4PM", calls: 378 },
  { time: "6PM", calls: 234 },
];

const callVolumeConfig = {
  calls: { label: "Calls", color: "var(--accent)" },
};

const sentimentData = [
  { name: "Positive", value: 72, color: "var(--success)" },
  { name: "Neutral", value: 20, color: "var(--warning)" },
  { name: "Negative", value: 8, color: "var(--destructive)" },
];

const sentimentConfig = {
  Positive: { label: "Positive", color: "var(--success)" },
  Neutral: { label: "Neutral", color: "var(--warning)" },
  Negative: { label: "Negative", color: "var(--destructive)" },
};

const topAgents = [
  { name: "AI Agent #1", calls: 456, rating: 4.8 },
  { name: "AI Agent #2", calls: 389, rating: 4.7 },
  { name: "AI Agent #3", calls: 342, rating: 4.6 },
  { name: "AI Agent #4", calls: 298, rating: 4.5 },
];

export function AdminVoiceView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {voiceMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={index === 0 ? Phone : index === 1 ? Clock : index === 2 ? TrendingUp : Users}
              trend={{ value: metric.change, isPositive: metric.isPositive }}
              variant={index === 0 ? "accent" : index === 2 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <AreaChartWidget
            data={callVolumeData}
            config={callVolumeConfig}
            dataKeys={["calls"]}
            xAxisKey="time"
            title="Call Volume"
            description="Calls processed by hour"
          />
        </div>
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={sentimentData}
            config={sentimentConfig}
            title="Sentiment Analysis"
            description="Customer mood distribution"
            centerValue="72%"
            centerLabel="Positive"
          />
        </div>
      </div>

      {/* Top Performing Agents */}
      <div className="animate-item opacity-0 p-3 rounded-xl bg-surface border border-border">
        <h3 className="font-semibold text-text-primary mb-3">Top Performing Agents</h3>
        <div className="space-y-2">
          {topAgents.map((agent, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <span className="text-sm text-text-primary">{agent.name}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-text-muted">{agent.calls} calls</span>
                <span className="text-xs text-success">{agent.rating} rating</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
