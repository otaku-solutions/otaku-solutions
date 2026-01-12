"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Filter, Plus, Search } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { SupportTicketsSidebar, type SupportTicketsView } from "../sidebars/support-tickets-sidebar";

const viewTitles: Record<SupportTicketsView, { title: string; description: string }> = {
  Dashboard: { title: "Support Dashboard", description: "Overview of support operations" },
  Tickets: { title: "All Tickets", description: "Manage and respond to support tickets" },
  Agents: { title: "Support Agents", description: "Team performance and availability" },
  SLA: { title: "SLA Management", description: "Service level agreements and compliance" },
  Templates: { title: "Response Templates", description: "Canned responses and macros" },
  Settings: { title: "Settings", description: "Configure support preferences" },
};

// Placeholder view components (will be replaced in Round 2)
function SupportDashboardView() {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Open Tickets", value: "127", change: "-8.5%" },
          { label: "Avg Resolution", value: "4.2h", change: "-12.3%" },
          { label: "CSAT Score", value: "4.7/5", change: "+3.2%" },
          { label: "SLA Compliance", value: "94.2%", change: "+2.1%" },
        ].map((metric) => (
          <div key={metric.label} className="animate-item opacity-0 p-3 rounded-lg bg-surface border border-border">
            <p className="text-xs text-text-muted">{metric.label}</p>
            <p className="text-lg font-semibold text-text-primary">{metric.value}</p>
            <p className="text-xs text-green-500">{metric.change}</p>
          </div>
        ))}
      </div>
      <div className="animate-item opacity-0 p-4 rounded-lg bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-2">Ticket Volume</h3>
        <div className="h-32 flex items-center justify-center text-text-muted text-sm">
          Chart placeholder - Ticket volume over time
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-lg bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-2">By Priority</h3>
          <div className="h-24 flex items-center justify-center text-text-muted text-sm">
            Donut chart placeholder
          </div>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-lg bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-2">Resolution Funnel</h3>
          <div className="h-24 flex items-center justify-center text-text-muted text-sm">
            Funnel chart placeholder
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportTicketsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search tickets..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-surface border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="w-4 h-4 mr-1" />
          Filter
        </Button>
      </div>
      <div className="animate-item opacity-0 space-y-2">
        {["TKT-001234", "TKT-001233", "TKT-001232", "TKT-001231"].map((ticket) => (
          <div key={ticket} className="p-3 rounded-lg bg-surface border border-border flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">{ticket}</p>
              <p className="text-xs text-text-muted">Sample ticket subject</p>
            </div>
            <span className="px-2 py-1 text-xs rounded-full bg-yellow-500/10 text-yellow-500">In Progress</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportAgentsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 grid grid-cols-2 md:grid-cols-3 gap-3">
        {["Mike Chen", "Emily Rodriguez", "David Kim", "Lisa Thompson", "James Wilson", "Sarah Park"].map((agent) => (
          <div key={agent} className="p-3 rounded-lg bg-surface border border-border">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                {agent.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <p className="text-sm font-medium text-text-primary">{agent}</p>
            <p className="text-xs text-text-muted">8 open tickets</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportSLAView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 space-y-3">
        {["Standard", "Priority", "Enterprise"].map((tier) => (
          <div key={tier} className="p-4 rounded-lg bg-surface border border-border">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-primary">{tier}</h3>
              <span className="text-xs text-green-500">94% Compliance</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs text-text-muted">
              <div>Response: 4 hours</div>
              <div>Resolution: 24 hours</div>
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
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <SupportTicketsSidebar activeView={activeView} onViewChange={handleViewChange} />
      <SidebarInset className="overflow-hidden">
        <div ref={containerRef} className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 animate-item opacity-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
              <SidebarTrigger className="md:hidden h-9 w-9" />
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
              <Button size="sm" className="gap-2 bg-amber-500 hover:bg-amber-600">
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
      </SidebarInset>
    </SidebarProvider>
  );
}
