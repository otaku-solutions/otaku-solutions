"use client";

import { Mail, Send, Users, TrendingUp, Plus, Search, Filter, Eye, MoreHorizontal, Play, Pause } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Campaign stats
const campaignStats = [
  { title: "Total Campaigns", value: "24", change: 4, isPositive: true },
  { title: "Emails Sent", value: "45.2K", change: 18.3, isPositive: true },
  { title: "Open Rate", value: "42.5%", change: 3.2, isPositive: true },
  { title: "Click Rate", value: "8.7%", change: 1.4, isPositive: true },
];

// Active campaigns
const campaigns = [
  { id: 1, name: "Winter Sale Announcement", status: "active", sent: 12500, opened: 5200, clicked: 890, scheduled: "Running", audience: "All Subscribers" },
  { id: 2, name: "New Product Launch", status: "scheduled", sent: 0, opened: 0, clicked: 0, scheduled: "Jan 15, 2026", audience: "Premium Customers" },
  { id: 3, name: "Weekly Newsletter #45", status: "completed", sent: 8900, opened: 4100, clicked: 720, scheduled: "Completed", audience: "Newsletter List" },
  { id: 4, name: "Customer Feedback Survey", status: "active", sent: 3200, opened: 1450, clicked: 380, scheduled: "Running", audience: "Recent Buyers" },
  { id: 5, name: "Holiday Greetings", status: "draft", sent: 0, opened: 0, clicked: 0, scheduled: "Draft", audience: "All Contacts" },
];

// Email templates
const templates = [
  { id: 1, name: "Welcome Email", category: "Onboarding", uses: 234 },
  { id: 2, name: "Product Announcement", category: "Marketing", uses: 156 },
  { id: 3, name: "Monthly Newsletter", category: "Newsletter", uses: 89 },
  { id: 4, name: "Survey Request", category: "Engagement", uses: 67 },
];

// Audience segments
const segments = [
  { id: 1, name: "All Subscribers", count: "15,234" },
  { id: 2, name: "Premium Customers", count: "2,456" },
  { id: 3, name: "Recent Buyers", count: "3,890" },
  { id: 4, name: "Inactive Users", count: "1,234" },
];

export function CRMEmailCampaignsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {campaignStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Mail : index === 1 ? Send : index === 2 ? Eye : TrendingUp}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="flex-1 max-w-md flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search campaigns..."
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          New Campaign
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Campaigns List */}
        <div className="animate-item opacity-0 lg:col-span-8 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Email Campaigns</h3>
          <div className="space-y-3">
            {campaigns.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    campaign.status === "active" ? "bg-success/10" :
                    campaign.status === "scheduled" ? "bg-warning/10" :
                    campaign.status === "completed" ? "bg-primary/10" :
                    "bg-surface border border-border"
                  }`}>
                    <Mail className={`w-5 h-5 ${
                      campaign.status === "active" ? "text-success" :
                      campaign.status === "scheduled" ? "text-warning" :
                      campaign.status === "completed" ? "text-primary" :
                      "text-text-muted"
                    }`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{campaign.name}</p>
                    <p className="text-xs text-text-muted">{campaign.audience}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {campaign.status !== "draft" && campaign.status !== "scheduled" && (
                    <>
                      <div className="text-center">
                        <p className="text-sm font-medium text-text-primary">{campaign.sent.toLocaleString()}</p>
                        <p className="text-xs text-text-muted">sent</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-text-primary">{((campaign.opened / campaign.sent) * 100).toFixed(1)}%</p>
                        <p className="text-xs text-text-muted">opened</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-text-primary">{((campaign.clicked / campaign.sent) * 100).toFixed(1)}%</p>
                        <p className="text-xs text-text-muted">clicked</p>
                      </div>
                    </>
                  )}
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    campaign.status === "active" ? "bg-success/10 text-success" :
                    campaign.status === "scheduled" ? "bg-warning/10 text-warning" :
                    campaign.status === "completed" ? "bg-primary/10 text-primary" :
                    "bg-surface border border-border text-text-muted"
                  }`}>
                    {campaign.scheduled}
                  </span>
                  <div className="flex items-center gap-1">
                    {campaign.status === "active" && (
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Pause">
                        <Pause className="w-4 h-4 text-text-muted" />
                      </button>
                    )}
                    {campaign.status === "draft" && (
                      <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Send">
                        <Play className="w-4 h-4 text-text-muted" />
                      </button>
                    )}
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors">
                      <MoreHorizontal className="w-4 h-4 text-text-muted" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-4 space-y-4">
          {/* Templates */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Templates</h3>
              <button className="text-sm text-primary hover:underline">View All</button>
            </div>
            <div className="space-y-2">
              {templates.map((template) => (
                <div key={template.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-light transition-colors cursor-pointer">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{template.name}</p>
                    <p className="text-xs text-text-muted">{template.category}</p>
                  </div>
                  <span className="text-xs text-text-muted">{template.uses} uses</span>
                </div>
              ))}
            </div>
          </div>

          {/* Audience Segments */}
          <div className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">Audience Segments</h3>
              <button className="text-sm text-primary hover:underline">Manage</button>
            </div>
            <div className="space-y-2">
              {segments.map((segment) => (
                <div key={segment.id} className="flex items-center justify-between p-2 rounded-lg bg-surface-light border border-border">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-primary">{segment.name}</span>
                  </div>
                  <span className="text-sm font-medium text-text-secondary">{segment.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
