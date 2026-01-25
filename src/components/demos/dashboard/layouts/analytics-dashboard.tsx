"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Download } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { AnalyticsSidebar, type AnalyticsView } from "../sidebars/analytics-sidebar";
import {
  AnalyticsDashboardView,
  AnalyticsAnalyticsView,
  AnalyticsAudienceView,
  AnalyticsTrafficView,
  AnalyticsPerformanceView,
  AnalyticsReportsView,
  AnalyticsSettingsView,
} from "../views/analytics";

const viewTitles: Record<AnalyticsView, { title: string; description: string }> = {
  Dashboard: { title: "Website Analytics", description: "Track your website performance" },
  Analytics: { title: "Traffic Analytics", description: "Detailed traffic analysis and insights" },
  Audience: { title: "Audience Insights", description: "Understand your visitors" },
  Traffic: { title: "Traffic Sources", description: "Where your visitors come from" },
  Performance: { title: "Performance", description: "Site speed and optimization" },
  Reports: { title: "Reports", description: "Generated reports and exports" },
  Settings: { title: "Settings", description: "Configure your analytics" },
};

export function AnalyticsDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<AnalyticsView>("Dashboard");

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

  const handleViewChange = (view: AnalyticsView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <AnalyticsDashboardView />;
      case "Analytics":
        return <AnalyticsAnalyticsView />;
      case "Audience":
        return <AnalyticsAudienceView />;
      case "Traffic":
        return <AnalyticsTrafficView />;
      case "Performance":
        return <AnalyticsPerformanceView />;
      case "Reports":
        return <AnalyticsReportsView />;
      case "Settings":
        return <AnalyticsSettingsView />;
      default:
        return <AnalyticsDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <AnalyticsSidebar activeView={activeView} onViewChange={handleViewChange} />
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
                Last 7 days
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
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
