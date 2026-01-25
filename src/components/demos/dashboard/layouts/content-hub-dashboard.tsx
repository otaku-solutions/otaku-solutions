"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { DemoSidebarInset, DemoSidebarProvider, DemoSidebarTrigger } from "../demo-sidebar";
import { ContentHubSidebar, type ContentHubView } from "../sidebars/content-hub-sidebar";
import {
  ContentHubDashboardView,
  ContentHubPostsView,
  ContentHubScheduledView,
  ContentHubAnalyticsView,
  ContentHubMediaView,
  ContentHubSettingsView,
} from "../views/content-hub";
import { FileText } from "lucide-react";

export function ContentHubDashboard() {
  const [activeView, setActiveView] = useState<ContentHubView>("Dashboard");
  const contentRef = useRef<HTMLDivElement>(null);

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

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <ContentHubDashboardView />;
      case "Posts":
        return <ContentHubPostsView />;
      case "Scheduled":
        return <ContentHubScheduledView />;
      case "Media":
        return <ContentHubMediaView />;
      case "Analytics":
        return <ContentHubAnalyticsView />;
      case "Settings":
        return <ContentHubSettingsView />;
      default:
        return <ContentHubDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <ContentHubSidebar activeView={activeView} onViewChange={setActiveView} />
      <DemoSidebarInset className="overflow-hidden">
        <div className="flex flex-col h-full">
          <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-4 bg-surface">
            {/* Mobile sidebar trigger */}
            <DemoSidebarTrigger className="md:hidden h-9 w-9" />
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-success" />
              <span className="font-medium text-text-primary">{activeView}</span>
            </div>
          </header>
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-background">
            {renderContent()}
          </div>
        </div>
      </DemoSidebarInset>
    </DemoSidebarProvider>
  );
}
