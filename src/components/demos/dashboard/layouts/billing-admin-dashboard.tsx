"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Download, Plus, DollarSign, CreditCard, FileText, Package, TrendingUp, TrendingDown } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { BillingAdminSidebar, type BillingAdminView } from "../sidebars/billing-admin-sidebar";
import { StatCard } from "../shared/stat-card";

const viewTitles: Record<BillingAdminView, { title: string; description: string }> = {
  Dashboard: { title: "Billing Overview", description: "Monitor revenue and subscriptions" },
  Subscriptions: { title: "Subscriptions", description: "Manage customer subscriptions" },
  Invoices: { title: "Invoices", description: "View and manage invoices" },
  Plans: { title: "Pricing Plans", description: "Configure subscription plans" },
  Usage: { title: "Usage Analytics", description: "Track usage metrics and trends" },
  Settings: { title: "Billing Settings", description: "Configure billing preferences" },
};

// Dashboard metrics with color variants
const billingMetrics = [
  { title: "MRR", value: "$47,890", change: 12.5, isPositive: true, icon: DollarSign, variant: "success" as const },
  { title: "Active Subs", value: "892", change: 8.3, isPositive: true, icon: CreditCard, variant: "primary" as const },
  { title: "Churn Rate", value: "2.3%", change: 0.5, isPositive: false, icon: TrendingDown, variant: "warning" as const },
  { title: "Growth", value: "+12.5%", change: 3.2, isPositive: true, icon: TrendingUp, variant: "accent" as const },
];

// Revenue data for chart
const revenueData = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 42 },
  { month: "Mar", value: 38 },
  { month: "Apr", value: 55 },
  { month: "May", value: 48 },
  { month: "Jun", value: 62 },
  { month: "Jul", value: 58 },
  { month: "Aug", value: 72 },
  { month: "Sep", value: 68 },
  { month: "Oct", value: 78 },
  { month: "Nov", value: 85 },
  { month: "Dec", value: 92 },
];

// Revenue by plan data
const planRevenue = [
  { name: "Enterprise", value: 65, color: "bg-primary" },
  { name: "Pro", value: 45, color: "bg-accent" },
  { name: "Starter", value: 25, color: "bg-success" },
  { name: "Free", value: 0, color: "bg-warning" },
];

// Recent activity data
const recentActivity = [
  { action: "New subscription", customer: "Acme Corp", plan: "Enterprise", time: "2m ago", type: "success" },
  { action: "Payment received", customer: "TechStart", plan: "Pro", time: "15m ago", type: "success" },
  { action: "Subscription upgraded", customer: "GlobalTech", plan: "Enterprise", time: "1h ago", type: "primary" },
  { action: "Cancellation", customer: "StartupXYZ", plan: "Starter", time: "3h ago", type: "warning" },
];

function BillingDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Stats Row with StatCard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {billingMetrics.map((metric) => (
          <div key={metric.title} className="animate-item opacity-0">
            <StatCard
              title={metric.title}
              value={metric.value}
              icon={metric.icon}
              trend={{ value: metric.change, isPositive: metric.isPositive }}
              variant={metric.variant}
            />
          </div>
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Monthly Revenue</h3>
        <div className="h-28 flex items-end justify-around gap-1">
          {revenueData.map((item, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-gradient-to-t from-success to-success/60 rounded-t transition-all hover:opacity-80"
                style={{ height: `${item.value}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-text-muted">
          <span>Jan</span>
          <span>Mar</span>
          <span>May</span>
          <span>Jul</span>
          <span>Sep</span>
          <span>Nov</span>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid md:grid-cols-2 gap-3">
        {/* Revenue by Plan */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Revenue by Plan</h3>
          <div className="space-y-2">
            {planRevenue.map((plan) => (
              <div key={plan.name} className="flex items-center gap-2">
                <span className="text-xs text-text-secondary w-20">{plan.name}</span>
                <div className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                  <div className={`h-full ${plan.color} rounded-full`} style={{ width: `${plan.value}%` }} />
                </div>
                <span className="text-xs font-medium text-text-primary w-8">{plan.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Recent Activity</h3>
          <div className="space-y-2">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${
                  item.type === 'success' ? 'bg-success' :
                  item.type === 'primary' ? 'bg-primary' : 'bg-warning'
                }`} />
                <div className="flex-1 min-w-0">
                  <span className="text-xs text-text-primary truncate block">{item.action}</span>
                  <span className="text-[10px] text-text-muted">{item.customer}</span>
                </div>
                <span className="text-[10px] text-text-muted">{item.time}</span>
              </div>
            ))}
          </div>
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
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <BillingAdminSidebar activeView={activeView} onViewChange={handleViewChange} />
      <DemoSidebarInset className="overflow-hidden">
        <div ref={containerRef} className="flex flex-col h-full bg-background">
          {/* Header */}
          <header className="shrink-0 animate-item opacity-0 flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
            <div className="flex items-center gap-3">
              {/* Mobile sidebar trigger */}
              <DemoSidebarTrigger className="md:hidden h-9 w-9" />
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
      </DemoSidebarInset>
    </DemoSidebarProvider>
  );
}
