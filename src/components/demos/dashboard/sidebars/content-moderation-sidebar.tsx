"use client";

import {
  LayoutDashboard,
  ListTodo,
  Flag,
  AlertTriangle,
  Users,
  Settings,
  Shield,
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

export type ContentModerationView = "Dashboard" | "Queue" | "Flagged" | "Reports" | "Users" | "Settings";

const mainNavItems: { title: ContentModerationView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Queue", icon: ListTodo },
  { title: "Flagged", icon: Flag },
  { title: "Reports", icon: AlertTriangle },
];

const managementItems: { title: ContentModerationView; icon: typeof Users }[] = [
  { title: "Users", icon: Users },
];

interface ContentModerationSidebarProps {
  activeView?: ContentModerationView;
  onViewChange?: (view: ContentModerationView) => void;
}

export function ContentModerationSidebar({ activeView = "Dashboard", onViewChange }: ContentModerationSidebarProps) {
  const handleClick = (view: ContentModerationView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <DemoSidebar collapsible="icon" className="border-r border-border">
      <DemoSidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              Moderation
            </h2>
            <p className="text-xs text-text-muted">Content Admin</p>
          </div>
        </div>
      </DemoSidebarHeader>

      <DemoSidebarSeparator className="group-data-[collapsible=icon]:hidden" />

      <DemoSidebarContent>
        <DemoSidebarGroup>
          <DemoSidebarGroupLabel>Review</DemoSidebarGroupLabel>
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
          <DemoSidebarGroupLabel>Management</DemoSidebarGroupLabel>
          <DemoSidebarGroupContent>
            <DemoSidebarMenu>
              {managementItems.map((item) => (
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
