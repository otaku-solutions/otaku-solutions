"use client";

import { DollarSign, CreditCard, TrendingDown, TrendingUp } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { FunnelChart } from "../../widgets/funnel-chart";
import {
  billingMetrics,
  revenueData,
  revenueChartConfig,
  revenueByPlan,
  planChartConfig,
  conversionFunnel,
} from "@/lib/demo-data/billing-admin-data";

const metricIcons = [DollarSign, CreditCard, TrendingDown, TrendingUp];

export function BillingDashboardView() {
  const planChartData = revenueByPlan.map((plan) => ({
    name: plan.plan,
    value: plan.revenue,
    color: plan.color,
  }));

  const totalRevenue = revenueByPlan.reduce((sum, p) => sum + p.revenue, 0);

  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {billingMetrics.map((metric, index) => (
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
            data={revenueData}
            config={revenueChartConfig}
            dataKeys={["revenue", "subscriptions"]}
            xAxisKey="month"
            title="Revenue Trend"
            description="Monthly recurring revenue"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={planChartData}
            config={planChartConfig}
            title="Revenue by Plan"
            description="Distribution across plans"
            centerValue={`$${(totalRevenue / 1000).toFixed(0)}k`}
            centerLabel="Total"
          />
        </div>
      </div>

      {/* Funnel Row */}
      <div className="animate-item opacity-0">
        <FunnelChart
          data={conversionFunnel}
          title="Conversion Funnel"
          description="Trial to paid conversion"
        />
      </div>
    </div>
  );
}
