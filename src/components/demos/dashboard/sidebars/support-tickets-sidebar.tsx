"use client";

import {
  LayoutDashboard,
  Ticket,
  Users,
  Clock,
  FileText,
  Settings,
  Headphones,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";

export type SupportTicketsView = "Dashboard" | "Tickets" | "Agents" | "SLA" | "Templates" | "Settings";

const mainNavItems: { title: SupportTicketsView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Tickets", icon: Ticket },
  { title: "Agents", icon: Users },
];

const configItems: { title: SupportTicketsView; icon: typeof Clock }[] = [
  { title: "SLA", icon: Clock },
  { title: "Templates", icon: FileText },
];

interface SupportTicketsSidebarProps {
  activeView?: SupportTicketsView;
  onViewChange?: (view: SupportTicketsView) => void;
}

export function SupportTicketsSidebar({ activeView = "Dashboard", onViewChange }: SupportTicketsSidebarProps) {
  const handleClick = (view: SupportTicketsView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Headphones className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              Support Admin
            </h2>
            <p className="text-xs text-text-muted">Ticket Management</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarSeparator className="group-data-[collapsible=icon]:hidden" />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={activeView === item.title}
                    tooltip={item.title}
                    onClick={() => handleClick(item.title)}
                    className="cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Configuration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {configItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={activeView === item.title}
                    tooltip={item.title}
                    onClick={() => handleClick(item.title)}
                    className="cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={activeView === "Settings"}
              tooltip="Settings"
              onClick={() => handleClick("Settings")}
              className="cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
