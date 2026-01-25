"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Download } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { AdminSidebar, type AdminView } from "../sidebars/admin-sidebar";
import {
  AdminDashboardView,
  AdminVoiceView,
  AdminUsersView,
  AdminSettingsView,
} from "../views/admin";

const viewTitles: Record<AdminView, { title: string; description: string }> = {
  Dashboard: { title: "Admin Dashboard", description: "Platform analytics and metrics" },
  "Voice AI": { title: "Voice AI", description: "Voice agent metrics and performance" },
  Users: { title: "User Management", description: "Manage platform users" },
  Settings: { title: "Settings", description: "Platform configuration" },
};

export function AdminDashboard() {
  const [activeView, setActiveView] = useState<AdminView>("Dashboard");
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

  const handleViewChange = (view: AdminView) => {
    setActiveView(view);
  };

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <AdminDashboardView />;
      case "Voice AI":
        return <AdminVoiceView />;
      case "Users":
        return <AdminUsersView />;
      case "Settings":
        return <AdminSettingsView />;
      default:
        return <AdminDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <AdminSidebar activeView={activeView} onViewChange={handleViewChange} />
      <DemoSidebarInset className="overflow-hidden">
        <div className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              <DemoSidebarTrigger className="md:hidden h-9 w-9" />
              <div>
                <h1 className="text-lg font-semibold text-text-primary">
                  {viewTitles[activeView].title}
                </h1>
                <p className="text-xs text-text-muted">
                  {viewTitles[activeView].description}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              Export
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
