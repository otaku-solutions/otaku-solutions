"use client";

import { BarChart3, Database, Zap, Users } from "lucide-react";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import {
  revenueData,
  revenueChartConfig,
} from "@/lib/demo-data/billing-admin-data";

const usageMetrics = [
  { name: "API Calls", current: 847000, limit: 1000000, icon: Zap },
  { name: "Storage", current: 42, limit: 100, icon: Database, unit: "GB" },
  { name: "Team Members", current: 23, limit: 50, icon: Users },
];

const usageByTier = [
  { tier: "Free", usage: 12000 },
  { tier: "Starter", usage: 234000 },
  { tier: "Pro", usage: 456000 },
  { tier: "Enterprise", usage: 890000 },
];

const usageChartConfig = {
  usage: { label: "Usage", color: "hsl(var(--chart-1))" },
};

export function UsageView() {
  return (
    <div className="p-3 space-y-3">
      {/* Usage Quotas */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Resource Usage</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {usageMetrics.map((metric) => {
              const percentage = (metric.current / metric.limit) * 100;
              const Icon = metric.icon;
              return (
                <div key={metric.name} className="p-3 rounded-lg bg-surface-light">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-text-primary">{metric.name}</span>
                  </div>
                  <div className="mb-2">
                    <div className="h-2 rounded-full bg-surface overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          percentage > 80 ? "bg-red-500" : percentage > 60 ? "bg-yellow-500" : "bg-amber-500"
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-text-muted">
                    <span>
                      {metric.current.toLocaleString()}{metric.unit ? ` ${metric.unit}` : ""}
                    </span>
                    <span>
                      {metric.limit.toLocaleString()}{metric.unit ? ` ${metric.unit}` : ""} limit
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="animate-item opacity-0">
          <AreaChartWidget
            data={revenueData}
            config={revenueChartConfig}
            dataKeys={["revenue"]}
            xAxisKey="month"
            title="Revenue Over Time"
            description="Monthly revenue trend"
          />
        </div>

        <div className="animate-item opacity-0">
          <BarChartWidget
            data={usageByTier}
            config={usageChartConfig}
            dataKeys={["usage"]}
            xAxisKey="tier"
            title="Usage by Plan Tier"
            description="API calls per plan"
          />
        </div>
      </div>

      {/* Usage Alerts */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
          <h4 className="text-sm font-semibold text-amber-500 mb-2">Usage Alerts</h4>
          <ul className="space-y-1 text-sm text-text-secondary">
            <li>• 3 customers approaching API limit (80%+ usage)</li>
            <li>• Storage usage increased 15% this month</li>
            <li>• Enterprise tier showing 40% growth</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
