"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { Calendar, Zap, Clock, AlertTriangle, Key, CheckCircle, XCircle, Code } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { ApiDeveloperSidebar, type ApiDeveloperView } from "../sidebars/api-developer-sidebar";
import { StatCard } from "../shared/stat-card";

const viewTitles: Record<ApiDeveloperView, { title: string; description: string }> = {
  Dashboard: { title: "API Dashboard", description: "Monitor your API performance" },
  Usage: { title: "Usage Analytics", description: "Detailed API usage statistics" },
  Endpoints: { title: "API Endpoints", description: "Manage your API endpoints" },
  Logs: { title: "Request Logs", description: "View recent API requests" },
  Documentation: { title: "Documentation", description: "API reference and guides" },
  Settings: { title: "Settings", description: "Configure your API settings" },
};

// Dashboard metrics
const apiMetrics = [
  { title: "Total API Calls", value: "1.2M", change: 15.3, isPositive: true, icon: Zap, variant: "primary" as const },
  { title: "Avg Latency", value: "45ms", change: 8.2, isPositive: true, icon: Clock, variant: "accent" as const },
  { title: "Error Rate", value: "0.12%", change: 2.1, isPositive: true, icon: AlertTriangle, variant: "success" as const },
  { title: "Active Keys", value: "24", change: 4, isPositive: true, icon: Key, variant: "default" as const },
];

// Endpoint data
const endpointData = [
  { endpoint: "/api/v1/users", calls: 452000, latency: 32, status: "healthy" },
  { endpoint: "/api/v1/products", calls: 328000, latency: 45, status: "healthy" },
  { endpoint: "/api/v1/orders", calls: 245000, latency: 68, status: "warning" },
  { endpoint: "/api/v1/auth", calls: 189000, latency: 28, status: "healthy" },
];

function ApiDeveloperDashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {apiMetrics.map((metric) => (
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

      {/* API Calls Chart */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">API Calls Over Time</h3>
        <div className="h-28 flex items-end justify-around gap-1">
          {[45, 65, 55, 80, 70, 90, 75, 85, 95, 88, 92, 78].map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div
                className="w-full bg-gradient-to-t from-primary to-accent rounded-t transition-all hover:opacity-80"
                style={{ height: `${h}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[10px] text-text-muted">
          <span>12:00</span>
          <span>14:00</span>
          <span>16:00</span>
          <span>18:00</span>
          <span>20:00</span>
          <span>22:00</span>
        </div>
      </div>

      {/* Endpoints Grid */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Calls by Endpoint</h3>
          <div className="space-y-2">
            {endpointData.map((ep) => (
              <div key={ep.endpoint} className="flex items-center gap-2">
                <Code className="w-3 h-3 text-primary" />
                <span className="text-xs text-text-secondary flex-1 truncate">{ep.endpoint}</span>
                <span className="text-xs font-medium text-text-primary">{(ep.calls / 1000).toFixed(0)}K</span>
                <div className="w-12 h-1.5 bg-border rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(ep.calls / 452000) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Latency by Endpoint</h3>
          <div className="space-y-2">
            {endpointData.map((ep) => (
              <div key={ep.endpoint} className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${ep.status === 'healthy' ? 'bg-success' : 'bg-warning'}`} />
                <span className="text-xs text-text-secondary flex-1 truncate">{ep.endpoint}</span>
                <span className={`text-xs font-medium ${ep.latency > 50 ? 'text-warning' : 'text-success'}`}>{ep.latency}ms</span>
                <div className="w-12 h-1.5 bg-border rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${ep.latency > 50 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${(ep.latency / 100) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiDeveloperUsageView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">Usage Analytics View - Coming Soon</p>
      </div>
    </div>
  );
}

// Full endpoint list
const allEndpoints = [
  { path: "/api/v1/users", method: "GET", status: "active", calls: "452K", latency: "32ms" },
  { path: "/api/v1/users/:id", method: "GET", status: "active", calls: "234K", latency: "28ms" },
  { path: "/api/v1/products", method: "GET", status: "active", calls: "328K", latency: "45ms" },
  { path: "/api/v1/orders", method: "POST", status: "active", calls: "156K", latency: "68ms" },
  { path: "/api/v1/auth/login", method: "POST", status: "active", calls: "189K", latency: "42ms" },
];

const methodColors = {
  GET: "bg-success/10 text-success",
  POST: "bg-primary/10 text-primary",
  PUT: "bg-warning/10 text-warning",
  DELETE: "bg-red-500/10 text-red-500",
};

function ApiDeveloperEndpointsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">API Endpoints</h3>
        <div className="space-y-2">
          {allEndpoints.map((ep) => (
            <div key={ep.path} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
              <span className={`px-2 py-0.5 text-[10px] font-medium rounded ${methodColors[ep.method as keyof typeof methodColors]}`}>
                {ep.method}
              </span>
              <code className="text-xs text-text-primary font-mono flex-1">{ep.path}</code>
              <span className="text-xs text-text-muted">{ep.calls}</span>
              <span className="text-xs text-success">{ep.latency}</span>
              <div className={`w-2 h-2 rounded-full ${ep.status === 'active' ? 'bg-success' : 'bg-warning'}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Request logs
const requestLogs = [
  { id: "req_1a2b3c", endpoint: "/api/v1/users", method: "GET", status: 200, latency: 32, time: "2s ago" },
  { id: "req_2b3c4d", endpoint: "/api/v1/orders", method: "POST", status: 201, latency: 68, time: "5s ago" },
  { id: "req_3c4d5e", endpoint: "/api/v1/products", method: "GET", status: 200, latency: 45, time: "12s ago" },
  { id: "req_4d5e6f", endpoint: "/api/v1/auth", method: "POST", status: 401, latency: 28, time: "18s ago" },
  { id: "req_5e6f7g", endpoint: "/api/v1/users/123", method: "PUT", status: 200, latency: 52, time: "25s ago" },
];

function ApiDeveloperLogsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-4">Request Logs</h3>
        <div className="space-y-2">
          {requestLogs.map((log) => (
            <div key={log.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors">
              <div className={`w-2 h-2 rounded-full ${log.status < 300 ? 'bg-success' : log.status < 400 ? 'bg-warning' : 'bg-red-500'}`} />
              <span className={`px-2 py-0.5 text-[10px] font-medium rounded ${methodColors[log.method as keyof typeof methodColors]}`}>
                {log.method}
              </span>
              <code className="text-xs text-text-primary font-mono flex-1 truncate">{log.endpoint}</code>
              <span className={`text-xs font-medium ${log.status < 300 ? 'text-success' : log.status < 400 ? 'text-warning' : 'text-red-500'}`}>
                {log.status}
              </span>
              <span className="text-xs text-text-muted">{log.latency}ms</span>
              <span className="text-[10px] text-text-muted">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApiDeveloperDocumentationView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">API Documentation View - Coming Soon</p>
      </div>
    </div>
  );
}

function ApiDeveloperSettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border h-64 flex items-center justify-center">
        <p className="text-text-muted">Settings View - Coming Soon</p>
      </div>
    </div>
  );
}

export function ApiDeveloperDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<ApiDeveloperView>("Dashboard");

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

  const handleViewChange = (view: ApiDeveloperView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <ApiDeveloperDashboardView />;
      case "Usage":
        return <ApiDeveloperUsageView />;
      case "Endpoints":
        return <ApiDeveloperEndpointsView />;
      case "Logs":
        return <ApiDeveloperLogsView />;
      case "Documentation":
        return <ApiDeveloperDocumentationView />;
      case "Settings":
        return <ApiDeveloperSettingsView />;
      default:
        return <ApiDeveloperDashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <ApiDeveloperSidebar activeView={activeView} onViewChange={handleViewChange} />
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
            <Button variant="outline" size="sm" className="gap-2">
              <Calendar className="w-4 h-4" />
              Last 24h
            </Button>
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
