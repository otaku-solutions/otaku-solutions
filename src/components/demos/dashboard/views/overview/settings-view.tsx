"use client";

import { User, Bell, Shield, Palette, Database, Save, RotateCcw } from "lucide-react";

// Profile settings
const profileSettings = [
  { id: "name", label: "Display Name", value: "John Smith", type: "text" },
  { id: "email", label: "Email Address", value: "john@company.com", type: "email" },
  { id: "timezone", label: "Timezone", value: "UTC-5 (Eastern Time)", type: "select" },
  { id: "language", label: "Language", value: "English (US)", type: "select" },
];

// Notification preferences
const notificationPrefs = [
  { id: "email-alerts", label: "Email Alerts", description: "Receive important alerts via email", enabled: true },
  { id: "push-notifications", label: "Push Notifications", description: "Browser push notifications for updates", enabled: true },
  { id: "weekly-digest", label: "Weekly Digest", description: "Summary of activity sent every Monday", enabled: false },
  { id: "marketing", label: "Marketing Updates", description: "Product news and feature announcements", enabled: false },
];

// Security settings
const securitySettings = [
  { id: "2fa", label: "Two-Factor Authentication", description: "Add an extra layer of security", status: "Enabled", statusColor: "success" },
  { id: "sessions", label: "Active Sessions", description: "Manage devices logged into your account", status: "3 devices", statusColor: "primary" },
  { id: "api-keys", label: "API Keys", description: "Manage API access tokens", status: "2 active", statusColor: "primary" },
];

// Appearance options
const themeOptions = [
  { id: "dark", label: "Dark", active: true },
  { id: "light", label: "Light", active: false },
  { id: "system", label: "System", active: false },
];

export function OverviewSettingsView() {
  return (
    <div className="p-4 space-y-4 w-full">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Workspace Settings</h2>
          <p className="text-sm text-text-muted">Manage your account and workspace preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Profile Settings */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Profile</h3>
          </div>
          <div className="space-y-4">
            {/* Avatar */}
            <div className="flex items-center gap-4 pb-4 border-b border-border">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-xl font-semibold text-primary">JS</span>
              </div>
              <div>
                <button className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary hover:bg-surface transition-colors">
                  Change Avatar
                </button>
                <p className="text-xs text-text-muted mt-1">JPG, PNG or GIF. Max 2MB</p>
              </div>
            </div>
            {/* Fields */}
            {profileSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <label className="text-sm text-text-secondary">{setting.label}</label>
                {setting.type === "select" ? (
                  <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                    <option>{setting.value}</option>
                  </select>
                ) : (
                  <input
                    type={setting.type}
                    defaultValue={setting.value}
                    className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary text-right"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Notifications</h3>
          </div>
          <div className="space-y-4">
            {notificationPrefs.map((pref) => (
              <div key={pref.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-primary">{pref.label}</p>
                  <p className="text-xs text-text-muted">{pref.description}</p>
                </div>
                <button className={`w-11 h-6 rounded-full relative ${pref.enabled ? "bg-primary" : "bg-surface-light border border-border"}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${pref.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Security</h3>
          </div>
          <div className="space-y-3">
            {securitySettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div>
                  <p className="text-sm font-medium text-text-primary">{setting.label}</p>
                  <p className="text-xs text-text-muted">{setting.description}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium bg-${setting.statusColor}/10 text-${setting.statusColor}`}>
                  {setting.status}
                </span>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              Change Password
            </button>
          </div>
        </div>

        {/* Appearance */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Palette className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Appearance</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-text-secondary mb-3 block">Theme</label>
              <div className="grid grid-cols-3 gap-2">
                {themeOptions.map((theme) => (
                  <button
                    key={theme.id}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      theme.active
                        ? "bg-primary text-white"
                        : "bg-surface-light border border-border text-text-secondary hover:text-text-primary"
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <div>
                <p className="text-sm text-text-primary">Compact Mode</p>
                <p className="text-xs text-text-muted">Reduce spacing for denser layouts</p>
              </div>
              <button className="w-11 h-6 rounded-full bg-surface-light border border-border relative">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Animations</p>
                <p className="text-xs text-text-muted">Enable motion effects</p>
              </div>
              <button className="w-11 h-6 rounded-full bg-primary relative">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Data & Storage */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Database className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Data & Storage</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Storage Used</p>
            <p className="text-2xl font-bold text-text-primary mb-2">4.2 GB</p>
            <div className="h-2 rounded-full bg-surface overflow-hidden">
              <div className="h-full w-[42%] rounded-full bg-primary" />
            </div>
            <p className="text-xs text-text-muted mt-1">of 10 GB</p>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Data Retention</p>
            <p className="text-xs text-text-muted mb-2">How long to keep historical data</p>
            <select className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary">
              <option>90 days</option>
              <option>180 days</option>
              <option>1 year</option>
              <option>Forever</option>
            </select>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Export Data</p>
            <p className="text-xs text-text-muted mb-2">Download all your data</p>
            <button className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors">
              Request Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
