"use client";

import { Briefcase, DollarSign, TrendingUp, TrendingDown, Clock, CheckCircle2 } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { BarChartWidget } from "../../widgets/bar-chart-widget";
import { FunnelChart } from "../../widgets/funnel-chart";
import { pipeline, leads, statusColors } from "@/lib/demo-data/crm-data";

// Deal stats
const dealStats = [
  { title: "Total Deal Value", value: "$1.24M", change: 12.5, isPositive: true },
  { title: "Avg Deal Size", value: "$42.5K", change: 8.2, isPositive: true },
  { title: "Win Rate", value: "34%", change: 5.1, isPositive: true },
  { title: "Avg Sales Cycle", value: "28 days", change: -3.2, isPositive: true },
];

// Monthly deal data
const monthlyDeals = [
  { month: "Jan", won: 85000, lost: 25000, pending: 45000 },
  { month: "Feb", won: 92000, lost: 18000, pending: 52000 },
  { month: "Mar", won: 78000, lost: 32000, pending: 68000 },
  { month: "Apr", won: 110000, lost: 22000, pending: 48000 },
  { month: "May", won: 95000, lost: 28000, pending: 72000 },
  { month: "Jun", won: 125000, lost: 15000, pending: 55000 },
];

const dealChartConfig = {
  won: { label: "Won", color: "hsl(var(--success))" },
  lost: { label: "Lost", color: "hsl(var(--destructive))" },
  pending: { label: "Pending", color: "hsl(var(--accent))" },
};

// Deals by stage
const dealsByStage = [
  { stage: "Negotiation", deals: 8, value: 245000, color: "hsl(var(--warning))" },
  { stage: "Proposal", deals: 12, value: 380000, color: "hsl(var(--accent))" },
  { stage: "Qualified", deals: 24, value: 520000, color: "hsl(var(--primary))" },
  { stage: "Discovery", deals: 18, value: 290000, color: "hsl(var(--info))" },
];

export function CRMDealsView() {
  // Filter deals that are in negotiation or proposal
  const activeDeals = leads.filter(l => ["negotiation", "proposal", "qualified"].includes(l.status));

  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {dealStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? DollarSign : index === 1 ? Briefcase : index === 2 ? CheckCircle2 : Clock}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Monthly Deals Chart */}
        <div className="animate-item opacity-0 lg:col-span-7">
          <BarChartWidget
            data={monthlyDeals}
            config={dealChartConfig}
            dataKeys={["won", "lost", "pending"]}
            xAxisKey="month"
            title="Deal Performance"
            description="Monthly deal outcomes"
          />
        </div>

        {/* Pipeline Funnel */}
        <div className="animate-item opacity-0 lg:col-span-5">
          <FunnelChart
            data={pipeline}
            title="Sales Pipeline"
            description="Current pipeline stages"
          />
        </div>
      </div>

      {/* Deals by Stage and Active Deals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Deals by Stage */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Deals by Stage</h3>
          <div className="space-y-4">
            {dealsByStage.map((stage) => (
              <div key={stage.stage} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                    <span className="text-sm font-medium text-text-primary">{stage.stage}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-text-primary">
                      ${(stage.value / 1000).toFixed(0)}K
                    </span>
                    <span className="text-xs text-text-muted ml-2">
                      {stage.deals} deals
                    </span>
                  </div>
                </div>
                <div className="h-2 bg-surface-light rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${(stage.value / dealsByStage[0].value) * 100}%`,
                      backgroundColor: stage.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Deals List */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Active Deals</h3>
            <span className="text-xs text-text-muted">{activeDeals.length} deals</span>
          </div>
          <div className="space-y-3">
            {activeDeals.map((deal) => (
              <div key={deal.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-text-primary">{deal.company}</span>
                    <span className={`px-2 py-0.5 rounded text-xs border ${statusColors[deal.status]}`}>
                      {deal.status}
                    </span>
                  </div>
                  <p className="text-xs text-text-muted">{deal.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-text-primary">${deal.amount.toLocaleString()}</p>
                  <div className="flex items-center gap-1 text-xs text-success">
                    <TrendingUp className="w-3 h-3" />
                    High probability
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <div className="w-10 h-10 rounded-lg bg-success/10 mx-auto mb-2 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-success" />
          </div>
          <p className="text-2xl font-bold text-text-primary">28</p>
          <p className="text-xs text-text-muted">Deals Won</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <div className="w-10 h-10 rounded-lg bg-destructive/10 mx-auto mb-2 flex items-center justify-center">
            <TrendingDown className="w-5 h-5 text-destructive" />
          </div>
          <p className="text-2xl font-bold text-text-primary">12</p>
          <p className="text-xs text-text-muted">Deals Lost</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <div className="w-10 h-10 rounded-lg bg-accent/10 mx-auto mb-2 flex items-center justify-center">
            <Clock className="w-5 h-5 text-accent" />
          </div>
          <p className="text-2xl font-bold text-text-primary">42</p>
          <p className="text-xs text-text-muted">In Progress</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
          <div className="w-10 h-10 rounded-lg bg-primary/10 mx-auto mb-2 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <p className="text-2xl font-bold text-text-primary">$140K</p>
          <p className="text-xs text-text-muted">This Month</p>
        </div>
      </div>
    </div>
  );
}
