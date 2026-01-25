"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Filter, Plus, Search, Ticket, Clock, Star, Shield } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { SupportTicketsSidebar, type SupportTicketsView } from "../sidebars/support-tickets-sidebar";
import { StatCard } from "../shared/stat-card";

const viewTitles: Record<SupportTicketsView, { title: string; description: string }> = {
  Dashboard: { title: "Support Dashboard", description: "Overview of support operations" },
  Tickets: { title: "All Tickets", description: "Manage and respond to support tickets" },
  Agents: { title: "Support Agents", description: "Team performance and availability" },
  SLA: { title: "SLA Management", description: "Service level agreements and compliance" },
  Templates: { title: "Response Templates", description: "Canned responses and macros" },
  Settings: { title: "Settings", description: "Configure support preferences" },
};

// Dashboard metrics data
const dashboardMetrics = [
  { title: "Open Tickets", value: "127", change: 8.5, isPositive: false, icon: Ticket, variant: "warning" as const },
  { title: "Avg Resolution", value: "4.2h", change: 12.3, isPositive: true, icon: Clock, variant: "primary" as const },
  { title: "CSAT Score", value: "4.7/5", change: 3.2, isPositive: true, icon: Star, variant: "success" as const },
  { title: "SLA Compliance", value: "94.2%", change: 2.1, isPositive: true, icon: Shield, variant: "accent" as const },
];

// Priority distribution data
const priorityData = [
  { label: "Critical", count: 12, color: "bg-red-500" },
  { label: "High", count: 34, color: "bg-orange-500" },
  { label: "Medium", count: 56, color: "bg-yellow-500" },
  { label: "Low", count: 25, color: "bg-green-500" },
];

function SupportDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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

      {/* Ticket Volume Chart */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Ticket Volume</h3>
        <div className="h-28 flex items-end justify-around gap-1">
          {[65, 45, 80, 55, 90, 70, 85].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-primary rounded-t transition-all hover:bg-primary/80"
                style={{ height: `${h}%` }}
              />
              <span className="text-[10px] text-text-muted">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Priority & Funnel */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">By Priority</h3>
          <div className="space-y-2">
            {priorityData.map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${item.color}`} />
                <span className="text-xs text-text-secondary flex-1">{item.label}</span>
                <span className="text-xs font-medium text-text-primary">{item.count}</span>
                <div className="w-16 h-1.5 bg-border rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${item.color}`} style={{ width: `${(item.count / 56) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Resolution Funnel</h3>
          <div className="space-y-2">
            {[
              { stage: "New", count: 127, color: "bg-primary" },
              { stage: "In Progress", count: 89, color: "bg-accent" },
              { stage: "Pending", count: 34, color: "bg-warning" },
              { stage: "Resolved", count: 156, color: "bg-success" },
            ].map((item, i) => (
              <div key={item.stage} className="flex items-center gap-2">
                <span className="text-xs text-text-muted w-20">{item.stage}</span>
                <div className="flex-1 h-6 rounded overflow-hidden bg-border/50">
                  <div
                    className={`h-full ${item.color} flex items-center justify-end pr-2`}
                    style={{ width: `${(item.count / 156) * 100}%` }}
                  >
                    <span className="text-[10px] font-medium text-white">{item.count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Ticket data with varied statuses
const ticketData = [
  { id: "TKT-001234", subject: "Login issues with SSO", status: "open", priority: "high" },
  { id: "TKT-001233", subject: "Payment not processing", status: "in_progress", priority: "critical" },
  { id: "TKT-001232", subject: "Feature request: Dark mode", status: "pending", priority: "low" },
  { id: "TKT-001231", subject: "API rate limiting errors", status: "resolved", priority: "medium" },
];

const statusStyles = {
  open: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  in_progress: "bg-warning/10 text-warning border-warning/20",
  pending: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  resolved: "bg-success/10 text-success border-success/20",
};

const priorityStyles = {
  critical: "bg-red-500",
  high: "bg-orange-500",
  medium: "bg-yellow-500",
  low: "bg-green-500",
};

function SupportTicketsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search tickets..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-primary placeholder:text-text-muted"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-1" />
          Filter
        </Button>
      </div>
      <div className="animate-item opacity-0 space-y-2">
        {ticketData.map((ticket) => (
          <div key={ticket.id} className="p-3 rounded-xl bg-surface border border-border flex items-center justify-between hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${priorityStyles[ticket.priority as keyof typeof priorityStyles]}`} />
              <div>
                <p className="text-sm font-medium text-text-primary">{ticket.id}</p>
                <p className="text-xs text-text-muted">{ticket.subject}</p>
              </div>
            </div>
            <span className={`px-2 py-1 text-xs rounded-full border ${statusStyles[ticket.status as keyof typeof statusStyles]}`}>
              {ticket.status.replace("_", " ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Agent data with varied colors and statuses
const agentData = [
  { name: "Mike Chen", tickets: 8, status: "online", color: "primary" },
  { name: "Emily Rodriguez", tickets: 12, status: "online", color: "accent" },
  { name: "David Kim", tickets: 5, status: "busy", color: "success" },
  { name: "Lisa Thompson", tickets: 3, status: "online", color: "warning" },
  { name: "James Wilson", tickets: 7, status: "offline", color: "primary" },
  { name: "Sarah Park", tickets: 10, status: "online", color: "accent" },
];

const agentColorStyles = {
  primary: "bg-primary/10 text-primary",
  accent: "bg-accent/10 text-accent",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
};

const statusIndicator = {
  online: "bg-success",
  busy: "bg-warning",
  offline: "bg-gray-400",
};

function SupportAgentsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 grid grid-cols-2 md:grid-cols-3 gap-3">
        {agentData.map((agent) => (
          <div key={agent.name} className="p-3 rounded-xl bg-surface border border-border hover:border-primary/30 transition-colors">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${agentColorStyles[agent.color as keyof typeof agentColorStyles]}`}>
                {agent.name.split(" ").map(n => n[0]).join("")}
              </div>
              <div className={`w-2 h-2 rounded-full ${statusIndicator[agent.status as keyof typeof statusIndicator]}`} />
            </div>
            <p className="text-sm font-medium text-text-primary">{agent.name}</p>
            <p className="text-xs text-text-muted">{agent.tickets} open tickets</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// SLA tier data
const slaTiers = [
  { tier: "Standard", response: "4 hours", resolution: "24 hours", compliance: 94, variant: "default" },
  { tier: "Priority", response: "2 hours", resolution: "8 hours", compliance: 97, variant: "primary" },
  { tier: "Enterprise", response: "30 mins", resolution: "4 hours", compliance: 99, variant: "accent" },
];

const slaVariantStyles = {
  default: "border-border",
  primary: "border-primary/30 bg-primary/5",
  accent: "border-accent/30 bg-accent/5",
};

function SupportSLAView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 space-y-3">
        {slaTiers.map((sla) => (
          <div key={sla.tier} className={`p-4 rounded-xl bg-surface border ${slaVariantStyles[sla.variant as keyof typeof slaVariantStyles]}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-text-primary">{sla.tier}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${sla.compliance >= 97 ? 'bg-success/10 text-success' : sla.compliance >= 90 ? 'bg-warning/10 text-warning' : 'bg-red-500/10 text-red-500'}`}>
                {sla.compliance}% Compliance
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-2 rounded-lg bg-surface-light">
                <p className="text-[10px] text-text-muted">Response Time</p>
                <p className="text-sm font-medium text-text-primary">{sla.response}</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-light">
                <p className="text-[10px] text-text-muted">Resolution Time</p>
                <p className="text-sm font-medium text-text-primary">{sla.resolution}</p>
              </div>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-border overflow-hidden">
              <div className="h-full bg-success rounded-full" style={{ width: `${sla.compliance}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportTemplatesView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex justify-between items-center">
        <h3 className="text-sm font-medium text-text-primary">Response Templates</h3>
        <Button size="sm" variant="outline">
          <Plus className="w-4 h-4 mr-1" />
          Add Template
        </Button>
      </div>
      <div className="animate-item opacity-0 space-y-2">
        {["Initial Response", "Password Reset", "Bug Acknowledgment", "Feature Request", "Billing Clarification", "Resolution Confirmation"].map((template) => (
          <div key={template} className="p-3 rounded-lg bg-surface border border-border">
            <p className="text-sm font-medium text-text-primary">{template}</p>
            <p className="text-xs text-text-muted truncate">Template content preview...</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportSettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 space-y-4">
        {["Notifications", "Auto-Assignment", "Working Hours", "Escalation Rules"].map((setting) => (
          <div key={setting} className="p-4 rounded-lg bg-surface border border-border flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">{setting}</p>
              <p className="text-xs text-text-muted">Configure {setting.toLowerCase()} settings</p>
            </div>
            <Button variant="outline" size="sm">Configure</Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SupportTicketsDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<SupportTicketsView>("Dashboard");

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

  const handleViewChange = (view: SupportTicketsView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <SupportDashboardView />;
      case "Tickets":
        return <SupportTicketsView />;
      case "Agents":
        return <SupportAgentsView />;
      case "SLA":
        return <SupportSLAView />;
      case "Templates":
        return <SupportTemplatesView />;
      case "Settings":
        return <SupportSettingsView />;
      default:
        return <SupportDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <SupportTicketsSidebar activeView={activeView} onViewChange={handleViewChange} />
      <DemoSidebarInset className="overflow-hidden">
        <div ref={containerRef} className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 animate-item opacity-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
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
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
              <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4" />
                New Ticket
              </Button>
            </div>
          </header>

          {/* Main Content - Dynamic based on activeView */}
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            {renderContent()}
          </div>
        </div>
      </DemoSidebarInset>
    </DemoSidebarProvider>
  );
}
