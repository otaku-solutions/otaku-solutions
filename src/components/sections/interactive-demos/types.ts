/**
 * Interactive Demos Types
 */

import type { LucideIcon } from "lucide-react";

export type DashboardId =
  | "overview"
  | "voice-agent"
  | "content-hub"
  | "analytics"
  | "crm"
  | "sales";

export type AdminDashboardId =
  | "user-management"
  | "system-settings"
  | "billing-admin"
  | "content-moderation"
  | "api-developer"
  | "support-tickets";

export interface DemoOption {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  featured?: boolean;
}

export interface BentoCardProps {
  option: DemoOption;
  onClick: () => void;
  size?: "large" | "small";
  description?: string;
}

export type TabId = "workflows" | "dashboards" | "agents" | "voice" | "admin";

export interface TabConfig {
  id: TabId;
  label: string;
  icon: LucideIcon;
}

export type ModeDescriptions = Record<string, Record<string, string>>;
