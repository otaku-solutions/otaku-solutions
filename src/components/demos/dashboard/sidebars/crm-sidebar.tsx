"use client";

import {
  LayoutDashboard,
  Users,
  Briefcase,
  CheckSquare,
  FileBarChart,
  Settings,
  UserPlus,
  Mail,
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

export type CRMView = "Dashboard" | "Contacts" | "Deals" | "Tasks" | "Lead Capture" | "Email Campaigns" | "Reports" | "Settings";

const mainNavItems: { title: CRMView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Contacts", icon: Users },
  { title: "Deals", icon: Briefcase },
  { title: "Tasks", icon: CheckSquare },
];

const toolItems: { title: CRMView; icon: typeof UserPlus }[] = [
  { title: "Lead Capture", icon: UserPlus },
  { title: "Email Campaigns", icon: Mail },
  { title: "Reports", icon: FileBarChart },
];

interface CRMSidebarProps {
  activeView?: CRMView;
  onViewChange?: (view: CRMView) => void;
}

export function CRMSidebar({ activeView = "Dashboard", onViewChange }: CRMSidebarProps) {
  const handleClick = (view: CRMView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <DemoSidebar collapsible="icon" className="border-r border-border">
      <DemoSidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-success flex items-center justify-center">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              CRM
            </h2>
            <p className="text-xs text-text-muted">Sales Pipeline</p>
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
          <DemoSidebarGroupLabel>Tools</DemoSidebarGroupLabel>
          <DemoSidebarGroupContent>
            <DemoSidebarMenu>
              {toolItems.map((item) => (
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
