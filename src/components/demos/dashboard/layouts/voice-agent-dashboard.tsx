"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { RefreshCw } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { VoiceAgentSidebar, type VoiceAgentView } from "../sidebars/voice-agent-sidebar";
import {
  VoiceAgentDashboardView,
  VoiceAgentCallsView,
  VoiceAgentAgentsView,
  VoiceAgentAnalyticsView,
  VoiceAgentTranscriptsView,
  VoiceAgentSettingsView } from "../views/voice-agent";

// View titles for the header
const viewTitles: Record<VoiceAgentView, { title: string; description: string }> = {
  Dashboard: { title: "Voice Agent Dashboard", description: "Real-time call center metrics" },
  Calls: { title: "Call Log", description: "View and manage all calls" },
  Agents: { title: "AI Agents", description: "Manage voice agent fleet" },
  Transcripts: { title: "Transcripts", description: "Call recordings and transcripts" },
  Analytics: { title: "Analytics", description: "Deep dive into performance data" },
  Settings: { title: "Settings", description: "Voice agent configuration" } };

export function VoiceAgentDashboard() {
  const [activeView, setActiveView] = useState<VoiceAgentView>("Dashboard");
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
      easing: "easeOutExpo" });
  }, [activeView]);

  const handleViewChange = (view: VoiceAgentView) => {
    setActiveView(view);
  };

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <VoiceAgentDashboardView />;
      case "Calls":
        return <VoiceAgentCallsView />;
      case "Agents":
        return <VoiceAgentAgentsView />;
      case "Analytics":
        return <VoiceAgentAnalyticsView />;
      case "Transcripts":
        return <VoiceAgentTranscriptsView />;
      case "Settings":
        return <VoiceAgentSettingsView />;
      default:
        return <VoiceAgentDashboardView />;
    }
  };

  return (
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <VoiceAgentSidebar activeView={activeView} onViewChange={handleViewChange} />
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
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-success/10 border border-success/20">
                <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-sm text-success font-medium">Live</span>
              </div>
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
