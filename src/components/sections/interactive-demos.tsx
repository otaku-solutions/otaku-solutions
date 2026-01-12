"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import anime from "animejs";
import {
  BarChart3,
  GitBranch,
  Play,
  LayoutDashboard,
  Phone,
  FileText,
  Briefcase,
  ShoppingCart,
  Mail,
  Database,
  Users,
  MessageSquare,
  ArrowLeft,
  Bot,
  Search,
  Code,
  Headphones,
  Settings,
  CreditCard,
  Shield,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// Enhanced loading state component with staged messages
function DemoLoadingState({ label }: { label: string }) {
  const [stage, setStage] = useState(0);
  const stages = [
    "Initializing...",
    "Loading components...",
    "Preparing interface...",
    label,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setStage((s) => (s < stages.length - 1 ? s + 1 : s));
    }, 400);
    return () => clearInterval(interval);
  }, [stages.length]);

  return (
    <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] flex flex-col items-center justify-center bg-background">
      {/* Animated bouncing dots */}
      <div className="flex items-center gap-2 mb-4">
        <div
          className="w-2 h-2 rounded-full bg-primary animate-bounce"
          style={{ animationDelay: "0ms" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-primary animate-bounce"
          style={{ animationDelay: "150ms" }}
        />
        <div
          className="w-2 h-2 rounded-full bg-primary animate-bounce"
          style={{ animationDelay: "300ms" }}
        />
      </div>
      {/* Stage text with fade transition */}
      <span className="text-text-muted text-sm font-mono transition-opacity duration-200">
        {stages[stage]}
      </span>
    </div>
  );
}

// Dynamic imports for dashboard layouts with SSR disabled
const OverviewDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/overview-dashboard").then(
      (mod) => mod.OverviewDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Overview..." /> }
);

const VoiceAgentDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/voice-agent-dashboard").then(
      (mod) => mod.VoiceAgentDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Voice Agent..." /> }
);

const ContentHubDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/content-hub-dashboard").then(
      (mod) => mod.ContentHubDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Content Hub..." /> }
);

const AnalyticsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/analytics-dashboard").then(
      (mod) => mod.AnalyticsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Analytics..." /> }
);

const CRMDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/crm-dashboard").then(
      (mod) => mod.CRMDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading CRM..." /> }
);

const SalesDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/sales-dashboard").then(
      (mod) => mod.SalesDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Sales..." /> }
);

const WorkflowDemo = dynamic(
  () =>
    import("@/components/demos/workflow/workflow-demo").then(
      (mod) => mod.WorkflowDemo
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Workflow Builder..." /> }
);

const AgentsDemo = dynamic(
  () =>
    import("@/components/demos/agents/agents-demo").then(
      (mod) => mod.AgentsDemo
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Agents..." /> }
);

const VoiceDemo = dynamic(
  () =>
    import("@/components/demos/voice/voice-demo").then(
      (mod) => mod.VoiceDemo
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Voice AI..." /> }
);

// Admin Dashboard dynamic imports
const UserManagementDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/user-management-dashboard").then(
      (mod) => mod.UserManagementDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading User Management..." /> }
);

const SystemSettingsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/system-settings-dashboard").then(
      (mod) => mod.SystemSettingsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading System Settings..." /> }
);

const BillingAdminDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/billing-admin-dashboard").then(
      (mod) => mod.BillingAdminDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Billing Admin..." /> }
);

const ContentModerationDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/content-moderation-dashboard").then(
      (mod) => mod.ContentModerationDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Content Moderation..." /> }
);

const ApiDeveloperDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/api-developer-dashboard").then(
      (mod) => mod.ApiDeveloperDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading API Developer..." /> }
);

const SupportTicketsDashboard = dynamic(
  () =>
    import("@/components/demos/dashboard/layouts/support-tickets-dashboard").then(
      (mod) => mod.SupportTicketsDashboard
    ),
  { ssr: false, loading: () => <DemoLoadingState label="Loading Support Tickets..." /> }
);

// Dashboard options data
type DashboardId = "overview" | "voice-agent" | "content-hub" | "analytics" | "crm" | "sales";

const dashboardOptions: {
  id: DashboardId;
  name: string;
  description: string;
  icon: typeof LayoutDashboard;
  color: "primary" | "success" | "accent" | "warning";
  featured?: boolean;
}[] = [
  {
    id: "overview",
    name: "Overview",
    description: "General analytics & automations",
    icon: LayoutDashboard,
    color: "primary",
    featured: true,
  },
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Call metrics & sentiment",
    icon: Phone,
    color: "success",
  },
  {
    id: "content-hub",
    name: "Content Hub",
    description: "Publishing & content",
    icon: FileText,
    color: "accent",
  },
  {
    id: "analytics",
    name: "Analytics",
    description: "Traffic & conversions",
    icon: BarChart3,
    color: "primary",
  },
  {
    id: "crm",
    name: "CRM",
    description: "Sales pipeline & leads",
    icon: Briefcase,
    color: "success",
  },
  {
    id: "sales",
    name: "Sales",
    description: "E-commerce & orders",
    icon: ShoppingCart,
    color: "warning",
  },
];

// Workflow options data
const workflowOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Phone;
  color: "primary" | "success" | "accent" | "warning";
  featured?: boolean;
}[] = [
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Inbound calls, lead qualification & routing",
    icon: Phone,
    color: "success",
    featured: true,
  },
  {
    id: "email-automation",
    name: "Email Automation",
    description: "Process emails & auto-respond",
    icon: Mail,
    color: "accent",
  },
  {
    id: "data-pipeline",
    name: "Data Pipeline",
    description: "ETL & scheduled processing",
    icon: Database,
    color: "primary",
  },
  {
    id: "lead-qualifier",
    name: "Lead Qualifier",
    description: "AI scoring & CRM routing",
    icon: Users,
    color: "warning",
  },
  {
    id: "customer-support",
    name: "Support Bot",
    description: "Ticket analysis & AI response",
    icon: MessageSquare,
    color: "accent",
  },
];

// Agent options data
const agentOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Bot;
  color: "primary" | "success" | "accent" | "warning";
  featured?: boolean;
}[] = [
  {
    id: "general",
    name: "General",
    description: "Multi-agent workspace with all specialists",
    icon: Bot,
    color: "primary",
    featured: true,
  },
  {
    id: "research-project",
    name: "Research Team",
    description: "Research & analysis agents",
    icon: Search,
    color: "accent",
  },
  {
    id: "code-review",
    name: "Dev Team",
    description: "Code review & technical agents",
    icon: Code,
    color: "success",
  },
  {
    id: "content-hub",
    name: "Content Team",
    description: "Writing & content creation agents",
    icon: Headphones,
    color: "warning",
  },
];

// Voice AI options data
const voiceOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Phone;
  color: "primary" | "success" | "accent" | "warning";
  featured?: boolean;
}[] = [
  {
    id: "customer-support",
    name: "Customer Support",
    description: "AI agent helping with product issues",
    icon: Headphones,
    color: "success",
    featured: true,
  },
  {
    id: "sales-assistant",
    name: "Sales Assistant",
    description: "AI agent handling sales inquiries",
    icon: Briefcase,
    color: "primary",
  },
  {
    id: "appointment-booking",
    name: "Appointment Booking",
    description: "AI agent scheduling consultations",
    icon: Phone,
    color: "accent",
  },
  {
    id: "technical-support",
    name: "Technical Support",
    description: "AI agent resolving technical issues",
    icon: Code,
    color: "warning",
  },
];

// Dashboard component map
const dashboardComponents: Record<DashboardId, React.ComponentType> = {
  overview: OverviewDashboard,
  "voice-agent": VoiceAgentDashboard,
  "content-hub": ContentHubDashboard,
  analytics: AnalyticsDashboard,
  crm: CRMDashboard,
  sales: SalesDashboard,
};

// Admin Dashboard options data
type AdminDashboardId = "user-management" | "system-settings" | "billing-admin" | "content-moderation" | "api-developer" | "support-tickets";

const adminDashboardOptions: {
  id: AdminDashboardId;
  name: string;
  description: string;
  icon: typeof Users;
  color: "primary" | "success" | "accent" | "warning";
  featured?: boolean;
}[] = [
  {
    id: "user-management",
    name: "User Management",
    description: "Users, roles & permissions",
    icon: Users,
    color: "warning",
    featured: true,
  },
  {
    id: "system-settings",
    name: "System Settings",
    description: "App config & integrations",
    icon: Settings,
    color: "warning",
  },
  {
    id: "billing-admin",
    name: "Billing Admin",
    description: "Subscriptions & invoices",
    icon: CreditCard,
    color: "warning",
  },
  {
    id: "content-moderation",
    name: "Content Moderation",
    description: "Review queues & flags",
    icon: Shield,
    color: "warning",
  },
  {
    id: "api-developer",
    name: "API Developer",
    description: "API usage & endpoints",
    icon: Code,
    color: "warning",
  },
  {
    id: "support-tickets",
    name: "Support Tickets",
    description: "Helpdesk management",
    icon: Headphones,
    color: "warning",
  },
];

// Admin Dashboard component map
const adminDashboardComponents: Record<AdminDashboardId, React.ComponentType> = {
  "user-management": UserManagementDashboard,
  "system-settings": SystemSettingsDashboard,
  "billing-admin": BillingAdminDashboard,
  "content-moderation": ContentModerationDashboard,
  "api-developer": ApiDeveloperDashboard,
  "support-tickets": SupportTicketsDashboard,
};

interface BentoCardProps {
  option: typeof dashboardOptions[0] | typeof workflowOptions[0];
  onClick: () => void;
  size?: "large" | "small";
}

function BentoCard({ option, onClick, size = "small" }: BentoCardProps) {
  const Icon = option.icon;
  const colorClasses = {
    primary: "border-l-primary hover:bg-primary/5 group-hover:text-primary",
    success: "border-l-success hover:bg-success/5 group-hover:text-success",
    accent: "border-l-accent hover:bg-accent/5 group-hover:text-accent",
    warning: "border-l-warning hover:bg-warning/5 group-hover:text-warning",
  };

  const iconBgClasses = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    accent: "bg-accent/10 text-accent",
    warning: "bg-warning/10 text-warning",
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative text-left p-4 rounded-xl bg-surface/50 backdrop-blur-sm border border-border border-l-4 transition-all duration-300 hover:shadow-lg hover:scale-[1.02]",
        colorClasses[option.color],
        size === "large" && "p-6"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
            iconBgClasses[option.color]
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-semibold text-text-primary group-hover:text-inherit transition-colors font-mono text-sm">
            {option.name}
          </h4>
          <p className="text-xs text-text-muted mt-0.5 line-clamp-2">
            {option.description}
          </p>
        </div>
      </div>

      {/* Hover indicator */}
      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <Play className="w-4 h-4 text-text-muted" />
      </div>
    </button>
  );
}

export function InteractiveDemos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<"dashboards" | "agents" | "workflows" | "voice" | "admin">("workflows");
  const [selectedDashboard, setSelectedDashboard] = useState<DashboardId | null>(null);
  const [selectedAdminDashboard, setSelectedAdminDashboard] = useState<AdminDashboardId | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);

  // Reset selection when tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value as "dashboards" | "agents" | "workflows" | "voice" | "admin");
    setSelectedDashboard(null);
    setSelectedAdminDashboard(null);
    setSelectedAgent(null);
    setSelectedWorkflow(null);
    setSelectedVoice(null);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [20, 0],
              delay: anime.stagger(100),
              duration: 600,
              easing: "easeOutCubic",
            });

            anime({
              targets: contentRef.current,
              opacity: [0, 1],
              translateY: [30, 0],
              scale: [0.98, 1],
              duration: 800,
              delay: 300,
              easing: "easeOutCubic",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Check if we're viewing a demo
  const isViewingDemo = selectedDashboard !== null || selectedAdminDashboard !== null || selectedAgent !== null || selectedWorkflow !== null || selectedVoice !== null;

  // Get the selected dashboard component
  const SelectedDashboardComponent = selectedDashboard
    ? dashboardComponents[selectedDashboard]
    : null;

  // Get the selected admin dashboard component
  const SelectedAdminDashboardComponent = selectedAdminDashboard
    ? adminDashboardComponents[selectedAdminDashboard]
    : null;

  return (
    <section
      ref={sectionRef}
      id="demos"
      className="py-24 relative overflow-hidden bg-surface/30"
    >
      {/* Background */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[180px] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%)",
        }}
      />
      <div className="absolute top-0 left-0 w-full h-full bg-grid-tech opacity-[0.02] pointer-events-none" />

      <Container size="xl" className="relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-12">
          <Badge
            variant="outline"
            className="header-item mb-4 opacity-0 font-mono text-xs tracking-widest border-primary/50 text-primary"
          >
            <Play className="w-3 h-3 mr-1.5" />
            LIVE_DEMOS
          </Badge>

          <h2 className="header-item text-4xl sm:text-5xl font-bold text-text-primary mb-6 opacity-0 tracking-tight">
            Experience Our <span className="text-gradient">Solutions</span>
          </h2>

          <p className="header-item text-lg text-text-secondary opacity-0 font-light max-w-xl mx-auto">
            Explore interactive demos of our automation dashboards and workflow
            builders. Click any option to see it in action.
          </p>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="opacity-0 rounded-2xl bg-surface border border-border overflow-hidden shadow-xl"
        >
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="w-full gap-0"
          >
            {/* Tab Navigation */}
            <div className="flex items-center justify-center px-4 py-3 bg-surface-light dark:bg-[#1a1a24] border-b border-border relative z-50">
              {isViewingDemo ? (
                /* When viewing a demo: show back button and demo name */
                <div className={cn(
                  "flex items-center justify-between w-full gap-4",
                  (selectedDashboard || selectedAdminDashboard) && "md:pl-[220px]" /* Account for dashboard sidebar on desktop */
                )}>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedDashboard(null);
                      setSelectedAdminDashboard(null);
                      setSelectedAgent(null);
                      setSelectedWorkflow(null);
                      setSelectedVoice(null);
                    }}
                    className="bg-primary/10 text-primary border-primary/30 hover:bg-primary/20 hover:text-primary shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Back to showcase</span>
                    <span className="sm:hidden">Back</span>
                  </Button>

                  <span className="text-sm font-medium text-text-primary truncate">
                    {selectedDashboard
                      ? dashboardOptions.find((d) => d.id === selectedDashboard)?.name + " Dashboard"
                      : selectedAdminDashboard
                      ? adminDashboardOptions.find((d) => d.id === selectedAdminDashboard)?.name + " Admin"
                      : selectedAgent
                      ? agentOptions.find((a) => a.id === selectedAgent)?.name + " Agents"
                      : selectedVoice
                      ? voiceOptions.find((v) => v.id === selectedVoice)?.name + " Voice AI"
                      : workflowOptions.find((w) => w.id === selectedWorkflow)?.name + " Workflow"}
                  </span>

                  <div className={cn(
                    "w-[140px] shrink-0 hidden sm:block",
                    (selectedDashboard || selectedAdminDashboard) && "w-0" /* Remove spacer when dashboard has padding */
                  )} />
                </div>
              ) : (
                /* When showing showcase: show centered tabs */
                <TabsList className="bg-transparent p-0 h-auto gap-1 sm:gap-2">
                  <TabsTrigger
                    value="workflows"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "workflows"
                        ? "!bg-accent !text-white !border-accent shadow-lg shadow-accent/20"
                        : "!bg-white dark:!bg-[#12121a] !text-slate-600 dark:!text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:!bg-slate-100 dark:hover:!bg-[#1e1e2a] !border-slate-200 dark:!border-[#2a2a3a]"
                    )}
                  >
                    <GitBranch className="w-4 h-4" />
                    <span className="hidden sm:inline">Workflows</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="dashboards"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "dashboards"
                        ? "!bg-primary !text-white !border-primary shadow-lg shadow-primary/20"
                        : "!bg-white dark:!bg-[#12121a] !text-slate-600 dark:!text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:!bg-slate-100 dark:hover:!bg-[#1e1e2a] !border-slate-200 dark:!border-[#2a2a3a]"
                    )}
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="hidden sm:inline">Dashboards</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="agents"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "agents"
                        ? "!bg-success !text-white !border-success shadow-lg shadow-success/20"
                        : "!bg-white dark:!bg-[#12121a] !text-slate-600 dark:!text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:!bg-slate-100 dark:hover:!bg-[#1e1e2a] !border-slate-200 dark:!border-[#2a2a3a]"
                    )}
                  >
                    <Bot className="w-4 h-4" />
                    <span className="hidden sm:inline">Agents</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="voice"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "voice"
                        ? "!bg-amber-500 !text-white !border-amber-500 shadow-lg shadow-amber-500/20"
                        : "!bg-white dark:!bg-[#12121a] !text-slate-600 dark:!text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:!bg-slate-100 dark:hover:!bg-[#1e1e2a] !border-slate-200 dark:!border-[#2a2a3a]"
                    )}
                  >
                    <Phone className="w-4 h-4" />
                    <span className="hidden sm:inline">Voice AI</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="admin"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "admin"
                        ? "!bg-orange-500 !text-white !border-orange-500 shadow-lg shadow-orange-500/20"
                        : "!bg-white dark:!bg-[#12121a] !text-slate-600 dark:!text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:!bg-slate-100 dark:hover:!bg-[#1e1e2a] !border-slate-200 dark:!border-[#2a2a3a]"
                    )}
                  >
                    <Settings className="w-4 h-4" />
                    <span className="hidden sm:inline">Admin</span>
                  </TabsTrigger>
                </TabsList>
              )}
            </div>

            {/* Workflows Tab */}
            <TabsContent value="workflows" className="mt-0">
              {selectedWorkflow ? (
                // Show workflow builder with template
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px]">
                  <WorkflowDemo defaultTemplate={selectedWorkflow} hideTemplateSelector />
                </div>
              ) : (
                // Show bento grid
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {workflowOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedWorkflow(option.id)}
                        size={option.featured ? "large" : "small"}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-text-muted mt-6 font-mono">
                    Click any workflow to see it in the builder
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Dashboards Tab */}
            <TabsContent value="dashboards" className="mt-0 relative">
              {SelectedDashboardComponent ? (
                // Show selected dashboard - wrapped in dark class for consistent theming
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] overflow-hidden dark">
                  <SelectedDashboardComponent />
                </div>
              ) : (
                // Show bento grid
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-text-muted mt-6 font-mono">
                    Click any dashboard to explore it interactively
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Agents Tab */}
            <TabsContent value="agents" className="mt-0">
              {selectedAgent ? (
                // Show agents demo with selected thread - wrapped in dark class for consistent theming
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] dark">
                  <AgentsDemo defaultThread={selectedAgent} hideThreadSelector />
                </div>
              ) : (
                // Show bento grid
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {agentOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAgent(option.id)}
                        size={option.featured ? "large" : "small"}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-text-muted mt-6 font-mono">
                    Click any workspace to chat with AI agents
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Voice AI Tab */}
            <TabsContent value="voice" className="mt-0">
              {selectedVoice ? (
                // Show voice demo with selected scenario - wrapped in dark class for consistent theming
                <div className="min-h-[500px] sm:min-h-[550px] md:min-h-[600px] dark">
                  <VoiceDemo defaultScenario={selectedVoice} hideScenarioSelector />
                </div>
              ) : (
                // Show bento grid
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {voiceOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedVoice(option.id)}
                        size={option.featured ? "large" : "small"}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-text-muted mt-6 font-mono">
                    Click any scenario to start a voice AI demo call
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Admin Tab */}
            <TabsContent value="admin" className="mt-0 relative">
              {SelectedAdminDashboardComponent ? (
                // Show selected admin dashboard - wrapped in dark class for consistent theming
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] overflow-hidden dark">
                  <SelectedAdminDashboardComponent />
                </div>
              ) : (
                // Show bento grid
                <div className="p-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {adminDashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAdminDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-text-muted mt-6 font-mono">
                    Click any admin panel to explore it interactively
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </Container>
    </section>
  );
}
