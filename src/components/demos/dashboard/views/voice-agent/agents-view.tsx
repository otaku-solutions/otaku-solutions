"use client";

import { Users, Phone, CheckCircle2, Smile, Settings, MoreHorizontal, Headphones } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { BarChartWidget } from "../../widgets/bar-chart-widget";

// Agent stats
const agentStats = [
  { title: "Total Agents", value: "8", change: 2, isPositive: true },
  { title: "Active Now", value: "6", change: 0, isPositive: true },
  { title: "Avg Calls/Agent", value: "231", change: 15.2, isPositive: true },
  { title: "Satisfaction", value: "94%", change: 3.5, isPositive: true },
];

// Agent performance data
const performanceData = [
  { agent: "Agent #1", calls: 312, satisfaction: 96 },
  { agent: "Agent #2", calls: 287, satisfaction: 94 },
  { agent: "Agent #3", calls: 256, satisfaction: 92 },
  { agent: "Agent #4", calls: 234, satisfaction: 95 },
  { agent: "Agent #5", calls: 198, satisfaction: 91 },
];

const chartConfig = {
  calls: { label: "Calls Handled", color: "hsl(var(--primary))" },
  satisfaction: { label: "Satisfaction", color: "hsl(var(--success))" } };

// Detailed agent list
const agents = [
  { id: 1, name: "AI Agent #1", status: "active", calls: 312, avgDuration: "3:45", satisfaction: 96, resolution: 94, specialties: ["Appointments", "Support"] },
  { id: 2, name: "AI Agent #2", status: "active", calls: 287, avgDuration: "4:12", satisfaction: 94, resolution: 91, specialties: ["Sales", "Inquiries"] },
  { id: 3, name: "AI Agent #3", status: "active", calls: 256, avgDuration: "3:58", satisfaction: 92, resolution: 89, specialties: ["Support", "Returns"] },
  { id: 4, name: "AI Agent #4", status: "active", calls: 234, avgDuration: "4:32", satisfaction: 95, resolution: 92, specialties: ["Billing", "Appointments"] },
  { id: 5, name: "AI Agent #5", status: "idle", calls: 198, avgDuration: "3:28", satisfaction: 91, resolution: 88, specialties: ["General", "Inquiries"] },
  { id: 6, name: "AI Agent #6", status: "active", calls: 178, avgDuration: "4:05", satisfaction: 93, resolution: 90, specialties: ["Sales", "Support"] },
  { id: 7, name: "AI Agent #7", status: "maintenance", calls: 0, avgDuration: "-", satisfaction: 0, resolution: 0, specialties: ["Updating..."] },
  { id: 8, name: "AI Agent #8", status: "active", calls: 156, avgDuration: "3:52", satisfaction: 94, resolution: 91, specialties: ["Appointments", "Sales"] },
];

// Agent skills
const topSkills = [
  { skill: "Appointment Scheduling", agents: 5, successRate: 98 },
  { skill: "Customer Support", agents: 6, successRate: 94 },
  { skill: "Sales Calls", agents: 4, successRate: 89 },
  { skill: "Billing Inquiries", agents: 3, successRate: 96 },
];

export function VoiceAgentAgentsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {agentStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Users : index === 1 ? Headphones : index === 2 ? Phone : Smile}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 3 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Performance Chart and Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Performance Chart */}
        <div className="animate-item opacity-0 lg:col-span-8">
          <BarChartWidget
            data={performanceData}
            config={chartConfig}
            dataKeys={["calls"]}
            xAxisKey="agent"
            title="Agent Performance"
            description="Calls handled by each agent today"
          />
        </div>

        {/* Agent Skills */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Top Skills</h3>
          <div className="space-y-4">
            {topSkills.map((skill) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-primary">{skill.skill}</span>
                  <span className="text-success font-medium">{skill.successRate}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 rounded-full bg-surface-light overflow-hidden">
                    <div
                      className="h-full rounded-full bg-success transition-all"
                      style={{ width: `${skill.successRate}%` }}
                    />
                  </div>
                  <span className="text-xs text-text-muted">{skill.agents} agents</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Agent List */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">All Agents</h3>
          <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
            + Add Agent
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Agent</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Status</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Calls</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Avg Duration</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Satisfaction</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Resolution</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Specialties</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Headphones className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-text-primary">{agent.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                      agent.status === "active" ? "bg-success/10 text-success" :
                      agent.status === "idle" ? "bg-yellow-500/10 text-yellow-500" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        agent.status === "active" ? "bg-success" :
                        agent.status === "idle" ? "bg-yellow-500" :
                        "bg-destructive"
                      }`} />
                      {agent.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="text-sm text-text-primary">{agent.calls}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className="text-sm text-text-muted font-mono">{agent.avgDuration}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    {agent.satisfaction > 0 && (
                      <div className="flex items-center justify-center gap-1">
                        <Smile className="w-3 h-3 text-success" />
                        <span className="text-sm text-success font-medium">{agent.satisfaction}%</span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3 text-center">
                    {agent.resolution > 0 && (
                      <div className="flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-primary" />
                        <span className="text-sm text-text-primary">{agent.resolution}%</span>
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex flex-wrap gap-1">
                      {agent.specialties.map((specialty) => (
                        <span key={specialty} className="px-2 py-0.5 rounded bg-surface-light text-xs text-text-muted">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <Settings className="w-4 h-4 text-text-muted" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-text-muted" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Agent Utilization */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Peak Hours", value: "10AM - 2PM" },
          { label: "Concurrent Limit", value: "24 calls" },
          { label: "Queue Threshold", value: "5 min" },
          { label: "Escalation Rate", value: "8.3%" },
        ].map((item) => (
          <div key={item.label} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
            <p className="text-lg font-bold text-text-primary mb-1">{item.value}</p>
            <p className="text-sm text-text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
