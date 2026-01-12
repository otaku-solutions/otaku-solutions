"use client";

import { Zap, Clock, AlertCircle, Key } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import {
  apiMetrics,
  apiCallsData,
  apiCallsChartConfig,
  callsByEndpoint,
  callsByEndpointChartConfig,
  topConsumers,
} from "@/lib/demo-data/api-developer-data";

const metricIcons = [Zap, Clock, AlertCircle, Key];

export function ApiDashboardView() {
  const endpointChartData = callsByEndpoint.map((item) => ({
    name: item.endpoint,
    value: item.calls,
    color: item.color,
  }));

  const totalCalls = callsByEndpoint.reduce((sum, e) => sum + e.calls, 0);

  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {apiMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metricIcons[index]}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive,
              }}
              variant={index === 0 ? "warning" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-7">
          <AreaChartWidget
            data={apiCallsData}
            config={apiCallsChartConfig}
            dataKeys={["calls"]}
            xAxisKey="hour"
            title="API Calls (24h)"
            description="Requests per hour"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={endpointChartData}
            config={callsByEndpointChartConfig}
            title="Calls by Endpoint"
            description="Distribution across endpoints"
            centerValue={`${(totalCalls / 1000).toFixed(0)}K`}
            centerLabel="Total"
          />
        </div>
      </div>

      {/* Top Consumers */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Top API Consumers</h3>
          <div className="space-y-2">
            {topConsumers.map((consumer, index) => (
              <div
                key={consumer.id}
                className="flex items-center justify-between p-2 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium text-amber-500">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{consumer.name}</p>
                    <p className="text-xs text-text-muted font-mono">{consumer.apiKey}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{consumer.calls.toLocaleString()}</p>
                  <p className="text-xs text-text-muted">calls</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
