"use client";

import { Puzzle, CheckCircle2, XCircle, RefreshCw, Plus, ExternalLink, Settings, Zap } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { DonutChartWidget } from "../../widgets/donut-chart-widget";

// Integration stats
const integrationStats = [
  { title: "Connected Apps", value: "12", change: 2, isPositive: true },
  { title: "Active Syncs", value: "847", change: 15.2, isPositive: true },
  { title: "Data Transferred", value: "2.4 GB", change: 8.5, isPositive: true },
  { title: "Sync Success", value: "99.8%", change: 0.3, isPositive: true },
];

// Integration categories for chart
const categoryData = [
  { name: "CRM", value: 35, color: "hsl(var(--primary))" },
  { name: "Marketing", value: 25, color: "hsl(var(--accent))" },
  { name: "Analytics", value: 20, color: "hsl(var(--success))" },
  { name: "Communication", value: 15, color: "hsl(var(--warning))" },
  { name: "Other", value: 5, color: "hsl(var(--destructive))" },
];

const categoryConfig = {
  CRM: { label: "CRM", color: "hsl(var(--primary))" },
  Marketing: { label: "Marketing", color: "hsl(var(--accent))" },
  Analytics: { label: "Analytics", color: "hsl(var(--success))" },
  Communication: { label: "Communication", color: "hsl(var(--warning))" },
  Other: { label: "Other", color: "hsl(var(--destructive))" },
};

// Connected integrations (reduced for compact view)
const connectedIntegrations = [
  { id: 1, name: "Salesforce", category: "CRM", status: "connected", lastSync: "2 min ago", syncs: 234, icon: "SF" },
  { id: 2, name: "HubSpot", category: "Marketing", status: "connected", lastSync: "5 min ago", syncs: 189, icon: "HS" },
  { id: 3, name: "Slack", category: "Communication", status: "connected", lastSync: "1 min ago", syncs: 567, icon: "SL" },
  { id: 4, name: "Stripe", category: "Payments", status: "connected", lastSync: "3 min ago", syncs: 456, icon: "ST" },
];

// Available integrations (reduced for compact view)
const availableIntegrations = [
  { name: "Zendesk", category: "Support", description: "Customer support and ticketing" },
  { name: "Intercom", category: "Communication", description: "Customer messaging platform" },
];

// Sync activity (reduced for compact view)
const recentSyncs = [
  { id: 1, integration: "Salesforce", type: "Contacts", records: 1234, status: "success", time: "Just now" },
  { id: 2, integration: "HubSpot", type: "Deals", records: 89, status: "success", time: "2 min ago" },
  { id: 3, integration: "Slack", type: "Messages", records: 567, status: "success", time: "5 min ago" },
];

export function OverviewIntegrationsView() {
  return (
    <div className="p-3 space-y-3 w-full">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {integrationStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Puzzle : index === 1 ? RefreshCw : index === 2 ? Zap : CheckCircle2}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : index === 3 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Connected Integrations */}
        <div className="animate-item opacity-0 lg:col-span-8 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-text-primary">Connected Integrations</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
              <Plus className="w-4 h-4" />
              Add Integration
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {connectedIntegrations.map((integration) => (
              <div key={integration.id} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light border border-border hover:border-primary/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-primary">{integration.icon}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-text-primary">{integration.name}</p>
                    {integration.status === "connected" ? (
                      <CheckCircle2 className="w-3 h-3 text-success" />
                    ) : (
                      <XCircle className="w-3 h-3 text-destructive" />
                    )}
                  </div>
                  <p className="text-xs text-text-muted">{integration.category} | {integration.syncs} syncs</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-muted">Last sync</p>
                  <p className="text-xs text-text-primary">{integration.lastSync}</p>
                </div>
                <button className="p-1.5 rounded hover:bg-surface transition-colors">
                  <Settings className="w-4 h-4 text-text-muted" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Chart */}
        <div className="animate-item opacity-0 lg:col-span-4 min-w-0">
          <DonutChartWidget
            data={categoryData}
            config={categoryConfig}
            title="By Category"
            description="Integration distribution"
            centerValue="12"
            centerLabel="Apps"
          />
        </div>
      </div>

      {/* Sync Activity and Available */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        {/* Recent Sync Activity */}
        <div className="animate-item opacity-0 lg:col-span-6 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Recent Sync Activity</h3>
          <div className="space-y-2">
            {recentSyncs.map((sync) => (
              <div key={sync.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  sync.status === "success" ? "bg-success/10" : "bg-destructive/10"
                }`}>
                  {sync.status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : (
                    <XCircle className="w-4 h-4 text-destructive" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{sync.integration}</p>
                  <p className="text-xs text-text-muted">{sync.type} | {sync.records.toLocaleString()} records</p>
                </div>
                <span className="text-xs text-text-muted">{sync.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Available Integrations */}
        <div className="animate-item opacity-0 lg:col-span-6 min-w-0 p-3 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-2">Available Integrations</h3>
          <div className="space-y-2">
            {availableIntegrations.map((integration) => (
              <div key={integration.name} className="flex items-center gap-3 p-3 rounded-lg bg-surface-light border border-border hover:border-accent/50 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Puzzle className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{integration.name}</p>
                  <p className="text-xs text-text-muted">{integration.description}</p>
                </div>
                <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm font-medium hover:bg-accent/20 transition-colors">
                  Connect <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
