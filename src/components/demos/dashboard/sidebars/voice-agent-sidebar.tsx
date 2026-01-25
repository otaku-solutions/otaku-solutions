"use client";

import {
  LayoutDashboard,
  Phone,
  Users,
  Settings,
  Headphones,
  BarChart3,
  MessageSquare,
} from "lucide-react";
import {
  DemoSidebar,
  DemoSidebarContent,
  DemoSidebarGroup,
  DemoSidebarGroupContent,
  DemoSidebarGroupLabel,
  DemoSidebarHeader,
  DemoSidebarMenu,
  DemoSidebarMenuButton,
  DemoSidebarMenuItem,
  DemoSidebarFooter,
  DemoSidebarSeparator,
} from "../demo-sidebar";

export type VoiceAgentView = "Dashboard" | "Calls" | "Agents" | "Transcripts" | "Analytics" | "Settings";

const mainNavItems: { title: VoiceAgentView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Calls", icon: Phone },
  { title: "Agents", icon: Users },
  { title: "Transcripts", icon: MessageSquare },
];

const insightsItems: { title: VoiceAgentView; icon: typeof BarChart3 }[] = [
  { title: "Analytics", icon: BarChart3 },
];

interface VoiceAgentSidebarProps {
  activeView?: VoiceAgentView;
  onViewChange?: (view: VoiceAgentView) => void;
}

export function VoiceAgentSidebar({ activeView = "Dashboard", onViewChange }: VoiceAgentSidebarProps) {
  const handleClick = (view: VoiceAgentView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <DemoSidebar collapsible="icon" className="border-r border-border">
      <DemoSidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
            <Headphones className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              Voice Agent
            </h2>
            <p className="text-xs text-text-muted">AI Call Center</p>
          </div>
        </div>
      </DemoSidebarHeader>

      <DemoSidebarSeparator className="group-data-[collapsible=icon]:hidden" />

      <DemoSidebarContent>
        <DemoSidebarGroup>
          <DemoSidebarGroupLabel>Main</DemoSidebarGroupLabel>
          <DemoSidebarGroupContent>
            <DemoSidebarMenu>
              {mainNavItems.map((item) => (
                <DemoSidebarMenuItem key={item.title}>
                  <DemoSidebarMenuButton
                    isActive={activeView === item.title}
                    tooltip={item.title}
                    onClick={() => handleClick(item.title)}
                    className="cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </DemoSidebarMenuButton>
                </DemoSidebarMenuItem>
              ))}
            </DemoSidebarMenu>
          </DemoSidebarGroupContent>
        </DemoSidebarGroup>

        <DemoSidebarGroup>
          <DemoSidebarGroupLabel>Insights</DemoSidebarGroupLabel>
          <DemoSidebarGroupContent>
            <DemoSidebarMenu>
              {insightsItems.map((item) => (
                <DemoSidebarMenuItem key={item.title}>
                  <DemoSidebarMenuButton
                    isActive={activeView === item.title}
                    tooltip={item.title}
                    onClick={() => handleClick(item.title)}
                    className="cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </DemoSidebarMenuButton>
                </DemoSidebarMenuItem>
              ))}
            </DemoSidebarMenu>
          </DemoSidebarGroupContent>
        </DemoSidebarGroup>
      </DemoSidebarContent>

      <DemoSidebarFooter className="p-2">
        <DemoSidebarMenu>
          <DemoSidebarMenuItem>
            <DemoSidebarMenuButton
              isActive={activeView === "Settings"}
              tooltip="Settings"
              onClick={() => handleClick("Settings")}
              className="cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </DemoSidebarMenuButton>
          </DemoSidebarMenuItem>
        </DemoSidebarMenu>
      </DemoSidebarFooter>
    </DemoSidebar>
  );
}
