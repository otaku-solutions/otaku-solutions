"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { RefreshCw, Filter, Shield, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { ContentModerationSidebar, type ContentModerationView } from "../sidebars/content-moderation-sidebar";

const viewTitles: Record<ContentModerationView, { title: string; description: string }> = {
  Dashboard: { title: "Moderation Overview", description: "Monitor content moderation activity" },
  Queue: { title: "Review Queue", description: "Items pending moderation review" },
  Flagged: { title: "Flagged Content", description: "Content flagged for policy violations" },
  Reports: { title: "User Reports", description: "Community-submitted reports" },
  Users: { title: "User Management", description: "Manage user accounts and actions" },
  Settings: { title: "Settings", description: "Configure moderation rules" },
};

// Placeholder Dashboard View
function ModerationDashboardView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Pending Review", value: "47", icon: Clock, color: "text-yellow-500" },
          { label: "Flagged Today", value: "23", icon: AlertTriangle, color: "text-red-500" },
          { label: "Resolved", value: "312", icon: CheckCircle, color: "text-green-500" },
          { label: "Avg Response", value: "4.2m", icon: Shield, color: "text-blue-500" },
        ].map((stat, i) => (
          <div key={i} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
              <span className="text-xs text-text-muted">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Placeholder Charts */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-48">
          <h3 className="text-sm font-medium text-text-primary mb-4">Moderation Volume</h3>
          <div className="h-32 flex items-end justify-around gap-2">
            {[65, 45, 80, 55, 70, 40, 60].map((h, i) => (
              <div key={i} className="flex-1 bg-primary/20 rounded-t" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-48">
          <h3 className="text-sm font-medium text-text-primary mb-4">Content Types</h3>
          <div className="flex items-center justify-center h-32">
            <div className="w-24 h-24 rounded-full border-8 border-primary/30 border-t-primary border-r-accent" />
          </div>
        </div>
      </div>

      {/* Recent Queue Items */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Recent Queue Items</h3>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">Content item #{i}</p>
                  <p className="text-xs text-text-muted">Flagged for review</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Review</Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Placeholder Queue View
function ModerationQueueView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <p className="text-sm text-text-muted">47 items pending review</p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">Queue Item #{i}</p>
                  <p className="text-xs text-text-muted mb-2">Type: Image | Priority: High</p>
                  <p className="text-xs text-text-secondary">Flagged by AI System - {i * 2} min ago</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="text-green-500 border-green-500/20">Approve</Button>
                <Button size="sm" variant="outline" className="text-red-500 border-red-500/20">Reject</Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Placeholder Flagged View
function ModerationFlaggedView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <p className="text-sm text-text-muted">23 flagged items</p>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border border-l-4 border-l-red-500">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-text-primary">Flagged Content #{i}</p>
                <p className="text-xs text-text-muted">Reason: Policy violation</p>
              </div>
              <span className="px-2 py-1 text-xs rounded-full bg-red-500/10 text-red-500 border border-red-500/20">
                High Priority
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Placeholder Reports View
function ModerationReportsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <p className="text-sm text-text-muted">10 open reports</p>
      </div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-xs font-medium text-blue-500">
                  U{i}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">Report from User #{i}</p>
                  <p className="text-xs text-text-muted">Reported: Harassment</p>
                </div>
              </div>
              <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
                Open
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Placeholder Users View
function ModerationUsersView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <p className="text-sm text-text-muted">User management and moderation actions</p>
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Moderator Team</h3>
        <div className="space-y-3">
          {["Jordan Mitchell", "Casey Williams", "Riley Anderson", "Morgan Davis"].map((name, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary">
                  {name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{name}</p>
                  <p className="text-xs text-text-muted">Reviewed: {150 - i * 20} items</p>
                </div>
              </div>
              <span className="text-xs text-text-muted">{(2.5 + i * 0.5).toFixed(1)}m avg</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Placeholder Settings View
function ModerationSettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Moderation Settings</h3>
        <div className="space-y-4">
          {[
            "Auto-flag sensitive content",
            "Enable AI moderation",
            "Require two-step approval for rejections",
            "Send notifications for high-priority items",
          ].map((setting, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-background border border-border">
              <span className="text-sm text-text-primary">{setting}</span>
              <div className={`w-10 h-6 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-border'} relative`}>
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${i % 2 === 0 ? 'right-1' : 'left-1'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContentModerationDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<ContentModerationView>("Dashboard");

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

  const handleViewChange = (view: ContentModerationView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <ModerationDashboardView />;
      case "Queue":
        return <ModerationQueueView />;
      case "Flagged":
        return <ModerationFlaggedView />;
      case "Reports":
        return <ModerationReportsView />;
      case "Users":
        return <ModerationUsersView />;
      case "Settings":
        return <ModerationSettingsView />;
      default:
        return <ModerationDashboardView />;
    }
  };

  return (
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <ContentModerationSidebar activeView={activeView} onViewChange={handleViewChange} />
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
