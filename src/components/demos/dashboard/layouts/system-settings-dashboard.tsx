"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Plus, Puzzle, Key, Webhook, Settings, Cog, Activity } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { SystemSettingsSidebar, type SystemSettingsView } from "../sidebars/system-settings-sidebar";
import { StatCard } from "../shared/stat-card";
import {
  integrations,
  apiKeys,
  webhooks,
  systemHealth,
  integrationStatusColors,
  apiKeyStatusColors,
  webhookStatusColors,
  systemHealthStatusColors,
} from "@/lib/demo-data/system-settings-data";
import { cn } from "@/lib/utils";

// Dashboard metrics with StatCard-compatible format
const dashboardMetrics = [
  { title: "Integrations", value: "12", change: 8.5, isPositive: true, icon: Puzzle, variant: "primary" as const },
  { title: "API Keys", value: "8", change: 12.3, isPositive: true, icon: Key, variant: "accent" as const },
  { title: "Webhooks", value: "6", change: 5.2, isPositive: true, icon: Webhook, variant: "success" as const },
  { title: "Uptime", value: "99.9%", change: 0.1, isPositive: true, icon: Activity, variant: "success" as const },
];

// Integration icon color palette for variety
const integrationColors = [
  { bg: "from-primary/20 to-primary/10", icon: "text-primary" },
  { bg: "from-accent/20 to-accent/10", icon: "text-accent" },
  { bg: "from-success/20 to-success/10", icon: "text-success" },
  { bg: "from-warning/20 to-warning/10", icon: "text-warning" },
];

const viewTitles: Record<SystemSettingsView, { title: string; description: string }> = {
  Dashboard: { title: "System Overview", description: "Monitor integrations, API usage, and system health" },
  General: { title: "General Settings", description: "Configure general system preferences" },
  Integrations: { title: "Integrations", description: "Manage connected services and apps" },
  "API Keys": { title: "API Keys", description: "Manage API keys and access tokens" },
  Webhooks: { title: "Webhooks", description: "Configure webhook endpoints" },
  Settings: { title: "Advanced Settings", description: "Advanced configuration options" },
};

function SystemSettingsDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Stats Row with StatCard */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {dashboardMetrics.map((metric) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metric.icon}
              trend={{ value: metric.change, isPositive: metric.isPositive }}
              variant={metric.variant}
            />
          </div>
        ))}
      </div>

      {/* System Health */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">System Health</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {systemHealth.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
              <div>
                <div className="text-sm font-medium text-text-primary">{item.service}</div>
                <div className="text-xs text-text-muted">{item.latency}ms latency</div>
              </div>
              <span className={cn("px-2 py-1 rounded-full text-xs border", systemHealthStatusColors[item.status])}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Integrations */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Recent Integrations</h3>
        <div className="space-y-2">
          {integrations.slice(0, 4).map((integration, index) => {
            const colorIndex = index % integrationColors.length;
            const color = integrationColors[colorIndex];
            return (
              <div key={integration.id} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color.bg} flex items-center justify-center`}>
                    <Puzzle className={`w-4 h-4 ${color.icon}`} />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">{integration.name}</div>
                    <div className="text-xs text-text-muted">{integration.lastSync}</div>
                  </div>
                </div>
                <span className={cn("px-2 py-1 rounded-full text-xs border", integrationStatusColors[integration.status])}>
                  {integration.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SystemSettingsGeneralView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-6 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
            <Settings className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">General Settings</h3>
            <p className="text-sm text-text-muted">Configure system-wide preferences</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Organization Name</div>
            <div className="text-sm text-text-muted">Acme Corporation</div>
          </div>
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Timezone</div>
            <div className="text-sm text-text-muted">UTC-8 (Pacific Time)</div>
          </div>
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Default Language</div>
            <div className="text-sm text-text-muted">English (US)</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SystemSettingsIntegrationsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 grid grid-cols-1 md:grid-cols-2 gap-3">
        {integrations.map((integration, index) => {
          const colorIndex = index % integrationColors.length;
          const color = integrationColors[colorIndex];
          return (
            <div key={integration.id} className="p-4 rounded-xl bg-surface border border-border">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color.bg} flex items-center justify-center`}>
                    <Puzzle className={`w-5 h-5 ${color.icon}`} />
                  </div>
                  <div>
                    <div className="font-medium text-text-primary">{integration.name}</div>
                    <div className="text-xs text-text-muted">{integration.description}</div>
                  </div>
                </div>
                <span className={cn("px-2 py-1 rounded-full text-xs border", integrationStatusColors[integration.status])}>
                  {integration.status}
                </span>
              </div>
              <div className="text-xs text-text-muted">Last sync: {integration.lastSync}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SystemSettingsApiKeysView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 space-y-3">
        {apiKeys.map((apiKey) => (
          <div key={apiKey.id} className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Key className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <div className="font-medium text-text-primary">{apiKey.name}</div>
                  <code className="text-xs text-text-muted font-mono">{apiKey.key}</code>
                </div>
              </div>
              <span className={cn("px-2 py-1 rounded-full text-xs border", apiKeyStatusColors[apiKey.status])}>
                {apiKey.status}
              </span>
            </div>
            <div className="flex gap-4 text-xs text-text-muted mt-2">
              <span>Created: {apiKey.createdAt}</span>
              <span>Last used: {apiKey.lastUsed}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemSettingsWebhooksView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 space-y-3">
        {webhooks.map((webhook) => (
          <div key={webhook.id} className="p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
                  <Webhook className="w-4 h-4 text-purple-500" />
                </div>
                <div>
                  <code className="text-sm text-text-primary font-mono">{webhook.url}</code>
                  <div className="flex gap-1 mt-1">
                    {webhook.events.slice(0, 2).map((event, i) => (
                      <span key={i} className="px-2 py-0.5 rounded text-xs bg-background border border-border text-text-muted">
                        {event}
                      </span>
                    ))}
                    {webhook.events.length > 2 && (
                      <span className="px-2 py-0.5 rounded text-xs bg-background border border-border text-text-muted">
                        +{webhook.events.length - 2} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <span className={cn("px-2 py-1 rounded-full text-xs border", webhookStatusColors[webhook.status])}>
                {webhook.status}
              </span>
            </div>
            <div className="flex gap-4 text-xs text-text-muted mt-2">
              <span>Last triggered: {webhook.lastTriggered}</span>
              <span>Success rate: {webhook.successRate}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemSettingsAdvancedView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-6 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-500/20 to-slate-500/20 flex items-center justify-center">
            <Cog className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">Advanced Settings</h3>
            <p className="text-sm text-text-muted">Configure advanced system options</p>
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Rate Limiting</div>
            <div className="text-sm text-text-muted">1000 requests per minute</div>
          </div>
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Data Retention</div>
            <div className="text-sm text-text-muted">90 days</div>
          </div>
          <div className="p-4 rounded-lg bg-background border border-border">
            <div className="text-sm font-medium text-text-primary mb-1">Debug Mode</div>
            <div className="text-sm text-text-muted">Disabled</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SystemSettingsDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<SystemSettingsView>("Dashboard");

  // Initial animation on mount
  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(50),
      duration: 500,
      easing: "easeOutExpo",
    });
  }, []);

  // Animation when view changes
  useEffect(() => {
    if (!contentRef.current) return;

    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(40),
      duration: 400,
      easing: "easeOutExpo",
    });
  }, [activeView]);

  const handleViewChange = (view: SystemSettingsView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <SystemSettingsDashboardView />;
      case "General":
        return <SystemSettingsGeneralView />;
      case "Integrations":
        return <SystemSettingsIntegrationsView />;
      case "API Keys":
        return <SystemSettingsApiKeysView />;
      case "Webhooks":
        return <SystemSettingsWebhooksView />;
      case "Settings":
        return <SystemSettingsAdvancedView />;
      default:
        return <SystemSettingsDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <SystemSettingsSidebar activeView={activeView} onViewChange={handleViewChange} />
      <DemoSidebarInset className="overflow-hidden">
        <div ref={containerRef} className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 animate-item opacity-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              <DemoSidebarTrigger className="md:hidden h-9 w-9" />
              <div>
                <h1 className="text-lg font-semibold text-text-primary">
                  {currentViewInfo.title}
                </h1>
                <p className="text-xs text-text-muted">
                  {currentViewInfo.description}
                </p>
              </div>
            </div>
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              Add New
            </Button>
          </header>

          {/* Main Content */}
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            {renderContent()}
          </div>
        </div>
      </DemoSidebarInset>
    </DemoSidebarProvider>
  );
}
