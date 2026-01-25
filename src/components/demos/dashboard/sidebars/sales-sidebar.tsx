"use client";

import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  FileBarChart,
  Settings,
  Truck,
  CreditCard,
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

export type SalesView = "Dashboard" | "Orders" | "Products" | "Customers" | "Shipping" | "Payments" | "Reports" | "Settings";

const mainNavItems: { title: SalesView; icon: typeof LayoutDashboard }[] = [
  { title: "Dashboard", icon: LayoutDashboard },
  { title: "Orders", icon: ShoppingCart },
  { title: "Products", icon: Package },
  { title: "Customers", icon: Users },
];

const managementItems: { title: SalesView; icon: typeof Truck }[] = [
  { title: "Shipping", icon: Truck },
  { title: "Payments", icon: CreditCard },
  { title: "Reports", icon: FileBarChart },
];

interface SalesSidebarProps {
  activeView?: SalesView;
  onViewChange?: (view: SalesView) => void;
}

export function SalesSidebar({ activeView = "Dashboard", onViewChange }: SalesSidebarProps) {
  const handleClick = (view: SalesView) => {
    if (onViewChange) {
      onViewChange(view);
    }
  };

  return (
    <DemoSidebar collapsible="icon" className="border-r border-border">
      <DemoSidebarHeader className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-warning to-destructive flex items-center justify-center">
            <ShoppingCart className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-text-primary text-sm">
              Sales
            </h2>
            <p className="text-xs text-text-muted">E-commerce Store</p>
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
