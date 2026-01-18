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
  ChevronLeft,
  ChevronRight,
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
import { useMode } from "@/contexts/mode-context";

// Simplified loading state - clean fade instead of glow
function DemoLoadingState({ label }: { label: string }) {
  return (
    <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] flex flex-col items-center justify-center bg-background">
      {/* Simple loading dots */}
      <div className="flex items-center gap-1.5 mb-3">
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "0ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "200ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-pulse"
          style={{ animationDelay: "400ms", animationDuration: "1s" }}
        />
      </div>
      {/* Minimal text */}
      <span className="text-foreground/40 text-sm">{label}</span>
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
  featured?: boolean;
}[] = [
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

// Workflow options data
const workflowOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Phone;
  featured?: boolean;
}[] = [
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Inbound calls, lead qualification & routing",
    icon: Phone,
    featured: true,
  },
  {
    id: "email-automation",
    name: "Email Automation",
    description: "Process emails & auto-respond",
    icon: Mail,
  },
  {
    id: "data-pipeline",
    name: "Data Pipeline",
    description: "ETL & scheduled processing",
    icon: Database,
  },
  {
    id: "lead-qualifier",
    name: "Lead Qualifier",
    description: "AI scoring & CRM routing",
    icon: Users,
  },
  {
    id: "customer-support",
    name: "Support Bot",
    description: "Ticket analysis & AI response",
    icon: MessageSquare,
  },
];

// Agent options data
const agentOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Bot;
  featured?: boolean;
}[] = [
  {
    id: "general",
    name: "General",
    description: "Multi-agent workspace with all specialists",
    icon: Bot,
    featured: true,
  },
  {
    id: "research-project",
    name: "Research Team",
    description: "Research & analysis agents",
    icon: Search,
  },
  {
    id: "code-review",
    name: "Dev Team",
    description: "Code review & technical agents",
    icon: Code,
  },
  {
    id: "content-hub",
    name: "Content Team",
    description: "Writing & content creation agents",
    icon: Headphones,
  },
];

// Voice AI options data
const voiceOptions: {
  id: string;
  name: string;
  description: string;
  icon: typeof Phone;
  featured?: boolean;
}[] = [
  {
    id: "customer-support",
    name: "Customer Support",
    description: "AI agent helping with product issues",
    icon: Headphones,
    featured: true,
  },
  {
    id: "sales-assistant",
    name: "Sales Assistant",
    description: "AI agent handling sales inquiries",
    icon: Briefcase,
  },
  {
    id: "appointment-booking",
    name: "Appointment Booking",
    description: "AI agent scheduling consultations",
    icon: Phone,
  },
  {
    id: "technical-support",
    name: "Technical Support",
    description: "AI agent resolving technical issues",
    icon: Code,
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
  featured?: boolean;
}[] = [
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

// Admin Dashboard component map
const adminDashboardComponents: Record<AdminDashboardId, React.ComponentType> = {
  "user-management": UserManagementDashboard,
  "system-settings": SystemSettingsDashboard,
  "billing-admin": BillingAdminDashboard,
  "content-moderation": ContentModerationDashboard,
  "api-developer": ApiDeveloperDashboard,
  "support-tickets": SupportTicketsDashboard,
};

// Tab configuration for mobile carousel
const tabConfig = [
  { id: "workflows", label: "Workflows", icon: GitBranch },
  { id: "dashboards", label: "Dashboards", icon: BarChart3 },
  { id: "agents", label: "Agents", icon: Bot },
  { id: "voice", label: "Voice AI", icon: Phone },
  { id: "admin", label: "Admin", icon: Settings },
] as const;

interface BentoCardProps {
  option: typeof dashboardOptions[0] | typeof workflowOptions[0];
  onClick: () => void;
  size?: "large" | "small";
  description?: string;
}

function BentoCard({ option, onClick, size = "small", description }: BentoCardProps) {
  const Icon = option.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative text-left p-5 rounded-xl bg-card border border-border transition-all duration-200 hover:bg-muted hover:border-foreground/10",
        size === "large" && "p-6"
      )}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
          <Icon className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-foreground text-sm mb-1">
            {option.name}
          </h4>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {description || option.description}
          </p>
        </div>
      </div>

      {/* Minimal hover indicator */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Play className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
    </button>
  );
}

export function InteractiveDemos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  const [activeTab, setActiveTab] = useState<"dashboards" | "agents" | "workflows" | "voice" | "admin">("workflows");
  const [selectedDashboard, setSelectedDashboard] = useState<DashboardId | null>(null);
  const [selectedAdminDashboard, setSelectedAdminDashboard] = useState<AdminDashboardId | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);

  // Mode-specific content
  const modeIntroText = {
    educate: "See what you'll learn to build in our hands-on courses",
    consult: "Interactive examples of what we can help you implement",
    build: "Production-ready components we can deliver for your team"
  };

  const modeSectionTitle = {
    educate: "What We Teach",
    consult: "How We Consult",
    build: "What We Build"
  };

  const modeBadgeText = {
    educate: "CURRICULUM",
    consult: "CONSULTING",
    build: "SOLUTIONS"
  };

  // Mode-specific demo descriptions
  const workflowDescriptions: Record<string, Record<string, string>> = {
    educate: {
      "voice-agent": "Learn to build AI voice agents from scratch",
      "email-automation": "Master automated email workflows step by step",
      "data-pipeline": "Understand ETL and data processing patterns",
      "lead-qualifier": "Build AI-powered lead scoring systems",
      "customer-support": "Create intelligent support automation",
    },
    consult: {
      "voice-agent": "We help implement voice AI for your call center",
      "email-automation": "Optimize your email operations with AI",
      "data-pipeline": "Streamline your data infrastructure",
      "lead-qualifier": "Improve lead quality and conversion rates",
      "customer-support": "Reduce support costs with AI triage",
    },
    build: {
      "voice-agent": "Production-ready voice agent for your team",
      "email-automation": "Custom email automation solution",
      "data-pipeline": "Scalable data processing pipeline",
      "lead-qualifier": "Enterprise lead qualification system",
      "customer-support": "Full-service AI support platform",
    },
  };

  const dashboardDescriptions: Record<string, Record<string, string>> = {
    educate: {
      "overview": "Learn dashboard design fundamentals",
      "voice-agent": "Understand call analytics dashboards",
      "content-hub": "Build content management interfaces",
      "analytics": "Master data visualization techniques",
      "crm": "Create sales pipeline dashboards",
      "sales": "Design e-commerce analytics views",
    },
    consult: {
      "overview": "Audit and optimize your current dashboards",
      "voice-agent": "Track voice AI performance metrics",
      "content-hub": "Improve content team productivity",
      "analytics": "Get actionable insights from your data",
      "crm": "Optimize your sales process visibility",
      "sales": "Increase revenue with better tracking",
    },
    build: {
      "overview": "Custom analytics dashboard for your KPIs",
      "voice-agent": "Real-time call center monitoring",
      "content-hub": "Enterprise content management system",
      "analytics": "Advanced BI dashboard with AI insights",
      "crm": "Tailored CRM dashboard for your workflow",
      "sales": "Complete e-commerce analytics suite",
    },
  };

  const agentDescriptions: Record<string, Record<string, string>> = {
    educate: {
      "general": "Learn multi-agent orchestration patterns",
      "research-project": "Build research automation workflows",
      "code-review": "Create AI-powered code review systems",
      "content-hub": "Master AI content generation tools",
    },
    consult: {
      "general": "Evaluate AI agents for your use case",
      "research-project": "Automate competitive research",
      "code-review": "Improve code quality with AI review",
      "content-hub": "Scale content creation with AI",
    },
    build: {
      "general": "Custom multi-agent system for your team",
      "research-project": "Enterprise research automation",
      "code-review": "Production code review pipeline",
      "content-hub": "AI content factory for your brand",
    },
  };

  const voiceDescriptions: Record<string, Record<string, string>> = {
    educate: {
      "customer-support": "Learn AI voice agent fundamentals",
      "sales-assistant": "Build sales conversation AI",
      "appointment-booking": "Create scheduling voice bots",
      "technical-support": "Design technical support flows",
    },
    consult: {
      "customer-support": "Reduce call center costs with AI",
      "sales-assistant": "Increase sales team efficiency",
      "appointment-booking": "Automate appointment scheduling",
      "technical-support": "First-line technical triage",
    },
    build: {
      "customer-support": "24/7 AI customer support agent",
      "sales-assistant": "Outbound sales AI assistant",
      "appointment-booking": "Full scheduling automation",
      "technical-support": "Intelligent tech support system",
    },
  };

  const adminDescriptions: Record<string, Record<string, string>> = {
    educate: {
      "user-management": "Learn role-based access patterns",
      "system-settings": "Understand config management",
      "billing-admin": "Build subscription billing UIs",
      "content-moderation": "Create moderation workflows",
      "api-developer": "Design developer portals",
      "support-tickets": "Build helpdesk systems",
    },
    consult: {
      "user-management": "Optimize team permissions",
      "system-settings": "Audit your integrations",
      "billing-admin": "Improve billing operations",
      "content-moderation": "Scale content review process",
      "api-developer": "Better developer experience",
      "support-tickets": "Streamline support workflow",
    },
    build: {
      "user-management": "Enterprise user management system",
      "system-settings": "Custom admin configuration panel",
      "billing-admin": "Full billing administration suite",
      "content-moderation": "AI-powered moderation platform",
      "api-developer": "Complete developer portal",
      "support-tickets": "Integrated helpdesk solution",
    },
  };

  // Helper to get description based on mode
  const getDescription = (
    descriptions: Record<string, Record<string, string>>,
    id: string,
    fallback: string
  ) => descriptions[mode]?.[id] || fallback;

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
    // Make content visible immediately
    const headerItems = headerRef.current?.querySelectorAll(".header-item");
    const content = contentRef.current;

    if (headerItems) {
      headerItems.forEach(el => (el as HTMLElement).style.opacity = "1");
    }
    if (content) {
      content.style.opacity = "1";
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Simple entrance animations (no opacity change)
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              translateY: [10, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutQuad",
            });

            anime({
              targets: contentRef.current,
              translateY: [20, 0],
              duration: 600,
              delay: 200,
              easing: "easeOutQuad",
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
      className="py-20 sm:py-24 relative overflow-hidden border-t border-border/50"
    >
      <Container size="xl" className="relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-10">
          <Badge
            variant="outline"
            className="header-item mb-6 opacity-0 text-xs border-border text-muted-foreground bg-foreground/5"
          >
            <Play className="w-3 h-3 mr-1.5" />
            {modeBadgeText[mode]}
          </Badge>

          <h2 className="header-item text-5xl sm:text-6xl font-bold text-foreground mb-6 opacity-0">
            {modeSectionTitle[mode]}
          </h2>

          <p className="header-item text-lg text-muted-foreground opacity-0 max-w-2xl mx-auto">
            {modeIntroText[mode]}
          </p>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="opacity-0 rounded-2xl bg-card border border-border overflow-hidden"
        >
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="w-full gap-0"
          >
            {/* Tab Navigation */}
            <div className="flex items-center justify-center px-4 py-4 bg-background/50 border-b border-border relative z-50">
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
                    className="bg-muted text-foreground border-border hover:bg-muted/80 hover:border-foreground/20 shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Back to showcase</span>
                    <span className="sm:hidden">Back</span>
                  </Button>

                  <span className="text-sm font-medium text-foreground/80 truncate">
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
                <>
                  {/* Mobile: Carousel with arrows */}
                  <div className="flex sm:hidden items-center gap-3 w-full justify-center">
                    <button
                      onClick={() => {
                        const currentIndex = tabConfig.findIndex(t => t.id === activeTab);
                        const prevIndex = currentIndex === 0 ? tabConfig.length - 1 : currentIndex - 1;
                        handleTabChange(tabConfig[prevIndex].id);
                      }}
                      className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>

                    {(() => {
                      const currentTab = tabConfig.find(t => t.id === activeTab);
                      const Icon = currentTab?.icon || GitBranch;
                      return (
                        <div className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground border border-primary min-w-[140px] justify-center">
                          <Icon className="w-4 h-4" />
                          <span className="text-sm font-medium">{currentTab?.label}</span>
                        </div>
                      );
                    })()}

                    <button
                      onClick={() => {
                        const currentIndex = tabConfig.findIndex(t => t.id === activeTab);
                        const nextIndex = currentIndex === tabConfig.length - 1 ? 0 : currentIndex + 1;
                        handleTabChange(tabConfig[nextIndex].id);
                      }}
                      className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                  </div>

                  {/* Desktop: Standard tabs */}
                  <TabsList className="bg-transparent p-0 h-auto gap-2 hidden sm:flex">
                    {tabConfig.map((tab) => {
                      const Icon = tab.icon;
                      return (
                        <TabsTrigger
                          key={tab.id}
                          value={tab.id}
                          className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border bg-muted text-foreground border-border hover:bg-muted/80 hover:border-foreground/20 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary data-[state=active]:shadow-sm"
                        >
                          <Icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                </>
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
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {workflowOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedWorkflow(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(workflowDescriptions, option.id, option.description)}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {mode === "educate" ? "Click any workflow to learn how to build it" : mode === "consult" ? "Click any workflow to see how we can help" : "Click any workflow to see our solution"}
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
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(dashboardDescriptions, option.id, option.description)}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {mode === "educate" ? "Click any dashboard to learn the patterns" : mode === "consult" ? "Click any dashboard to see our approach" : "Click any dashboard to explore our solution"}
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
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {agentOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAgent(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(agentDescriptions, option.id, option.description)}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {mode === "educate" ? "Click any workspace to learn agent patterns" : mode === "consult" ? "Click any workspace to explore agent options" : "Click any workspace to see our agent solutions"}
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
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {voiceOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedVoice(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(voiceDescriptions, option.id, option.description)}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {mode === "educate" ? "Click any scenario to learn voice AI" : mode === "consult" ? "Click any scenario to explore voice options" : "Click any scenario to see our voice solutions"}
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
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {adminDashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAdminDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(adminDescriptions, option.id, option.description)}
                      />
                    ))}
                  </div>

                  {/* Hint */}
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {mode === "educate" ? "Click any panel to learn admin patterns" : mode === "consult" ? "Click any panel to see our optimization approach" : "Click any panel to explore our admin solution"}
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
