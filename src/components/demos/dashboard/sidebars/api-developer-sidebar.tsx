"use client";

import {
  LayoutDashboard,
  BarChart3,
  Server,
  FileText,
  Book,
  Settings,
  Code,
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

export type ApiDeveloperView = "Dashboard" | "Usage" | "Endpoints" | "Logs" | "Documentation" | "Settings";

const mainNavItems: { title: ApiDeveloperView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Usage", icon: BarChart3 },
  { title: "Endpoints", icon: Server },
  { title: "Logs", icon: FileText },
];

const resourceItems: { title: ApiDeveloperView; icon: typeof Book }[] = [
  { title: "Documentation", icon: Book },
];

interface ApiDeveloperSidebarProps {
  activeView?: ApiDeveloperView;
  onViewChange?: (view: ApiDeveloperView) => void;
}

export function ApiDeveloperSidebar({ activeView = "Dashboard", onViewChange }: ApiDeveloperSidebarProps) {
  const handleClick = (view: ApiDeveloperView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <DemoSidebar collapsible="icon" className="border-r border-border">
      <DemoSidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Code className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              API Admin
            </h2>
            <p className="text-xs text-text-muted">Developer Portal</p>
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
          <DemoSidebarGroupLabel>Resources</DemoSidebarGroupLabel>
          <DemoSidebarGroupContent>
            <DemoSidebarMenu>
              {resourceItems.map((item) => (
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
