"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { DemoWrapper } from "../demo-wrapper";
import { MetricCard } from "./metric-card";
import { ChartWidget } from "./chart-widget";
import { ActivityFeed } from "./activity-feed";
import {
  simulateMetricUpdate,
  type Metric,
  type ChartDataPoint,
  type ActivityEvent,
} from "@/lib/demo-data/dashboard";
import {
  dashboardVariants,
  type DashboardVariant,
} from "@/lib/demo-data/dashboard-variants";

interface DashboardDemoProps {
  className?: string;
  variant?: DashboardVariant;
}

export function DashboardDemo({
  className,
  variant = "general",
}: DashboardDemoProps) {
  // Get variant config
  const variantConfig = useMemo(
    () => dashboardVariants[variant],
    [variant]
  );

  const [metrics, setMetrics] = useState<Metric[]>(variantConfig.metrics);
  const [chartData, setChartData] = useState<ChartDataPoint[]>(() =>
    variantConfig.generateChartData(7)
  );
  const [events, setEvents] = useState<ActivityEvent[]>(
    variantConfig.activityEvents
  );
  const [timeRange, setTimeRange] = useState<"24h" | "7d" | "30d">("7d");
  const [isPlaying, setIsPlaying] = useState(true);

  // Simulate real-time metric updates
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setMetrics((prev) => prev.map((m) => simulateMetricUpdate(m)));
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Update chart data when time range changes
  useEffect(() => {
    const days = timeRange === "24h" ? 1 : timeRange === "7d" ? 7 : 30;
    setChartData(variantConfig.generateChartData(days));
  }, [timeRange, variantConfig]);

  // Reset state when variant changes
  useEffect(() => {
    setMetrics(variantConfig.metrics);
    setChartData(variantConfig.generateChartData(7));
    setEvents(variantConfig.activityEvents);
    setTimeRange("7d");
  }, [variantConfig]);

  // Reset handler
  const handleReset = useCallback(() => {
    setMetrics(variantConfig.metrics);
    setChartData(variantConfig.generateChartData(7));
    setEvents(variantConfig.activityEvents);
    setTimeRange("7d");
  }, [variantConfig]);

  // Play/pause handler
  const handlePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  return (
    <DemoWrapper
      title={`${variantConfig.label} Dashboard`}
      description={variantConfig.description}
      badge="mock"
      onReset={handleReset}
      onPlayPause={handlePlayPause}
      isPlaying={isPlaying}
      showPlayPause
      className={className}
    >
      <div className="p-4 space-y-4 bg-background">
        {/* Time Range Selector */}
        <div className="flex items-center gap-2">
          {(["24h", "7d", "30d"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-lg transition-all",
                timeRange === range
                  ? "bg-primary text-white"
                  : "bg-surface text-text-muted hover:text-text-primary hover:bg-surface-light"
              )}
            >
              {range}
            </button>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {metrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>

        {/* Chart and Activity Feed */}
        <div className="grid lg:grid-cols-5 gap-4">
          <ChartWidget
            data={chartData}
            title={`${variantConfig.chartConfig.title} (${timeRange})`}
            className="lg:col-span-3"
          />
          <ActivityFeed events={events} className="lg:col-span-2" />
        </div>
      </div>
    </DemoWrapper>
  );
}
