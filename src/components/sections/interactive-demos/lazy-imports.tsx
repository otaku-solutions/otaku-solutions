/**
 * Lazy-loaded Demo Components
 */

import dynamic from "next/dynamic";
import { DemoLoadingState } from "./components/demo-loading-state";
import type { DashboardId, AdminDashboardId } from "./types";

// Dashboard layouts
export const OverviewDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/overview-dashboard").then(
      (mod) => mod.OverviewDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Overview..." /> }
);

export const VoiceAgentDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/voice-agent-dashboard").then(
      (mod) => mod.VoiceAgentDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Voice Agent..." /> }
);

export const ContentHubDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/content-hub-dashboard").then(
      (mod) => mod.ContentHubDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Content Hub..." /> }
);

export const AnalyticsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/analytics-dashboard").then(
      (mod) => mod.AnalyticsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Analytics..." /> }
);

export const CRMDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/crm-dashboard").then(
      (mod) => mod.CRMDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading CRM..." /> }
);

export const SalesDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/sales-dashboard").then(
      (mod) => mod.SalesDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Sales..." /> }
);

// Admin dashboard layouts
export const UserManagementDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/user-management-dashboard").then(
      (mod) => mod.UserManagementDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading User Management..." /> }
);

export const SystemSettingsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/system-settings-dashboard").then(
      (mod) => mod.SystemSettingsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading System Settings..." /> }
);

export const BillingAdminDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/billing-admin-dashboard").then(
      (mod) => mod.BillingAdminDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Billing Admin..." /> }
);

export const ContentModerationDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/content-moderation-dashboard").then(
      (mod) => mod.ContentModerationDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Content Moderation..." /> }
);

export const ApiDeveloperDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/api-developer-dashboard").then(
      (mod) => mod.ApiDeveloperDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading API Developer..." /> }
);

export const SupportTicketsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/support-tickets-dashboard").then(
      (mod) => mod.SupportTicketsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Support Tickets..." /> }
);

// Demo components
export const WorkflowDemo = dynamic(
  () =>
    import("@/components/demos/workflow/workflow-demo").then(
      (mod) => mod.WorkflowDemo
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Workflow Builder..." /> }
);

export const AgentsDemo = dynamic(
  () =>
    import("@/components/demos/agents/agents-demo").then(
      (mod) => mod.AgentsDemo
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Agents..." /> }
);

export const VoiceDemo = dynamic(
  () =>
    import("@/components/demos/voice/voice-demo").then((mod) => mod.VoiceDemo),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Voice AI..." /> }
);

// Component maps for dynamic selection
export const dashboardComponents: Record<DashboardId, React.ComponentType> = {
  overview: OverviewDashboard,
  "voice-agent": VoiceAgentDashboard,
  "content-hub": ContentHubDashboard,
  analytics: AnalyticsDashboard,
  crm: CRMDashboard,
  sales: SalesDashboard,
};

export const adminDashboardComponents: Record<AdminDashboardId, React.ComponentType> = {
  "user-management": UserManagementDashboard,
  "system-settings": SystemSettingsDashboard,
  "billing-admin": BillingAdminDashboard,
  "content-moderation": ContentModerationDashboard,
  "api-developer": ApiDeveloperDashboard,
  "support-tickets": SupportTicketsDashboard,
};
