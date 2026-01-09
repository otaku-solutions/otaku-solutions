"use client";

import { UserPlus, FormInput, Code, TrendingUp, Users, Eye, MoreHorizontal } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Lead capture stats
const captureStats = [
  { title: "Total Leads", value: "1,234", change: 12.5, isPositive: true },
  { title: "This Week", value: "89", change: 23.1, isPositive: true },
  { title: "Conversion Rate", value: "34.2%", change: 5.4, isPositive: true },
  { title: "Form Submissions", value: "456", change: 8.7, isPositive: true },
];

// Lead capture forms
const captureForms = [
  { id: 1, name: "Contact Us Form", type: "Contact", submissions: 234, conversion: "38%", status: "active", created: "Dec 15, 2025" },
  { id: 2, name: "Newsletter Signup", type: "Newsletter", submissions: 567, conversion: "45%", status: "active", created: "Nov 20, 2025" },
  { id: 3, name: "Free Trial Request", type: "Trial", submissions: 123, conversion: "28%", status: "active", created: "Jan 2, 2026" },
  { id: 4, name: "Webinar Registration", type: "Event", submissions: 89, conversion: "52%", status: "paused", created: "Dec 28, 2025" },
  { id: 5, name: "Product Demo Request", type: "Demo", submissions: 156, conversion: "41%", status: "active", created: "Dec 10, 2025" },
];

// Lead sources
const leadSources = [
  { source: "Website Forms", leads: 456, percentage: 37 },
  { source: "Landing Pages", leads: 312, percentage: 25 },
  { source: "Social Media", leads: 234, percentage: 19 },
  { source: "Referrals", leads: 145, percentage: 12 },
  { source: "Other", leads: 87, percentage: 7 },
];

// Recent leads
const recentLeads = [
  { id: 1, name: "John Smith", email: "john@example.com", source: "Contact Form", time: "5 min ago" },
  { id: 2, name: "Sarah Johnson", email: "sarah@company.com", source: "Newsletter", time: "12 min ago" },
  { id: 3, name: "Mike Chen", email: "mike@startup.io", source: "Free Trial", time: "25 min ago" },
  { id: 4, name: "Emily Davis", email: "emily@corp.net", source: "Demo Request", time: "1 hour ago" },
];

export function CRMLeadCaptureView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {captureStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Users : index === 1 ? TrendingUp : index === 2 ? TrendingUp : FormInput}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Capture Forms */}
        <div className="animate-item opacity-0 lg:col-span-2 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">Lead Capture Forms</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
              <UserPlus className="w-4 h-4" />
              New Form
            </button>
          </div>
          <div className="space-y-3">
            {captureForms.map((form) => (
              <div key={form.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FormInput className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{form.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-text-muted">{form.type}</span>
                      <span className="text-xs text-text-muted">•</span>
                      <span className="text-xs text-text-muted">{form.created}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-text-primary">{form.submissions}</p>
                    <p className="text-xs text-text-muted">submissions</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-success">{form.conversion}</p>
                    <p className="text-xs text-text-muted">conversion</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    form.status === "active" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {form.status}
                  </span>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Preview">
                      <Eye className="w-4 h-4 text-text-muted" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Copy embed code">
                      <Code className="w-4 h-4 text-text-muted" />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
                  </div>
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
              <div key={source.source}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-text-secondary">{source.source}</span>
                  <span className="text-sm font-medium text-text-primary">{source.leads}</span>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${source.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Leads */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">Recent Leads</h3>
          <button className="text-sm text-primary hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentLeads.map((lead) => (
            <div key={lead.id} className="p-3 rounded-lg bg-surface-light border border-border">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-sm font-medium text-accent">{lead.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{lead.name}</p>
                  <p className="text-xs text-text-muted">{lead.email}</p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <span className="text-xs text-text-muted">{lead.source}</span>
                <span className="text-xs text-text-muted">{lead.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
