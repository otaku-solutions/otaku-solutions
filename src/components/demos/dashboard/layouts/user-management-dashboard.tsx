"use client";

import { useEffect, useRef, useState } from "react";
import anime from "animejs";
import { UserPlus, Search, Users, UserCheck, Clock, TrendingUp } from "lucide-react";
import { DemoSidebarProvider, DemoSidebarInset, DemoSidebarTrigger } from "../demo-sidebar";
import { Button } from "@/components/ui/button";
import { UserManagementSidebar, type UserManagementView } from "../sidebars/user-management-sidebar";
import { StatCard } from "../shared/stat-card";
import {
  users,
  roles,
  activityLogs,
  userGrowthData,
  roleDistribution,
} from "@/lib/demo-data/user-management-data";

// Dashboard metrics with color variants
const dashboardMetrics = [
  { title: "Total Users", value: "1,247", change: 12.5, isPositive: true, icon: Users, variant: "primary" as const },
  { title: "Active Today", value: "892", change: 8.3, isPositive: true, icon: UserCheck, variant: "success" as const },
  { title: "New This Week", value: "156", change: 23.1, isPositive: true, icon: TrendingUp, variant: "accent" as const },
  { title: "Pending Invites", value: "43", change: 5.2, isPositive: false, icon: Clock, variant: "warning" as const },
];

// Avatar color palette for variety
const avatarColors = [
  { bg: "bg-primary/10", text: "text-primary" },
  { bg: "bg-accent/10", text: "text-accent" },
  { bg: "bg-success/10", text: "text-success" },
  { bg: "bg-warning/10", text: "text-warning" },
];

const viewTitles: Record<UserManagementView, { title: string; description: string }> = {
  Dashboard: { title: "User Management", description: "Overview of users and activity" },
  Users: { title: "Users", description: "Manage user accounts" },
  Roles: { title: "Roles", description: "Configure user roles" },
  Permissions: { title: "Permissions", description: "Manage access controls" },
  "Activity Logs": { title: "Activity Logs", description: "View system activity" },
  Settings: { title: "Settings", description: "Configure admin settings" },
};

function DashboardView() {
  return (
    <div className="p-3 space-y-3">
      {/* Stats Row with StatCard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {dashboardMetrics.map((metric) => (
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

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-3">
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">User Growth</h3>
          <div className="h-28 flex items-end justify-between gap-1">
            {userGrowthData.map((data) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-gradient-to-t from-primary to-primary/60 rounded-t transition-all hover:opacity-80"
                  style={{ height: `${(data.users / 1300) * 100}%` }}
                />
                <span className="text-[10px] text-text-muted">{data.month}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-medium text-text-primary mb-3">Role Distribution</h3>
          <div className="space-y-2">
            {roleDistribution.slice(0, 4).map((item) => (
              <div key={item.role} className="flex items-center justify-between">
                <span className="text-xs text-text-secondary">{item.role}</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 h-1.5 bg-border rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(item.count / 1247) * 100}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                  <span className="text-xs text-text-muted w-8">{item.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Recent Activity</h3>
        <div className="space-y-2">
          {activityLogs.slice(0, 5).map((log, index) => {
            const colorIndex = index % avatarColors.length;
            const color = avatarColors[colorIndex];
            return (
              <div
                key={log.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full ${color.bg} flex items-center justify-center`}>
                    <span className={`text-[10px] ${color.text} font-medium`}>
                      {log.userName.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-text-primary">{log.action}</p>
                    <p className="text-[10px] text-text-muted">{log.target}</p>
                  </div>
                </div>
                <span className="text-[10px] text-text-muted">{log.timestamp}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function UsersView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-text-primary">All Users</h3>
          <span className="text-xs text-text-muted">{users.length} users</span>
        </div>
        <div className="space-y-2">
          {users.slice(0, 6).map((user, index) => {
            const colorIndex = index % avatarColors.length;
            const color = avatarColors[colorIndex];
            return (
              <div
                key={user.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full ${color.bg} flex items-center justify-center`}>
                    <span className={`text-xs ${color.text} font-medium`}>{user.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm text-text-primary">{user.name}</p>
                    <p className="text-xs text-text-muted">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                    user.status === "active" ? "bg-success/10 text-success border-success/20" :
                    user.status === "pending" ? "bg-warning/10 text-warning border-warning/20" :
                    "bg-gray-500/10 text-gray-400 border-gray-500/20"
                  }`}>
                    {user.status}
                  </span>
                  <span className="text-xs text-text-muted">{user.role}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// Permission badge colors for variety
const permissionColors = [
  "bg-primary/10 text-primary",
  "bg-accent/10 text-accent",
  "bg-success/10 text-success",
  "bg-warning/10 text-warning",
];

function RolesView() {
  return (
    <div className="p-4 space-y-4">
      <div className="grid gap-3">
        {roles.map((role, roleIndex) => (
          <div
            key={role.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-text-primary">{role.name}</h3>
              <span className="text-xs text-text-muted">{role.userCount} users</span>
            </div>
            <p className="text-xs text-text-secondary mb-3">{role.description}</p>
            <div className="flex flex-wrap gap-1">
              {role.permissions.slice(0, 4).map((perm, permIndex) => (
                <span
                  key={perm}
                  className={`text-[10px] px-2 py-0.5 rounded ${permissionColors[(roleIndex + permIndex) % permissionColors.length]}`}
                >
                  {perm}
                </span>
              ))}
              {role.permissions.length > 4 && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-surface-light text-text-muted">
                  +{role.permissions.length - 4} more
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PermissionsView() {
  const allPermissions = [
    { category: "Users", permissions: ["users.view", "users.create", "users.edit", "users.delete"], color: "primary" },
    { category: "Content", permissions: ["content.view", "content.create", "content.edit", "content.delete"], color: "accent" },
    { category: "Roles", permissions: ["roles.view", "roles.manage"], color: "success" },
    { category: "Settings", permissions: ["settings.view", "settings.edit"], color: "warning" },
  ];

  const colorClasses = {
    primary: "border-primary bg-primary/20",
    accent: "border-accent bg-accent/20",
    success: "border-success bg-success/20",
    warning: "border-warning bg-warning/20",
  };

  return (
    <div className="p-4 space-y-4">
      {allPermissions.map((group) => (
        <div
          key={group.category}
          className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border"
        >
          <h3 className="text-sm font-medium text-text-primary mb-3">{group.category}</h3>
          <div className="grid grid-cols-2 gap-2">
            {group.permissions.map((perm) => (
              <div
                key={perm}
                className="flex items-center gap-2 p-2 rounded-lg bg-surface-light"
              >
                <div className={`w-4 h-4 rounded border ${colorClasses[group.color as keyof typeof colorClasses]}`} />
                <span className="text-xs text-text-secondary">{perm}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ActivityLogsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Activity History</h3>
        <div className="space-y-2">
          {activityLogs.map((log, index) => {
            const colorIndex = index % avatarColors.length;
            const color = avatarColors[colorIndex];
            return (
              <div
                key={log.id}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${color.bg} flex items-center justify-center`}>
                    <span className={`text-xs ${color.text} font-medium`}>
                      {log.userName.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-text-primary">{log.userName}</p>
                    <p className="text-xs text-text-secondary">{log.action}</p>
                    <p className="text-[10px] text-text-muted">{log.target}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-muted">{log.timestamp}</p>
                  <p className="text-[10px] text-text-muted">{log.ip}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function SettingsView() {
  return (
    <div className="p-4 space-y-4">
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Security Settings</h3>
        <div className="space-y-3">
          {[
            { label: "Require 2FA for admins", enabled: true },
            { label: "Password expiration (90 days)", enabled: true },
            { label: "Session timeout (30 min)", enabled: false },
            { label: "IP whitelist", enabled: false },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between">
              <span className="text-xs text-text-secondary">{setting.label}</span>
              <div className={`w-8 h-4 rounded-full ${setting.enabled ? "bg-primary" : "bg-surface-light"} relative`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${setting.enabled ? "right-0.5" : "left-0.5"}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-medium text-text-primary mb-3">Notifications</h3>
        <div className="space-y-3">
          {[
            { label: "Email on new user signup", enabled: true },
            { label: "Alert on failed login attempts", enabled: true },
            { label: "Weekly activity digest", enabled: false },
          ].map((setting) => (
            <div key={setting.label} className="flex items-center justify-between">
              <span className="text-xs text-text-secondary">{setting.label}</span>
              <div className={`w-8 h-4 rounded-full ${setting.enabled ? "bg-success" : "bg-surface-light"} relative`}>
                <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${setting.enabled ? "right-0.5" : "left-0.5"}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function UserManagementDashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [activeView, setActiveView] = useState<UserManagementView>("Dashboard");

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

    anime({
      targets: contentRef.current.querySelectorAll(".animate-item"),
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(40),
      duration: 400,
      easing: "easeOutExpo",
    });
  }, [activeView]);

  const handleViewChange = (view: UserManagementView) => {
    setActiveView(view);
  };

  const currentViewInfo = viewTitles[activeView];

  // Render content based on active view
  const renderContent = () => {
    switch (activeView) {
      case "Dashboard":
        return <DashboardView />;
      case "Users":
        return <UsersView />;
      case "Roles":
        return <RolesView />;
      case "Permissions":
        return <PermissionsView />;
      case "Activity Logs":
        return <ActivityLogsView />;
      case "Settings":
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <DemoSidebarProvider defaultOpen className="h-[400px] sm:h-[500px] md:h-[550px] overflow-hidden">
      <UserManagementSidebar activeView={activeView} onViewChange={handleViewChange} />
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
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Search</span>
              </Button>
              <Button variant="default" size="sm" className="gap-2">
                <UserPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Add User</span>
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
