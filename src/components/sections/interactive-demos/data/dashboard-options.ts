/**
 * Dashboard Options Data
 */

import {
  LayoutDashboard,
  Phone,
  FileText,
  BarChart3,
  Briefcase,
  ShoppingCart,
  Users,
  Settings,
  CreditCard,
  Shield,
  Code,
  Headphones,
} from "lucide-react";
import type { DemoOption, DashboardId, AdminDashboardId } from "../types";

export const dashboardOptions: (DemoOption & { id: DashboardId })[] = [
  {
    id: "overview",
    name: "Overview",
    description: "General analytics & automations",
    icon: LayoutDashboard,
    featured: true,
  },
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Call metrics & sentiment",
    icon: Phone,
  },
  {
    id: "content-hub",
    name: "Content Hub",
    description: "Publishing & content",
    icon: FileText,
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Traffic & conversions",
    icon: BarChart3,
  },
  {
    id: "crm",
    name: "CRM",
    description: "Sales pipeline & leads",
    icon: Briefcase,
  },
  {
    id: "sales",
    name: "Sales",
    description: "E-commerce & orders",
    icon: ShoppingCart,
  },
];

export const adminDashboardOptions: (DemoOption & { id: AdminDashboardId })[] = [
  {
    id: "user-management",
    name: "User Management",
    description: "Users, roles & permissions",
    icon: Users,
    featured: true,
  },
  {
    id: "system-settings",
    name: "System Settings",
    description: "App config & integrations",
    icon: Settings,
  },
  {
    id: "billing-admin",
    name: "Billing Admin",
    description: "Subscriptions & invoices",
    icon: CreditCard,
  },
  {
    id: "content-moderation",
    name: "Content Moderation",
    description: "Review queues & flags",
    icon: Shield,
  },
  {
    id: "api-developer",
    name: "API Developer",
    description: "API usage & endpoints",
    icon: Code,
  },
  {
    id: "support-tickets",
    name: "Support Tickets",
    description: "Helpdesk management",
    icon: Headphones,
  },
];
