"use client";

import { Clock, Flag, CheckCircle, AlertTriangle } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import {
  moderationMetrics,
  moderationVolumeData,
  moderationVolumeChartConfig,
  contentTypeDistribution,
  contentTypeChartConfig,
  moderators,
} from "@/lib/demo-data/content-moderation-data";

const metricIcons = [Clock, Flag, CheckCircle, AlertTriangle];

export function ModerationDashboardView() {
  const contentChartData = contentTypeDistribution.map((item) => ({
    name: item.type,
    value: item.count,
    color: item.color,
  }));

  const totalContent = contentTypeDistribution.reduce((sum, c) => sum + c.count, 0);

  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {moderationMetrics.map((metric, index) => (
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
            data={moderationVolumeData}
            config={moderationVolumeChartConfig}
            dataKeys={["flagged", "resolved"]}
            xAxisKey="day"
            title="Moderation Volume"
            description="Flagged vs resolved content (7 days)"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={contentChartData}
            config={contentTypeChartConfig}
            title="Content by Type"
            description="Distribution of flagged content"
            centerValue={totalContent.toString()}
            centerLabel="Total"
          />
        </div>
      </div>

      {/* Moderator Leaderboard */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Top Moderators</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {moderators.slice(0, 5).map((mod, index) => (
              <div
                key={mod.id}
                className="p-3 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium text-amber-500">
                    #{index + 1}
                  </div>
                  <span className="text-sm font-medium text-text-primary truncate">{mod.name}</span>
                </div>
                <div className="text-xs text-text-muted">
                  <p>{mod.reviewed} reviewed</p>
                  <p>{mod.avgResponseTime} avg time</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
