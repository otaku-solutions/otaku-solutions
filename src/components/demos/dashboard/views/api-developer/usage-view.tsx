"use client";

import { Zap, Database, Clock } from "lucide-react";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import {
  apiCallsData,
  apiCallsChartConfig,
  latencyByEndpoint,
  latencyChartConfig,
} from "@/lib/demo-data/api-developer-data";

const quotas = [
  { name: "API Requests", current: 847000, limit: 1000000, icon: Zap },
  { name: "Data Transfer", current: 42, limit: 100, icon: Database, unit: "GB" },
  { name: "Rate Limit", current: 850, limit: 1000, icon: Clock, unit: "req/min" },
];

export function ApiUsageView() {
  return (
    <div className="p-3 space-y-3">
      {/* Quota Usage */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Usage Quotas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {quotas.map((quota) => {
              const percentage = (quota.current / quota.limit) * 100;
              const Icon = quota.icon;
              return (
                <div key={quota.name} className="p-3 rounded-lg bg-surface-light">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-amber-500" />
                    <span className="text-sm font-medium text-text-primary">{quota.name}</span>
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
                      {quota.current.toLocaleString()}{quota.unit ? ` ${quota.unit}` : ""}
                    </span>
                    <span>{percentage.toFixed(0)}%</span>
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
            data={apiCallsData}
            config={apiCallsChartConfig}
            dataKeys={["calls"]}
            xAxisKey="hour"
            title="API Usage Timeline"
            description="Requests over 24 hours"
          />
        </div>

        <div className="animate-item opacity-0">
          <BarChartWidget
            data={latencyByEndpoint}
            config={latencyChartConfig}
            dataKeys={["latency"]}
            xAxisKey="endpoint"
            title="Latency by Endpoint"
            description="Average response time (ms)"
          />
        </div>
      </div>

      {/* Rate Limit Info */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <h4 className="text-sm font-semibold text-amber-500 mb-2">Rate Limiting</h4>
        <p className="text-sm text-text-secondary">
          Your current plan allows 1,000 requests per minute. Exceeding this limit will result in 429 Too Many Requests responses.
        </p>
      </div>
    </div>
  );
}
