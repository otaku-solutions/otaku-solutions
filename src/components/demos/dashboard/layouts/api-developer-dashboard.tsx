"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, RefreshCw } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ApiDeveloperSidebar, type ApiDeveloperView } from "../sidebars/api-developer-sidebar";

const viewTitles: Record<ApiDeveloperView, { title: string; description: string }> = {
  Dashboard: { title: "API Dashboard", description: "Monitor your API performance" },
  Usage: { title: "Usage Analytics", description: "Detailed API usage statistics" },
  Endpoints: { title: "API Endpoints", description: "Manage your API endpoints" },
  Logs: { title: "Request Logs", description: "View recent API requests" },
  Documentation: { title: "Documentation", description: "API reference and guides" },
  Settings: { title: "Settings", description: "Configure your API settings" },
};

// Placeholder view components (to be replaced with actual views in Round 2)
function ApiDeveloperDashboardView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 grid grid-cols-2 md:grid-cols-4 gap-4">
        {["Total API Calls", "Avg Latency", "Error Rate", "Active Keys"].map((title, i) => (
          <div key={i} className="p-4 rounded-xl bg-surface border border-border">
            <p className="text-xs text-text-muted">{title}</p>
            <p className="text-xl font-semibold text-text-primary mt-1">--</p>
          </div>
        ))}
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-48 flex items-center justify-center">
        <p className="text-text-muted">API Calls Chart Placeholder</p>
      </div>
      <div className="animate-item opacity-0 grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-surface border border-border h-40 flex items-center justify-center">
          <p className="text-text-muted">Calls by Endpoint</p>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border h-40 flex items-center justify-center">
          <p className="text-text-muted">Latency by Endpoint</p>
        </div>
      </div>
    </div>
  );
}

function ApiDeveloperUsageView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">Usage Analytics View - Coming Soon</p>
      </div>
    </div>
  );
}

function ApiDeveloperEndpointsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <p className="text-text-muted mb-4">Endpoints Table Placeholder</p>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="py-2 border-b border-border last:border-0 flex justify-between">
            <span className="text-text-secondary text-sm">/api/v1/endpoint-{i}</span>
            <span className="text-text-muted text-xs">--</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ApiDeveloperLogsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <p className="text-text-muted mb-4">Request Logs Placeholder</p>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="py-2 border-b border-border last:border-0 flex justify-between">
            <span className="text-text-secondary text-sm">Request #{i}</span>
            <span className="text-text-muted text-xs">--ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ApiDeveloperDocumentationView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">API Documentation View - Coming Soon</p>
      </div>
    </div>
  );
}

function ApiDeveloperSettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">Settings View - Coming Soon</p>
      </div>
    </div>
  );
}

export function ApiDeveloperDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<ApiDeveloperView>("Dashboard");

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

    // Animate content area
    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(40),
      duration: 400,
      easing: "easeOutExpo",
    });
  }, [activeView]);

  const handleViewChange = (view: ApiDeveloperView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <ApiDeveloperDashboardView />;
      case "Usage":
        return <ApiDeveloperUsageView />;
      case "Endpoints":
        return <ApiDeveloperEndpointsView />;
      case "Logs":
        return <ApiDeveloperLogsView />;
      case "Documentation":
        return <ApiDeveloperDocumentationView />;
      case "Settings":
        return <ApiDeveloperSettingsView />;
      default:
        return <ApiDeveloperDashboardView />;
    }
  };

  return (
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <ApiDeveloperSidebar activeView={activeView} onViewChange={handleViewChange} />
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
                <Calendar className="w-4 h-4" />
                Last 24h
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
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
