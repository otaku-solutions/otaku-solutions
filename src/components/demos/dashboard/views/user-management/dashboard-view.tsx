"use client";

import { Users, UserCheck, UserPlus, UserX } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { AreaChartWidget } from "../../widgets/area-chart-widget";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";
import {
  userMetrics,
  userGrowthData,
  userGrowthChartConfig,
  roleDistribution,
  roleDistributionChartConfig,
  activityLogs,
} from "@/lib/demo-data/user-management-data";

const metricIcons = [Users, UserCheck, UserPlus, UserX];

export function UserManagementDashboardView() {
  const roleChartData = roleDistribution.map((role) => ({
    name: role.role,
    value: role.count,
    color: role.color,
  }));

  const totalUsers = roleDistribution.reduce((sum, r) => sum + r.count, 0);

  return (
    <div className="p-3 space-y-3">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {userMetrics.map((metric, index) => (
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
            data={userGrowthData}
            config={userGrowthChartConfig}
            dataKeys={["users", "active"]}
            xAxisKey="month"
            title="User Growth"
            description="Total and active users over time"
          />
        </div>

        <div className="animate-item opacity-0 lg:col-span-5">
          <DonutChartWidget
            data={roleChartData}
            config={roleDistributionChartConfig}
            title="Users by Role"
            description="Distribution across roles"
            centerValue={totalUsers.toLocaleString()}
            centerLabel="Total"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-3">Recent Activity</h3>
          <div className="space-y-2">
            {activityLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between p-2 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Users className="w-4 h-4 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{log.userName}</p>
                    <p className="text-xs text-text-muted">{log.action} - {log.target}</p>
                  </div>
                </div>
                <span className="text-xs text-text-muted">{log.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
