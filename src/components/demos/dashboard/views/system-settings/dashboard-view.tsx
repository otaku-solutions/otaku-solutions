"use client";

import { Puzzle, Zap, Webhook, Clock } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import {
  settingsMetrics,
  apiUsageData,
  apiUsageChartConfig,
  systemHealth,
  integrations,
} from "@/lib/demo-data/system-settings-data";

const metricIcons = [Puzzle, Zap, Webhook, Clock];

export function SystemSettingsDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {settingsMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metricIcons[index]}
              trend={metric.change !== undefined ? {
                value: metric.change,
                isPositive: metric.isPositive ?? true,
              } : undefined}
              variant={index === 0 ? "warning" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-7">
          <AreaChartWidget
            data={apiUsageData}
            config={apiUsageChartConfig}
            dataKeys={["requests"]}
            xAxisKey="hour"
            title="API Usage (24h)"
            description="API calls per hour"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5">
          <div className="p-4 rounded-xl bg-surface border border-border h-full">
            <h3 className="text-sm font-semibold text-text-primary mb-3">System Health</h3>
            <div className="space-y-2">
              {systemHealth.map((item) => (
                <div
                  key={item.service}
                  className="flex items-center justify-between p-2 rounded-lg bg-surface-light"
                >
                  <span className="text-sm text-text-primary">{item.service}</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    item.status === "operational" ? "bg-green-500/10 text-green-500" :
                    item.status === "degraded" ? "bg-yellow-500/10 text-yellow-500" :
                    "bg-red-500/10 text-red-500"
                  }`}>
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Integrations */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Active Integrations</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {integrations.filter(i => i.status === "connected").map((integration) => (
              <div
                key={integration.id}
                className="p-3 rounded-lg bg-surface-light text-center hover:bg-surface-light/80 transition-colors"
              >
                <div className="w-8 h-8 mx-auto mb-2 rounded-lg bg-amber-500/10 flex items-center justify-center text-lg">
                  {integration.icon}
                </div>
                <p className="text-xs font-medium text-text-primary">{integration.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
