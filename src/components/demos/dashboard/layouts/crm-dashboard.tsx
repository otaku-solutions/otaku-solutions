"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Plus } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { CRMSidebar, type CRMView } from "../sidebars/crm-sidebar";
import {
  CRMDashboardView,
  CRMContactsView,
  CRMDealsView,
  CRMTasksView,
  CRMLeadCaptureView,
  CRMEmailCampaignsView,
  CRMReportsView,
  CRMSettingsView,
} from "../views/crm";

const viewTitles: Record<CRMView, { title: string; description: string }> = {
  Dashboard: { title: "CRM Dashboard", description: "Manage your sales pipeline" },
  Contacts: { title: "Contacts", description: "Manage your contact database" },
  Deals: { title: "Deals", description: "Track and manage deals" },
  Tasks: { title: "Tasks", description: "Your task management" },
  "Lead Capture": { title: "Lead Capture", description: "Capture new leads" },
  "Email Campaigns": { title: "Email Campaigns", description: "Manage email outreach" },
  Reports: { title: "Reports", description: "Analytics and reports" },
  Settings: { title: "Settings", description: "CRM configuration" },
};

export function CRMDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<CRMView>("Dashboard");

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

  const handleViewChange = (view: CRMView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <CRMDashboardView />;
      case "Contacts":
        return <CRMContactsView />;
      case "Deals":
        return <CRMDealsView />;
      case "Tasks":
        return <CRMTasksView />;
      case "Lead Capture":
        return <CRMLeadCaptureView />;
      case "Email Campaigns":
        return <CRMEmailCampaignsView />;
      case "Reports":
        return <CRMReportsView />;
      case "Settings":
        return <CRMSettingsView />;
      default:
        return <CRMDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <CRMSidebar activeView={activeView} onViewChange={handleViewChange} />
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
                <Calendar className="w-4 h-4" />
                This Month
              </Button>
              <Button size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Add Lead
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
