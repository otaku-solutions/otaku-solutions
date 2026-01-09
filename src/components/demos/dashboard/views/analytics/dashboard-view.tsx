"use client";

import { Users, Activity, Clock, TrendingUp } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import { RadialProgress } from "../../widgets/radial-progress";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { CountrySales } from "../../widgets/country-sales";
import {
  analyticsMetrics,
  earningsData,
  earningsChartConfig,
  earningsTotals,
  trafficSources,
  trafficChartConfig,
  countrySales,
} from "@/lib/demo-data/analytics-data";

const metricIcons = [Users, Activity, Clock, TrendingUp];

export function AnalyticsDashboardView() {
  const trafficChartData = trafficSources.map((source) => ({
    name: source.source,
    value: source.visitors,
    color: source.color,
  }));

  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {analyticsMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metricIcons[index]}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive,
              }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-7">
          <BarChartWidget
            data={earningsData}
            config={earningsChartConfig}
            dataKeys={["expense", "profit", "earnings"]}
            xAxisKey="month"
            title="Earnings Overview"
            description="Monthly breakdown of earnings, profit, and expenses"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5 flex flex-col gap-3">
          <RadialProgress
            value={earningsTotals.completion}
            title="Target"
            description="Monthly goal completion rate"
            variant="success"
          />
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 rounded-lg bg-surface border border-border text-center">
              <p className="text-lg font-bold text-primary">
                ${(earningsTotals.earnings / 1000).toFixed(1)}k
              </p>
              <p className="text-xs text-text-muted">Earnings</p>
            </div>
            <div className="p-3 rounded-lg bg-surface border border-border text-center">
              <p className="text-lg font-bold text-success">
                ${(earningsTotals.profit / 1000).toFixed(1)}k
              </p>
              <p className="text-xs text-text-muted">Profit</p>
            </div>
            <div className="p-3 rounded-lg bg-surface border border-border text-center">
              <p className="text-lg font-bold text-destructive">
                ${(earningsTotals.expense / 1000).toFixed(1)}k
              </p>
              <p className="text-xs text-text-muted">Expense</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={trafficChartData}
            config={trafficChartConfig}
            title="Traffic Sources"
            description="Where your visitors come from"
            centerValue={`${(trafficSources.reduce((sum, s) => sum + s.visitors, 0) / 1000).toFixed(0)}K`}
            centerLabel="Total"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-7">
          <CountrySales
            data={countrySales}
            title="Sales by Country"
          />
        </div>
      </div>
    </div>
  );
}
