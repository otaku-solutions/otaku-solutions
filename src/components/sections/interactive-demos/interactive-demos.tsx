"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Play, ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { useMode } from "@/contexts/mode-context";
import type { DashboardId, AdminDashboardId, TabId, ModeDescriptions } from "./types";
import { BentoCard } from "./components/bento-card";
import {
  dashboardOptions,
  adminDashboardOptions,
  workflowOptions,
  agentOptions,
  voiceOptions,
  tabConfig,
  modeIntroText,
  modeSectionTitle,
  modeBadgeText,
  workflowDescriptions,
  dashboardDescriptions,
  agentDescriptions,
  voiceDescriptions,
  adminDescriptions,
  modeHintText,
} from "./data";
import {
  dashboardComponents,
  adminDashboardComponents,
  WorkflowDemo,
  AgentsDemo,
  VoiceDemo,
} from "./lazy-imports";

export function InteractiveDemos() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  const [activeTab, setActiveTab] = useState<TabId>("workflows");
  const [selectedDashboard, setSelectedDashboard] = useState<DashboardId | null>(null);
  const [selectedAdminDashboard, setSelectedAdminDashboard] = useState<AdminDashboardId | null>(null);
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<string | null>(null);
  const [selectedVoice, setSelectedVoice] = useState<string | null>(null);

  // Helper to get description based on mode
  const getDescription = (
    descriptions: ModeDescriptions,
    id: string,
    fallback: string
  ) => descriptions[mode]?.[id] || fallback;

  // Reset selection when tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value as TabId);
    setSelectedDashboard(null);
    setSelectedAdminDashboard(null);
    setSelectedAgent(null);
    setSelectedWorkflow(null);
    setSelectedVoice(null);
  };

  // Clear all selections
  const clearSelections = () => {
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
      headerItems.forEach((el) => ((el as HTMLElement).style.opacity = "1"));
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
  const isViewingDemo =
    selectedDashboard !== null ||
    selectedAdminDashboard !== null ||
    selectedAgent !== null ||
    selectedWorkflow !== null ||
    selectedVoice !== null;

  // Get the selected dashboard component
  const SelectedDashboardComponent = selectedDashboard
    ? dashboardComponents[selectedDashboard]
    : null;

  // Get the selected admin dashboard component
  const SelectedAdminDashboardComponent = selectedAdminDashboard
    ? adminDashboardComponents[selectedAdminDashboard]
    : null;

  // Get current demo name for header
  const getCurrentDemoName = () => {
    if (selectedDashboard)
      return dashboardOptions.find((d) => d.id === selectedDashboard)?.name + " Dashboard";
    if (selectedAdminDashboard)
      return adminDashboardOptions.find((d) => d.id === selectedAdminDashboard)?.name + " Admin";
    if (selectedAgent)
      return agentOptions.find((a) => a.id === selectedAgent)?.name + " Agents";
    if (selectedVoice)
      return voiceOptions.find((v) => v.id === selectedVoice)?.name + " Voice AI";
    if (selectedWorkflow)
      return workflowOptions.find((w) => w.id === selectedWorkflow)?.name + " Workflow";
    return "";
  };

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
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full gap-0">
            {/* Tab Navigation */}
            <div className="flex items-center justify-center px-4 py-4 bg-background/50 border-b border-border relative z-50">
              {isViewingDemo ? (
                /* When viewing a demo: show back button and demo name */
                <div
                  className={cn(
                    "flex items-center justify-between w-full gap-4",
                    (selectedDashboard || selectedAdminDashboard) &&
                      "md:pl-[220px]" /* Account for dashboard sidebar on desktop */
                  )}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={clearSelections}
                    className="bg-muted text-foreground border-border hover:bg-zinc-800 hover:text-white dark:hover:bg-white dark:hover:text-black shrink-0"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Back to showcase</span>
                    <span className="sm:hidden">Back</span>
                  </Button>

                  <span className="text-sm font-medium text-foreground/80 truncate">
                    {getCurrentDemoName()}
                  </span>

                  <div
                    className={cn(
                      "w-[140px] shrink-0 hidden sm:block",
                      (selectedDashboard || selectedAdminDashboard) &&
                        "w-0" /* Remove spacer when dashboard has padding */
                    )}
                  />
                </div>
              ) : (
                /* When showing showcase: show centered tabs */
                <>
                  {/* Mobile: Carousel with arrows */}
                  <div className="flex sm:hidden items-center gap-3 w-full justify-center">
                    <button
                      onClick={() => {
                        const currentIndex = tabConfig.findIndex((t) => t.id === activeTab);
                        const prevIndex =
                          currentIndex === 0 ? tabConfig.length - 1 : currentIndex - 1;
                        handleTabChange(tabConfig[prevIndex].id);
                      }}
                      className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center hover:bg-muted/80 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>

                    {(() => {
                      const currentTab = tabConfig.find((t) => t.id === activeTab);
                      const Icon = currentTab?.icon;
                      return (
                        <div className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground border border-primary min-w-[140px] justify-center">
                          {Icon && <Icon className="w-4 h-4" />}
                          <span className="text-sm font-medium">{currentTab?.label}</span>
                        </div>
                      );
                    })()}

                    <button
                      onClick={() => {
                        const currentIndex = tabConfig.findIndex((t) => t.id === activeTab);
                        const nextIndex =
                          currentIndex === tabConfig.length - 1 ? 0 : currentIndex + 1;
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
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px]">
                  <WorkflowDemo defaultTemplate={selectedWorkflow} hideTemplateSelector />
                </div>
              ) : (
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {workflowOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedWorkflow(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(
                          workflowDescriptions,
                          option.id,
                          option.description
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {modeHintText.workflows[mode]}
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Dashboards Tab */}
            <TabsContent value="dashboards" className="mt-0 relative">
              {SelectedDashboardComponent ? (
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] overflow-hidden dark">
                  <SelectedDashboardComponent />
                </div>
              ) : (
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {dashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(
                          dashboardDescriptions,
                          option.id,
                          option.description
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {modeHintText.dashboards[mode]}
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Agents Tab */}
            <TabsContent value="agents" className="mt-0">
              {selectedAgent ? (
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] dark">
                  <AgentsDemo defaultThread={selectedAgent} hideThreadSelector />
                </div>
              ) : (
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {agentOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAgent(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(
                          agentDescriptions,
                          option.id,
                          option.description
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {modeHintText.agents[mode]}
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Voice AI Tab */}
            <TabsContent value="voice" className="mt-0">
              {selectedVoice ? (
                <div className="min-h-[500px] sm:min-h-[550px] md:min-h-[600px] dark">
                  <VoiceDemo defaultScenario={selectedVoice} hideScenarioSelector />
                </div>
              ) : (
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {voiceOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedVoice(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(
                          voiceDescriptions,
                          option.id,
                          option.description
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {modeHintText.voice[mode]}
                  </p>
                </div>
              )}
            </TabsContent>

            {/* Admin Tab */}
            <TabsContent value="admin" className="mt-0 relative">
              {SelectedAdminDashboardComponent ? (
                <div className="min-h-[400px] sm:min-h-[500px] md:min-h-[550px] overflow-hidden dark">
                  <SelectedAdminDashboardComponent />
                </div>
              ) : (
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {adminDashboardOptions.map((option) => (
                      <BentoCard
                        key={option.id}
                        option={option}
                        onClick={() => setSelectedAdminDashboard(option.id)}
                        size={option.featured ? "large" : "small"}
                        description={getDescription(
                          adminDescriptions,
                          option.id,
                          option.description
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-8">
                    {modeHintText.admin[mode]}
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
