"use client";

import { Globe, Code, Shield, Users, Save, RotateCcw } from "lucide-react";

// Tracking settings
const trackingSettings = [
  { id: "pageviews", label: "Track Page Views", description: "Record all page visits", enabled: true },
  { id: "events", label: "Track Events", description: "Record button clicks and interactions", enabled: true },
  { id: "conversions", label: "Track Conversions", description: "Monitor goal completions", enabled: true },
  { id: "outbound", label: "Track Outbound Links", description: "Record clicks to external sites", enabled: false },
  { id: "downloads", label: "Track Downloads", description: "Monitor file downloads", enabled: true },
];

// Privacy settings
const privacySettings = [
  { id: "anonymize", label: "Anonymize IP Addresses", description: "Mask visitor IP addresses for GDPR compliance", enabled: true },
  { id: "cookies", label: "Cookie Consent Required", description: "Wait for consent before tracking", enabled: true },
  { id: "donottrack", label: "Respect Do Not Track", description: "Honor browser DNT settings", enabled: false },
];

// Connected domains
const connectedDomains = [
  { id: 1, domain: "example.com", status: "active", pageviews: "45.2K", lastSync: "2 min ago" },
  { id: 2, domain: "blog.example.com", status: "active", pageviews: "12.8K", lastSync: "5 min ago" },
  { id: 3, domain: "shop.example.com", status: "pending", pageviews: "-", lastSync: "Verification pending" },
];

// Team access
const teamAccess = [
  { id: 1, name: "John Smith", email: "john@company.com", role: "Admin", avatar: "JS" },
  { id: 2, name: "Sarah Chen", email: "sarah@company.com", role: "Analyst", avatar: "SC" },
  { id: 3, name: "Mike Johnson", email: "mike@company.com", role: "Viewer", avatar: "MJ" },
];

export function AnalyticsSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Analytics Settings</h2>
          <p className="text-sm text-text-muted">Configure tracking and privacy preferences</p>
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
        {/* Tracking Configuration */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Code className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Tracking Configuration</h3>
          </div>
          <div className="space-y-4">
            {trackingSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-primary">{setting.label}</p>
                  <p className="text-xs text-text-muted">{setting.description}</p>
                </div>
                <button className={`w-11 h-6 rounded-full relative ${setting.enabled ? "bg-primary" : "bg-surface-light border border-border"}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${setting.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Shield className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Privacy Settings</h3>
          </div>
          <div className="space-y-4">
            {privacySettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-primary">{setting.label}</p>
                  <p className="text-xs text-text-muted">{setting.description}</p>
                </div>
                <button className={`w-11 h-6 rounded-full relative ${setting.enabled ? "bg-primary" : "bg-surface-light border border-border"}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${setting.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <label className="text-sm text-text-secondary">Data Retention Period</label>
                <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                  <option>14 months</option>
                  <option>26 months</option>
                  <option>38 months</option>
                  <option>50 months</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Connected Domains */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Globe className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Connected Domains</h3>
          </div>
          <div className="space-y-3">
            {connectedDomains.map((domain) => (
              <div key={domain.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <Globe className="w-4 h-4 text-text-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{domain.domain}</p>
                    <p className="text-xs text-text-muted">{domain.lastSync}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-text-muted">{domain.pageviews}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    domain.status === "active" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"
                  }`}>
                    {domain.status}
                  </span>
                </div>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              + Add Domain
            </button>
          </div>
        </div>

        {/* Team Access */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Team Access</h3>
          </div>
          <div className="space-y-3">
            {teamAccess.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">{member.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{member.name}</p>
                    <p className="text-xs text-text-muted">{member.email}</p>
                  </div>
                </div>
                <select className="px-2 py-1 rounded bg-surface border border-border text-xs text-text-primary">
                  <option>{member.role}</option>
                  <option>Admin</option>
                  <option>Analyst</option>
                  <option>Viewer</option>
                </select>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              + Invite Team Member
            </button>
          </div>
        </div>
      </div>

      {/* Tracking Code */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Code className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Tracking Code</h3>
        </div>
        <div className="p-4 rounded-lg bg-surface-light border border-border font-mono text-sm text-text-secondary overflow-x-auto">
          <pre>{`<script async src="https://analytics.example.com/script.js"></script>
<script>
  window.analytics = window.analytics || [];
  analytics.init('YOUR-SITE-ID');
  analytics.track();
</script>`}</pre>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <button className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-surface-light transition-colors">
            Copy Code
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-surface-light transition-colors">
            View Documentation
          </button>
        </div>
      </div>
    </div>
  );
}
