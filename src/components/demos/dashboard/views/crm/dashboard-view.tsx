"use client";

import { Users, Briefcase, DollarSign } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { ProgressCard } from "../../widgets/progress-card";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import { TaskListWidget } from "../../widgets/task-list-widget";
import { FunnelChart } from "../../widgets/funnel-chart";
import { DataTableWidget, StatusBadge } from "../../widgets/data-table-widget";
import {
  targetProgress,
  crmMetrics,
  leadsBySource,
  leadsChartConfig,
  tasks,
  pipeline,
  leads,
  statusColors,
  type Lead,
} from "@/lib/demo-data/crm-data";

const metricIcons = [Users, Briefcase, DollarSign];

export function CRMDashboardView() {
  // Convert leads by source for donut chart
  const leadsChartData = leadsBySource.map((source) => ({
    name: source.source,
    value: source.count,
    color: source.color,
  }));

  // Table columns
  const leadsColumns = [
    {
      key: "name" as const,
      label: "Name",
      render: (item: Lead) => (
        <div>
          <p className="font-medium text-text-primary">{item.name}</p>
          <p className="text-xs text-text-muted">{item.email}</p>
        </div>
      ),
    },
    {
      key: "company" as const,
      label: "Company",
      render: (item: Lead) => (
        <span className="text-text-primary">{item.company}</span>
      ),
    },
    {
      key: "status" as const,
      label: "Status",
      render: (item: Lead) => (
        <StatusBadge status={item.status} colorMap={statusColors} />
      ),
    },
    {
      key: "amount" as const,
      label: "Value",
      className: "text-right",
      render: (item: Lead) => (
        <span className="font-medium text-text-primary">
          ${item.amount.toLocaleString()}
        </span>
      ),
    },
  ];

  return (
    <div className="p-3 space-y-3 w-full">
      {/* Top Row: Target + Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
        <div className="animate-item opacity-0">
          <ProgressCard
            current={targetProgress.current}
            goal={targetProgress.goal}
            percentage={targetProgress.percentage}
            daysRemaining={targetProgress.daysRemaining}
          />
        </div>
        {crmMetrics.map((metric, index) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metricIcons[index]}
              trend={{
                value: metric.change,
                isPositive: metric.isPositive,
              }}
              variant={index === 2 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Middle Row: Charts + Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Leads by Source */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={leadsChartData}
            config={leadsChartConfig}
            title="Leads by Source"
            description="Where your leads come from"
            centerValue={String(leadsBySource.reduce((sum, s) => sum + s.count, 0))}
            centerLabel="Total"
          />
        </div>

        {/* Task List */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <TaskListWidget
            tasks={tasks}
            title="Tasks"
          />
        </div>

        {/* Sales Pipeline */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <FunnelChart
            data={pipeline}
            title="Sales Pipeline"
            description="Deal progression stages"
          />
        </div>
      </div>

      {/* Bottom Row: Leads Table */}
      <div className="animate-item opacity-0">
        <DataTableWidget
          data={leads.slice(0, 3)}
          columns={leadsColumns}
          title="Recent Leads"
          description="Your latest sales opportunities"
        />
      </div>
    </div>
  );
}
