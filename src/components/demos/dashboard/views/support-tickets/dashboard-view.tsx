"use client";

import { Headphones, Clock, Star, Shield } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { FunnelChart } from "../../widgets/funnel-chart";
import {
  ticketMetrics,
  ticketVolumeData,
  ticketVolumeChartConfig,
  ticketsByPriority,
  priorityChartConfig,
  resolutionFunnel,
  agents,
  agentStatusColors,
} from "@/lib/demo-data/support-tickets-data";

const metricIcons = [Headphones, Clock, Star, Shield];

export function SupportDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {ticketMetrics.map((metric, index) => {
          const Icon = metricIcons[index];
          return (
            <div key={metric.title} className="animate-item opacity-0">
              <StatCard
                title={metric.title}
                value={metric.value}
                trend={{
                  value: metric.change,
                  isPositive: metric.isPositive,
                }}
                icon={Icon}
                variant={index === 0 ? "warning" : "default"}
              />
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="lg:col-span-2 animate-item opacity-0">
          <AreaChartWidget
            data={ticketVolumeData}
            config={ticketVolumeChartConfig}
            dataKeys={["opened", "resolved"]}
            xAxisKey="date"
            title="Ticket Volume"
            description="Tickets opened vs resolved over 14 days"
          />
        </div>

        <div className="animate-item opacity-0">
          <DonutChartWidget
            data={ticketsByPriority.map((p) => ({
              name: p.priority,
              value: p.count,
              color: p.color,
            }))}
            config={priorityChartConfig}
            title="By Priority"
            description="Distribution by priority level"
          />
        </div>
      </div>

      {/* Resolution Funnel & Top Agents */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="animate-item opacity-0">
          <FunnelChart
            data={resolutionFunnel}
            title="Resolution Pipeline"
            description="Current ticket status distribution"
          />
        </div>

        <div className="animate-item opacity-0">
          <div className="p-4 rounded-xl bg-surface border border-border h-full">
            <h3 className="text-sm font-semibold text-text-primary mb-4">Top Agents Today</h3>
            <div className="space-y-3">
              {agents.slice(0, 4).map((agent) => (
                <div
                  key={agent.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-surface-light"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 font-medium text-sm">
                        {agent.avatar}
                      </div>
                      <div
                        className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface ${agentStatusColors[agent.status]}`}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{agent.name}</p>
                      <p className="text-xs text-text-muted">{agent.resolvedToday} resolved</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-medium">{agent.avgRating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
