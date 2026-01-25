"use client";

import { Shield, Bell, Globe, Database, Save, RotateCcw } from "lucide-react";

const securitySettings = [
  { label: "Two-Factor Authentication", enabled: true },
  { label: "Session Timeout (30 min)", enabled: true },
  { label: "IP Whitelist", enabled: false },
];

const notificationSettings = [
  { label: "Email on new user signup", enabled: true },
  { label: "Alert on failed logins", enabled: true },
  { label: "Weekly analytics digest", enabled: false },
];

export function AdminSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Platform Settings</h2>
          <p className="text-sm text-text-muted">Configure your admin panel preferences</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500 text-white text-sm hover:bg-amber-600 transition-colors">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Settings Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Security */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Security</h3>
          </div>
          <div className="space-y-4">
            {securitySettings.map((setting) => (
              <div key={setting.label} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{setting.label}</span>
                <button
                  className={`w-11 h-6 rounded-full relative transition-colors ${
                    setting.enabled ? "bg-amber-500" : "bg-surface-light border border-border"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      setting.enabled ? "right-1" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Notifications</h3>
          </div>
          <div className="space-y-4">
            {notificationSettings.map((setting) => (
              <div key={setting.label} className="flex items-center justify-between">
                <span className="text-sm text-text-secondary">{setting.label}</span>
                <button
                  className={`w-11 h-6 rounded-full relative transition-colors ${
                    setting.enabled ? "bg-amber-500" : "bg-surface-light border border-border"
                  }`}
                >
                  <span
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                      setting.enabled ? "right-1" : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* General */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Globe className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">General</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Timezone</span>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>UTC</option>
                <option>EST</option>
                <option>PST</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Language</span>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Database className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Data</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Data Retention</span>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/50">
                <option>90 days</option>
                <option>180 days</option>
                <option>1 year</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Auto Backup</span>
              <button className="w-11 h-6 rounded-full bg-amber-500 relative">
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
