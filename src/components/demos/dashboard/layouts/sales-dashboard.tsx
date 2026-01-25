"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Filter } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { SalesSidebar, type SalesView } from "../sidebars/sales-sidebar";
import {
  SalesDashboardView,
  SalesOrdersView,
  SalesProductsView,
  SalesCustomersView,
  SalesShippingView,
  SalesPaymentsView,
  SalesReportsView,
  SalesSettingsView,
} from "../views/sales";

// View titles for the header
const viewTitles: Record<SalesView, { title: string; description: string }> = {
  Dashboard: { title: "Sales Dashboard", description: "Track your e-commerce performance" },
  Orders: { title: "Orders", description: "Manage and track all orders" },
  Products: { title: "Products", description: "Inventory and product management" },
  Customers: { title: "Customers", description: "Customer management and insights" },
  Shipping: { title: "Shipping", description: "Shipping and delivery management" },
  Payments: { title: "Payments", description: "Payment processing and history" },
  Reports: { title: "Reports", description: "Sales reports and analytics" },
  Settings: { title: "Settings", description: "Sales configuration" },
};

export function SalesDashboard() {
  const [activeView, setActiveView] = useState<SalesView>("Dashboard");
  const contentRef = useRef<HTMLDivElement>(null);

  // Animate when view changes
  useEffect(() => {
    if (!contentRef.current) return;

    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(40),
      duration: 400,
      easing: "easeOutExpo",
    });
  }, [activeView]);

  const handleViewChange = (view: SalesView) => {
    setActiveView(view);
  };

  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <SalesDashboardView />;
      case "Orders":
        return <SalesOrdersView />;
      case "Products":
        return <SalesProductsView />;
      case "Customers":
        return <SalesCustomersView />;
      case "Shipping":
        return <SalesShippingView />;
      case "Payments":
        return <SalesPaymentsView />;
      case "Reports":
        return <SalesReportsView />;
      case "Settings":
        return <SalesSettingsView />;
      default:
        return <SalesDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <SalesSidebar activeView={activeView} onViewChange={handleViewChange} />
      <DemoSidebarInset className="overflow-hidden">
        <div className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
              <DemoSidebarTrigger className="md:hidden h-9 w-9" />
              <div>
                <h1 className="text-lg font-semibold text-text-primary">
                  {viewTitles[activeView].title}
                </h1>
                <p className="text-xs text-text-muted">
                  {viewTitles[activeView].description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="w-4 h-4" />
                Last 30 days
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </Button>
            </div>
          </header>

          {/* Main Content */}
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            {renderContent()}
          </div>
        </div>
      </DemoSidebarInset>
    </DemoSidebarProvider>
  );
}
