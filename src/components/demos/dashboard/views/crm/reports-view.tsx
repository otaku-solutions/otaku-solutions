"use client";

import { FileText, TrendingUp, Users, DollarSign, Download, Calendar, Filter, BarChart3, PieChart, LineChart } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Report stats
const reportStats = [
  { title: "Total Revenue", value: "$124.5K", change: 15.2, isPositive: true },
  { title: "New Leads", value: "1,234", change: 23.1, isPositive: true },
  { title: "Deals Closed", value: "89", change: 8.4, isPositive: true },
  { title: "Conversion Rate", value: "34.2%", change: 5.7, isPositive: true },
];

// Quick reports
const quickReports = [
  { id: 1, name: "Sales Pipeline", icon: BarChart3, description: "Deal stages and revenue forecast" },
  { id: 2, name: "Lead Sources", icon: PieChart, description: "Where your leads come from" },
  { id: 3, name: "Revenue Trends", icon: LineChart, description: "Monthly revenue over time" },
  { id: 4, name: "Team Performance", icon: Users, description: "Sales rep metrics and rankings" },
];

// Top performing deals
const topDeals = [
  { id: 1, company: "TechCorp Inc", value: "$45,000", stage: "Negotiation", probability: "75%", rep: "John S." },
  { id: 2, company: "Global Solutions", value: "$32,500", stage: "Proposal", probability: "60%", rep: "Sarah C." },
  { id: 3, company: "StartupXYZ", value: "$28,000", stage: "Qualified", probability: "45%", rep: "Mike J." },
  { id: 4, company: "Enterprise Ltd", value: "$52,000", stage: "Discovery", probability: "30%", rep: "Emily D." },
];

// Pipeline by stage
const pipelineStages = [
  { stage: "Lead", count: 234, value: "$156K", color: "bg-primary" },
  { stage: "Qualified", count: 156, value: "$234K", color: "bg-accent" },
  { stage: "Proposal", count: 89, value: "$345K", color: "bg-warning" },
  { stage: "Negotiation", count: 45, value: "$289K", color: "bg-success" },
  { stage: "Closed Won", count: 32, value: "$124K", color: "bg-success" },
];

// Lead sources breakdown
const leadSources = [
  { source: "Website", percentage: 35, leads: 432 },
  { source: "Referrals", percentage: 25, leads: 308 },
  { source: "Social Media", percentage: 20, leads: 247 },
  { source: "Email Campaigns", percentage: 15, leads: 185 },
  { source: "Other", percentage: 5, leads: 62 },
];

export function CRMReportsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? DollarSign : index === 1 ? Users : index === 2 ? FileText : TrendingUp}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Download className="w-4 h-4" />
          Export Report
        </button>
      </div>

      {/* Quick Reports */}
      <div className="animate-item opacity-0 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickReports.map((report) => (
          <button
            key={report.id}
            className="p-4 rounded-xl bg-surface border border-border hover:border-primary/50 transition-colors text-left group"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
              <report.icon className="w-5 h-5 text-primary" />
            </div>
            <p className="text-sm font-medium text-text-primary">{report.name}</p>
            <p className="text-xs text-text-muted mt-1">{report.description}</p>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pipeline by Stage */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Pipeline by Stage</h3>
          <div className="space-y-4">
            {pipelineStages.map((stage) => (
              <div key={stage.stage}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-secondary">{stage.stage}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-text-muted">{stage.count} deals</span>
                    <span className="text-sm font-medium text-text-primary">{stage.value}</span>
                  </div>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className={`h-full rounded-full ${stage.color}`}
                    style={{ width: `${(stage.count / 234) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lead Sources */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Lead Sources</h3>
          <div className="space-y-4">
            {leadSources.map((source) => (
              <div key={source.source} className="flex items-center gap-4">
                <div className="w-16 text-right">
                  <span className="text-lg font-bold text-text-primary">{source.percentage}%</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-text-secondary">{source.source}</span>
                    <span className="text-sm text-text-muted">{source.leads} leads</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Deals */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Top Deals in Pipeline</h3>
          <button className="text-sm text-primary hover:underline">View All Deals</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Company</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Value</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Stage</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Probability</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-muted">Rep</th>
              </tr>
            </thead>
            <tbody>
              {topDeals.map((deal) => (
                <tr key={deal.id} className="border-b border-border hover:bg-surface-light transition-colors">
                  <td className="py-3 px-4">
                    <p className="text-sm font-medium text-text-primary">{deal.company}</p>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-success">{deal.value}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-primary/10 text-primary">
                      {deal.stage}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-secondary">{deal.probability}</td>
                  <td className="py-3 px-4 text-sm text-text-secondary">{deal.rep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
