"use client";

import { Check, AlertCircle, Info, CheckCircle, X, Settings, Filter, Search, MailOpen } from "lucide-react";

// Notification types
const notifications = [
  { id: 1, type: "success", title: "Automation completed", message: "Lead nurturing workflow finished processing 234 contacts", time: "2 min ago", read: false },
  { id: 2, type: "alert", title: "Integration warning", message: "Salesforce sync encountered 3 errors during last sync", time: "15 min ago", read: false },
  { id: 3, type: "info", title: "New feature available", message: "AI-powered content suggestions are now available in the editor", time: "1 hour ago", read: false },
  { id: 4, type: "success", title: "Report generated", message: "Weekly performance report is ready for download", time: "2 hours ago", read: true },
  { id: 5, type: "alert", title: "Storage limit", message: "You're using 85% of your allocated storage space", time: "3 hours ago", read: true },
  { id: 6, type: "info", title: "Scheduled maintenance", message: "System maintenance scheduled for Sunday 2 AM - 4 AM", time: "5 hours ago", read: true },
  { id: 7, type: "success", title: "Campaign launched", message: "Summer sale email campaign is now live", time: "Yesterday", read: true },
  { id: 8, type: "info", title: "Team update", message: "Sarah Johnson was added to the Marketing workspace", time: "Yesterday", read: true },
];

// Notification categories
const categories = [
  { id: "all", label: "All", count: 8 },
  { id: "unread", label: "Unread", count: 3 },
  { id: "alerts", label: "Alerts", count: 2 },
  { id: "system", label: "System", count: 3 },
];

export function OverviewNotificationsView() {
  return (
    <div className="p-4 space-y-4 w-full">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Notifications</h2>
          <p className="text-sm text-text-muted">Stay updated on important events and alerts</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <MailOpen className="w-4 h-4" />
            Mark all read
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Categories Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-3 min-w-0 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Categories</h3>
          <div className="space-y-2">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                  category.id === "all" ? "bg-primary/10 text-primary" : "hover:bg-surface-light text-text-secondary"
                }`}
              >
                <span className="text-sm font-medium">{category.label}</span>
                <span className={`px-2 py-0.5 rounded text-xs ${
                  category.id === "all" ? "bg-primary/20 text-primary" : "bg-surface-light text-text-muted"
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-text-primary mb-3">This Week</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Total notifications</span>
                <span className="text-sm font-medium text-text-primary">24</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Alerts resolved</span>
                <span className="text-sm font-medium text-success">18</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Pending actions</span>
                <span className="text-sm font-medium text-warning">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="animate-item opacity-0 lg:col-span-9 min-w-0 space-y-4">
          {/* Search and Filter */}
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
              <Search className="w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search notifications..."
                className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          {/* Notifications */}
          <div className="p-4 rounded-xl bg-surface border border-border space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`flex items-start gap-3 p-3 rounded-lg border transition-colors ${
                  notification.read
                    ? "bg-surface-light border-border"
                    : "bg-primary/5 border-primary/20"
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                  notification.type === "success" ? "bg-success/10" :
                  notification.type === "alert" ? "bg-destructive/10" :
                  "bg-primary/10"
                }`}>
                  {notification.type === "success" ? (
                    <CheckCircle className="w-4 h-4 text-success" />
                  ) : notification.type === "alert" ? (
                    <AlertCircle className="w-4 h-4 text-destructive" />
                  ) : (
                    <Info className="w-4 h-4 text-primary" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-text-primary">{notification.title}</h4>
                    {!notification.read && (
                      <span className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <p className="text-sm text-text-muted mb-1 line-clamp-2">{notification.message}</p>
                  <span className="text-xs text-text-muted">{notification.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  {!notification.read && (
                    <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Mark as read">
                      <Check className="w-4 h-4 text-text-muted" />
                    </button>
                  )}
                  <button className="p-1.5 rounded-lg hover:bg-surface transition-colors" title="Dismiss">
                    <X className="w-4 h-4 text-text-muted" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center">
            <button className="px-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
              Load older notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
