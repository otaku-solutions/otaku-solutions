"use client";

import { Phone, PhoneIncoming, PhoneOutgoing, PhoneMissed, Clock, Smile, Frown, Meh, Search, Filter, Play, Download } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { BarChartWidget } from "../../widgets/bar-chart-widget";

// Call stats
const callStats = [
  { title: "Total Calls", value: "1,847", change: 12.5, isPositive: true },
  { title: "Inbound", value: "1,423", change: 8.3, isPositive: true },
  { title: "Outbound", value: "424", change: 18.7, isPositive: true },
  { title: "Missed", value: "32", change: -15.2, isPositive: true },
];

// Hourly calls
const hourlyData = [
  { hour: "8AM", calls: 45 },
  { hour: "9AM", calls: 89 },
  { hour: "10AM", calls: 156 },
  { hour: "11AM", calls: 189 },
  { hour: "12PM", calls: 134 },
  { hour: "1PM", calls: 167 },
  { hour: "2PM", calls: 201 },
  { hour: "3PM", calls: 178 },
];

const chartConfig = {
  calls: { label: "Calls", color: "hsl(var(--primary))" },
};

// Call log
const callLog = [
  { id: 1, caller: "+1 (555) 123-4567", type: "inbound", duration: "4:23", agent: "AI Agent #1", outcome: "Appointment Scheduled", sentiment: "positive", time: "2 min ago" },
  { id: 2, caller: "+1 (555) 234-5678", type: "inbound", duration: "2:45", agent: "AI Agent #2", outcome: "Information Provided", sentiment: "neutral", time: "8 min ago" },
  { id: 3, caller: "+1 (555) 345-6789", type: "outbound", duration: "3:12", agent: "AI Agent #1", outcome: "Lead Qualified", sentiment: "positive", time: "15 min ago" },
  { id: 4, caller: "+1 (555) 456-7890", type: "missed", duration: "-", agent: "-", outcome: "Caller Abandoned", sentiment: "neutral", time: "22 min ago" },
  { id: 5, caller: "+1 (555) 567-8901", type: "inbound", duration: "8:45", agent: "AI Agent #3", outcome: "Escalated to Human", sentiment: "negative", time: "28 min ago" },
  { id: 6, caller: "+1 (555) 678-9012", type: "inbound", duration: "5:32", agent: "AI Agent #2", outcome: "Issue Resolved", sentiment: "positive", time: "35 min ago" },
  { id: 7, caller: "+1 (555) 789-0123", type: "outbound", duration: "2:18", agent: "AI Agent #1", outcome: "Follow-up Scheduled", sentiment: "positive", time: "42 min ago" },
  { id: 8, caller: "+1 (555) 890-1234", type: "inbound", duration: "6:54", agent: "AI Agent #3", outcome: "Purchase Completed", sentiment: "positive", time: "50 min ago" },
];

// Call outcomes
const outcomeStats = [
  { label: "Appointments", count: 234, color: "bg-success" },
  { label: "Information", count: 456, color: "bg-primary" },
  { label: "Leads Qualified", count: 189, color: "bg-accent" },
  { label: "Escalated", count: 67, color: "bg-destructive" },
];

export function VoiceAgentCallsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {callStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Phone : index === 1 ? PhoneIncoming : index === 2 ? PhoneOutgoing : PhoneMissed}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 3 ? "warning" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Chart and Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Hourly Distribution */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <BarChartWidget
            data={hourlyData}
            config={chartConfig}
            dataKeys={["calls"]}
            xAxisKey="hour"
            title="Calls by Hour"
            description="Distribution of calls throughout the day"
          />
        </div>

        {/* Call Outcomes */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Call Outcomes</h3>
          <div className="space-y-4">
            {outcomeStats.map((outcome) => (
              <div key={outcome.label} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">{outcome.label}</span>
                  <span className="text-text-primary font-medium">{outcome.count}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className={`h-full rounded-full ${outcome.color} transition-all`}
                    style={{ width: `${(outcome.count / 500) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="animate-item opacity-0 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search calls by phone number..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Call Log Table */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="font-semibold text-text-primary mb-4">Call Log</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Caller</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Type</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Duration</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Agent</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Outcome</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Sentiment</th>
                <th className="text-right py-3 px-3 text-sm font-medium text-text-muted">Time</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Recording</th>
              </tr>
            </thead>
            <tbody>
              {callLog.map((call) => (
                <tr key={call.id} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                  <td className="py-3 px-3">
                    <span className="text-sm font-medium text-text-primary">{call.caller}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                      call.type === "inbound" ? "bg-primary/10 text-primary" :
                      call.type === "outbound" ? "bg-accent/10 text-accent" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {call.type === "inbound" ? <PhoneIncoming className="w-3 h-3" /> :
                       call.type === "outbound" ? <PhoneOutgoing className="w-3 h-3" /> :
                       <PhoneMissed className="w-3 h-3" />}
                      {call.type}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3 text-text-muted" />
                      <span className="text-sm text-text-primary font-mono">{call.duration}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-sm text-text-muted">{call.agent}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-sm text-text-primary">{call.outcome}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {call.sentiment === "positive" ? (
                      <Smile className="w-4 h-4 text-success mx-auto" />
                    ) : call.sentiment === "negative" ? (
                      <Frown className="w-4 h-4 text-destructive mx-auto" />
                    ) : (
                      <Meh className="w-4 h-4 text-yellow-500 mx-auto" />
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="text-sm text-text-muted">{call.time}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {call.type !== "missed" && (
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <Play className="w-4 h-4 text-primary" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
