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
import { useMode } from "@/contexts/mode-context";

// Simplified loading state - clean fade instead of glow
function DemoLoadingState({ label }: { label: string }) {
  return (
    <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] flex flex-col items-center justify-center bg-black">
      {/* Simple loading dots */}
      <div className="flex items-center gap-1.5 mb-3">
        <div
          className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse"
          style={{ animationDelay: "0ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse"
          style={{ animationDelay: "200ms", animationDuration: "1s" }}
        />
        <div
          className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse"
          style={{ animationDelay: "400ms", animationDuration: "1s" }}
        />
      </div>
      {/* Minimal text */}
      <span className="text-white/40 text-sm">{label}</span>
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

interface BentoCardProps {
  option: typeof dashboardOptions[0] | typeof workflowOptions[0];
  onClick: () => void;
  size?: "large" | "small";
}

function BentoCard({ option, onClick, size = "small" }: BentoCardProps) {
  const Icon = option.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative text-left p-5 rounded-xl bg-[#0a0a0a] border border-white/5 transition-all duration-200 hover:bg-[#111111] hover:border-white/10",
        size === "large" && "p-6"
      )}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center">
          <Icon className="w-4 h-4 text-white/60" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-white text-sm mb-1">
            {option.name}
          </h4>
          <p className="text-xs text-white/40 line-clamp-2">
            {option.description}
          </p>
        </div>
      </div>

      {/* Minimal hover indicator */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Play className="w-3.5 h-3.5 text-white/40" />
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

  // Mode-specific intro text
  const modeIntroText = {
    educate: "See what you'll learn to build in our hands-on courses",
    consult: "Interactive examples of what we can help you implement",
    build: "Production-ready components we can deliver for your team"
  };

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
            // Simple fade animations
            anime({
              targets: headerRef.current?.querySelectorAll(".header-item"),
              opacity: [0, 1],
              translateY: [10, 0],
              delay: anime.stagger(80),
              duration: 400,
              easing: "easeOutQuad",
            });

            anime({
              targets: contentRef.current,
              opacity: [0, 1],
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
      className="py-32 relative overflow-hidden bg-black"
    >
      <Container size="xl" className="relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <Badge
            variant="outline"
            className="header-item mb-6 opacity-0 text-xs border-white/10 text-white/60 bg-white/5"
          >
            <Play className="w-3 h-3 mr-1.5" />
            LIVE DEMOS
          </Badge>

          <h2 className="header-item text-5xl sm:text-6xl font-bold text-white mb-6 opacity-0">
            Experience Our Solutions
          </h2>

          <p className="header-item text-lg text-white/60 opacity-0 max-w-2xl mx-auto">
            {modeIntroText[mode]}
          </p>
        </div>

        {/* Content */}
        <div
          ref={contentRef}
          className="opacity-0 rounded-2xl bg-[#0a0a0a] border border-white/10 overflow-hidden"
        >
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="w-full gap-0"
          >
            {/* Tab Navigation */}
            <div className="flex items-center justify-center px-4 py-4 bg-black/50 border-b border-white/5 relative z-50">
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
                    className="bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-white/20 shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Back to showcase</span>
                    <span className="sm:hidden">Back</span>
                  </Button>

                  <span className="text-sm font-medium text-white/80 truncate">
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
                <TabsList className="bg-transparent p-0 h-auto gap-2">
                  <TabsTrigger
                    value="workflows"
                    className={cn(
                      "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-sm font-medium border",
                      activeTab === "workflows"
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white/80"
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
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white/80"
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
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white/80"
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
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white/80"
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
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white/80"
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
                <div className="p-8">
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
                  <p className="text-center text-xs text-white/40 mt-8">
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
                <div className="p-8">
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
                  <p className="text-center text-xs text-white/40 mt-8">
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
                <div className="p-8">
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
                  <p className="text-center text-xs text-white/40 mt-8">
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
                <div className="p-8">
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
                  <p className="text-center text-xs text-white/40 mt-8">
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
                <div className="p-8">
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
                  <p className="text-center text-xs text-white/40 mt-8">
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
