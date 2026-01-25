"use client";

import { useState } from "react";
import { BarChart3, Briefcase, ShoppingCart, LayoutDashboard, Phone, FileText, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { AnalyticsDashboard } from "./layouts/analytics-dashboard";
import { CRMDashboard } from "./layouts/crm-dashboard";
import { SalesDashboard } from "./layouts/sales-dashboard";
import { OverviewDashboard } from "./layouts/overview-dashboard";
import { VoiceAgentDashboard } from "./layouts/voice-agent-dashboard";
import { ContentHubDashboard } from "./layouts/content-hub-dashboard";
import { AdminDashboard } from "./layouts/admin-dashboard";

type DashboardType = "overview" | "voice-agent" | "content-hub" | "analytics" | "crm" | "sales" | "admin";

interface DashboardOption {
  id: DashboardType;
  name: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
}

// Map gradient class names to CSS variable names
const _gradientColors: Record<string, [string, string]> = {
  "from-primary to-accent": ["primary", "accent"],
  "from-accent to-success": ["accent", "success"],
  "from-success to-primary": ["success", "primary"],
  "from-warning to-destructive": ["warning", "destructive"],
};

const dashboardOptions: DashboardOption[] = [
  {
    id: "overview",
    name: "Overview",
    description: "General analytics & automations",
    icon: LayoutDashboard,
    gradient: "from-primary to-accent",
  },
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Call metrics & sentiment analysis",
    icon: Phone,
    gradient: "from-accent to-success",
  },
  {
    id: "content-hub",
    name: "Content Hub",
    description: "Publishing & content management",
    icon: FileText,
    gradient: "from-success to-primary",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Traffic, earnings & conversions",
    icon: BarChart3,
    gradient: "from-primary to-accent",
  },
  {
    id: "crm",
    name: "CRM",
    description: "Sales pipeline & leads",
    icon: Briefcase,
    gradient: "from-accent to-success",
  },
  {
    id: "sales",
    name: "Sales",
    description: "E-commerce & orders",
    icon: ShoppingCart,
    gradient: "from-warning to-destructive",
  },
  {
    id: "admin",
    name: "Admin",
    description: "Platform administration",
    icon: Shield,
    gradient: "from-amber-500 to-orange-500",
  },
];

interface DashboardSelectorProps {
  defaultDashboard?: DashboardType;
  className?: string;
}

export function DashboardSelector({
  defaultDashboard = "overview",
  className,
}: DashboardSelectorProps) {
  const [activeDashboard, setActiveDashboard] =
    useState<DashboardType>(defaultDashboard);

  return (
    <div className={cn("flex flex-col h-full", className)}>
      {/* Dashboard Type Selector */}
      <div className="flex items-center justify-center gap-2 px-3 py-2 bg-surface border-b border-border shrink-0">
        {dashboardOptions.map((option) => {
          const Icon = option.icon;
          const isActive = activeDashboard === option.id;

          return (
            <button
              key={option.id}
              onClick={() => setActiveDashboard(option.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all duration-200 text-xs font-medium border",
                isActive
                  ? "bg-primary text-white border-primary"
                  : "bg-surface text-text-muted hover:text-text-primary hover:bg-surface-light border-border"
              )}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{option.name}</span>
            </button>
          );
        })}
      </div>

      {/* Dashboard Content */}
      <div className="flex-1 min-h-0">
        {activeDashboard === "overview" && <OverviewDashboard />}
        {activeDashboard === "voice-agent" && <VoiceAgentDashboard />}
        {activeDashboard === "content-hub" && <ContentHubDashboard />}
        {activeDashboard === "analytics" && <AnalyticsDashboard />}
        {activeDashboard === "crm" && <CRMDashboard />}
        {activeDashboard === "sales" && <SalesDashboard />}
        {activeDashboard === "admin" && <AdminDashboard />}
      </div>
    </div>
  );
}
