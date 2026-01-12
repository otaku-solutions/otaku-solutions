"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Download, Plus, DollarSign, CreditCard, FileText, Package, BarChart3, Settings } from "lucide-react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { BillingAdminSidebar, type BillingAdminView } from "../sidebars/billing-admin-sidebar";

const viewTitles: Record<BillingAdminView, { title: string; description: string }> = {
  Dashboard: { title: "Billing Overview", description: "Monitor revenue and subscriptions" },
  Subscriptions: { title: "Subscriptions", description: "Manage customer subscriptions" },
  Invoices: { title: "Invoices", description: "View and manage invoices" },
  Plans: { title: "Pricing Plans", description: "Configure subscription plans" },
  Usage: { title: "Usage Analytics", description: "Track usage metrics and trends" },
  Settings: { title: "Billing Settings", description: "Configure billing preferences" },
};

// Placeholder view components (to be replaced in Round 2)
function BillingDashboardView() {
  return (
    <div className="p-4 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "MRR", value: "$47,890", icon: DollarSign, color: "text-green-500" },
          { label: "Active Subs", value: "892", icon: CreditCard, color: "text-blue-500" },
          { label: "Churn Rate", value: "2.3%", icon: BarChart3, color: "text-amber-500" },
          { label: "Growth", value: "+12.5%", icon: BarChart3, color: "text-primary" },
        ].map((metric) => (
          <div key={metric.label} className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 mb-2">
              <metric.icon className={`w-4 h-4 ${metric.color}`} />
              <span className="text-xs text-text-muted">{metric.label}</span>
            </div>
            <p className="text-xl font-bold text-text-primary">{metric.value}</p>
          </div>
        ))}
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-48 flex items-center justify-center">
        <p className="text-text-muted text-sm">Revenue Chart Placeholder</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-40 flex items-center justify-center">
          <p className="text-text-muted text-sm">Revenue by Plan</p>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-40 flex items-center justify-center">
          <p className="text-text-muted text-sm">Recent Activity</p>
        </div>
      </div>
    </div>
  );
}

function BillingSubscriptionsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">All Subscriptions</h3>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          New Subscription
        </Button>
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="space-y-3">
          {["Acme Corp - Enterprise", "TechStart - Pro", "GlobalTech - Enterprise", "Startup Labs - Trial"].map((sub, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <span className="text-sm text-text-primary">{sub}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BillingInvoicesView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">All Invoices</h3>
        <Button size="sm" variant="outline" className="gap-2">
          <FileText className="w-4 h-4" />
          Generate Invoice
        </Button>
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="space-y-3">
          {[
            { id: "INV-2025-0001", customer: "Acme Corp", amount: "$499", status: "Paid" },
            { id: "INV-2025-0002", customer: "TechStart", amount: "$79", status: "Pending" },
            { id: "INV-2025-0003", customer: "GlobalTech", amount: "$499", status: "Overdue" },
          ].map((inv) => (
            <div key={inv.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <div>
                <span className="text-sm text-text-primary font-medium">{inv.id}</span>
                <p className="text-xs text-text-muted">{inv.customer}</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-text-primary">{inv.amount}</span>
                <p className={`text-xs ${inv.status === 'Paid' ? 'text-green-500' : inv.status === 'Overdue' ? 'text-red-500' : 'text-yellow-500'}`}>
                  {inv.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BillingPlansView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="font-semibold text-text-primary">Pricing Plans</h3>
        <Button size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Add Plan
        </Button>
      </div>
      <div className="animate-item opacity-0 grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { name: "Free", price: "$0", users: "1,245" },
          { name: "Starter", price: "$29", users: "456" },
          { name: "Pro", price: "$79", users: "312" },
          { name: "Enterprise", price: "$499", users: "124" },
        ].map((plan) => (
          <div key={plan.name} className="p-4 rounded-xl bg-surface border border-border text-center">
            <Package className="w-6 h-6 mx-auto mb-2 text-primary" />
            <h4 className="font-semibold text-text-primary">{plan.name}</h4>
            <p className="text-lg font-bold text-accent">{plan.price}</p>
            <p className="text-xs text-text-muted">{plan.users} users</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BillingUsageView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0">
        <h3 className="font-semibold text-text-primary mb-4">Usage Analytics</h3>
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-48 flex items-center justify-center">
        <p className="text-text-muted text-sm">Conversion Funnel Chart</p>
      </div>
      <div className="animate-item opacity-0 grid md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-surface border border-border h-32 flex items-center justify-center">
          <p className="text-text-muted text-sm">Trial to Paid Conversion</p>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border h-32 flex items-center justify-center">
          <p className="text-text-muted text-sm">Plan Upgrades</p>
        </div>
      </div>
    </div>
  );
}

function BillingSettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0">
        <h3 className="font-semibold text-text-primary mb-4">Billing Settings</h3>
      </div>
      <div className="animate-item opacity-0 space-y-4">
        {[
          { label: "Payment Gateway", value: "Stripe" },
          { label: "Default Currency", value: "USD" },
          { label: "Invoice Prefix", value: "INV-" },
          { label: "Tax Rate", value: "0%" },
        ].map((setting) => (
          <div key={setting.label} className="flex items-center justify-between p-4 rounded-xl bg-surface border border-border">
            <span className="text-sm text-text-primary">{setting.label}</span>
            <span className="text-sm text-text-muted">{setting.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BillingAdminDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<BillingAdminView>("Dashboard");

  // Initial animation on mount
  useEffect(() => {
    if (!containerRef.current) return;

    anime({
      targets: containerRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(50),
      duration: 500,
      easing: "easeOutExpo",
    });
  }, []);

  // Animation when view changes
  useEffect(() => {
    if (!contentRef.current) return;

    // Animate content area
    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(40),
      duration: 400,
      easing: "easeOutExpo",
    });
  }, [activeView]);

  const handleViewChange = (view: BillingAdminView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <BillingDashboardView />;
      case "Subscriptions":
        return <BillingSubscriptionsView />;
      case "Invoices":
        return <BillingInvoicesView />;
      case "Plans":
        return <BillingPlansView />;
      case "Usage":
        return <BillingUsageView />;
      case "Settings":
        return <BillingSettingsView />;
      default:
        return <BillingDashboardView />;
    }
  };

  return (
    <SidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <BillingAdminSidebar activeView={activeView} onViewChange={handleViewChange} />
      <SidebarInset className="overflow-hidden">
        <div ref={containerRef} className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 animate-item opacity-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
              <SidebarTrigger className="md:hidden h-9 w-9" />
              <div>
                <h1 className="text-lg font-semibold text-text-primary">
                  {currentViewInfo.title}
                </h1>
                <p className="text-xs text-text-muted">
                  {currentViewInfo.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="w-4 h-4" />
                This Month
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </header>

          {/* Main Content - Dynamic based on activeView */}
          <div ref={contentRef} key={activeView} className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            {renderContent()}
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
