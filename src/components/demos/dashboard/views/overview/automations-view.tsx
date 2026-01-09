"use client";

import { Workflow, Play, Pause, CheckCircle2, XCircle, Clock, Zap, MoreHorizontal } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { BarChartWidget } from "../../widgets/bar-chart-widget";

// Automation stats
const automationStats = [
  { title: "Active Workflows", value: "24", change: 4, isPositive: true },
  { title: "Runs Today", value: "1,847", change: 12.3, isPositive: true },
  { title: "Success Rate", value: "98.2%", change: 1.5, isPositive: true },
  { title: "Avg. Run Time", value: "2.4s", change: -8.2, isPositive: true },
];

// Run history for chart
const runHistory = [
  { hour: "12AM", success: 45, failed: 2 },
  { hour: "4AM", success: 23, failed: 1 },
  { hour: "8AM", success: 156, failed: 4 },
  { hour: "12PM", success: 289, failed: 8 },
  { hour: "4PM", success: 312, failed: 5 },
  { hour: "8PM", success: 187, failed: 3 },
];

const chartConfig = {
  success: { label: "Successful", color: "hsl(var(--success))" },
  failed: { label: "Failed", color: "hsl(var(--destructive))" } };

// Active automations (reduced for compact view)
const activeAutomations = [
  { id: 1, name: "Lead Nurture Campaign", trigger: "New Lead", runs: 234, status: "active", lastRun: "2 min ago" },
  { id: 2, name: "Invoice Processing", trigger: "New Invoice", runs: 156, status: "active", lastRun: "5 min ago" },
  { id: 3, name: "Customer Onboarding", trigger: "New Signup", runs: 89, status: "active", lastRun: "12 min ago" },
];

// Recent runs (reduced for compact view)
const recentRuns = [
  { id: 1, workflow: "Lead Nurture Campaign", status: "success", duration: "1.2s", time: "Just now" },
  { id: 2, workflow: "Invoice Processing", status: "success", duration: "3.4s", time: "2 min ago" },
  { id: 3, workflow: "Support Ticket Router", status: "failed", duration: "0.8s", time: "5 min ago" },
];

export function OverviewAutomationsView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {automationStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Workflow : index === 1 ? Zap : index === 2 ? CheckCircle2 : Clock}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 2 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Chart and Recent Runs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Run History Chart */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0">
          <BarChartWidget
            data={runHistory}
            config={chartConfig}
            dataKeys={["success", "failed"]}
            xAxisKey="hour"
            title="Run History"
            description="Automation runs by hour today"
          />
        </div>

        {/* Recent Runs */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Recent Runs</h3>
          <div className="space-y-2">
            {recentRuns.map((run) => (
              <div key={run.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface-light">
                {run.status === "success" ? (
                  <CheckCircle2 className="w-4 h-4 text-success" />
                ) : (
                  <XCircle className="w-4 h-4 text-destructive" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{run.workflow}</p>
                  <p className="text-xs text-text-muted">{run.duration} | {run.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Active Automations */}
      <div className="animate-item opacity-0 p-3 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-text-primary">Active Automations</h3>
          <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
            + New Automation
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Name</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Trigger</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-text-muted">Total Runs</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Last Run</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-text-muted">Status</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {activeAutomations.map((automation) => (
                <tr key={automation.id} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-text-primary">{automation.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-text-muted">{automation.trigger}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-sm text-text-primary">{automation.runs.toLocaleString()}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-text-muted">{automation.lastRun}</span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${
                      automation.status === "active"
                        ? "bg-success/10 text-success"
                        : "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {automation.status === "active" ? (
                        <Play className="w-3 h-3" />
                      ) : (
                        <Pause className="w-3 h-3" />
                      )}
                      {automation.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button className="p-1.5 rounded hover:bg-surface transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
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
