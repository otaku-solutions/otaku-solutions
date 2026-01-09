"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, RefreshCw, Menu } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { OverviewSidebar, type OverviewView } from "../sidebars/overview-sidebar";
import {
  OverviewDashboardView,
  OverviewAutomationsView,
  OverviewIntegrationsView,
  OverviewAnalyticsView,
  OverviewNotificationsView,
  OverviewSettingsView,
} from "../views/overview";

// View titles for the header
const viewTitles: Record<OverviewView, { title: string; description: string }> = {
  Dashboard: { title: "Command Center", description: "Your automation and performance overview" },
  Automations: { title: "Automations", description: "Manage and monitor your workflows" },
  Integrations: { title: "Integrations", description: "Connected apps and sync status" },
  Analytics: { title: "Analytics", description: "Detailed performance insights" },
  Notifications: { title: "Notifications", description: "Alerts and system messages" },
  Settings: { title: "Settings", description: "Workspace configuration" },
};

export function OverviewDashboard() {
  const [activeView, setActiveView] = useState<OverviewView>("Dashboard");
  const contentRef = useRef<HTMLDivElement>(null);

  // Animate when view changes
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

  const handleViewChange = (view: OverviewView) => {
    setActiveView(view);
  };

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <OverviewDashboardView />;
      case "Automations":
        return <OverviewAutomationsView />;
      case "Integrations":
        return <OverviewIntegrationsView />;
      case "Analytics":
        return <OverviewAnalyticsView />;
      case "Notifications":
        return <OverviewNotificationsView />;
      case "Settings":
        return <OverviewSettingsView />;
      default:
        return <OverviewDashboardView />;
    }
  };

  return (
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <OverviewSidebar activeView={activeView} onViewChange={handleViewChange} />
      <SidebarInset className="overflow-hidden">
        <div className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
              <SidebarTrigger className="md:hidden h-9 w-9" />
              <div>
                <h1 className="text-lg font-semibold text-text-primary">
                  {viewTitles[activeView].title}
                </h1>
                <p className="text-xs text-text-muted">
                  {viewTitles[activeView].description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="w-4 h-4" />
                Today
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            {renderContent()}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
