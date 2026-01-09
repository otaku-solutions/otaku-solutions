"use client";

import { Volume2, Mic, Globe, Shield, Bell, Zap, Save, RotateCcw } from "lucide-react";

// Voice settings
const voiceSettings = [
  { id: "voice", label: "Voice Model", value: "Nova (Female)", options: ["Nova (Female)", "Echo (Male)", "Alloy (Neutral)"] },
  { id: "speed", label: "Speech Speed", value: "1.0x", options: ["0.75x", "1.0x", "1.25x", "1.5x"] },
  { id: "language", label: "Primary Language", value: "English (US)", options: ["English (US)", "English (UK)", "Spanish", "French"] },
];

// Notification settings
const notificationSettings = [
  { id: "missed", label: "Missed Call Alerts", description: "Get notified when calls are missed", enabled: true },
  { id: "escalation", label: "Escalation Alerts", description: "Alert when calls are escalated to humans", enabled: true },
  { id: "sentiment", label: "Negative Sentiment Alerts", description: "Alert for negative customer sentiment", enabled: false },
  { id: "daily", label: "Daily Summary", description: "Receive daily performance summary", enabled: true },
];

// Integration settings
const integrations = [
  { id: "crm", name: "CRM Integration", status: "connected", icon: "Salesforce" },
  { id: "calendar", name: "Calendar Sync", status: "connected", icon: "Google Calendar" },
  { id: "slack", name: "Slack Notifications", status: "disconnected", icon: "Slack" },
  { id: "webhook", name: "Webhook Events", status: "connected", icon: "Webhook" },
];

export function VoiceAgentSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Voice Agent Settings</h2>
          <p className="text-sm text-text-muted">Configure your AI voice agent preferences</p>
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
        {/* Voice Configuration */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Volume2 className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Voice Configuration</h3>
          </div>
          <div className="space-y-4">
            {voiceSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <label className="text-sm text-text-secondary">{setting.label}</label>
                <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                  {setting.options.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            ))}
            <div className="pt-4 border-t border-border">
              <label className="text-sm text-text-secondary mb-2 block">Voice Volume</label>
              <div className="flex items-center gap-3">
                <Mic className="w-4 h-4 text-text-muted" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  defaultValue="75"
                  className="flex-1 h-2 rounded-full bg-surface-light appearance-none cursor-pointer"
                />
                <span className="text-sm text-text-primary w-8">75%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Call Handling */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Zap className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Call Handling</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Auto-Answer</p>
                <p className="text-xs text-text-muted">Automatically answer incoming calls</p>
              </div>
              <button className="w-11 h-6 rounded-full bg-primary relative">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Call Recording</p>
                <p className="text-xs text-text-muted">Record all calls for quality assurance</p>
              </div>
              <button className="w-11 h-6 rounded-full bg-primary relative">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-text-primary">Sentiment Analysis</p>
                <p className="text-xs text-text-muted">Analyze caller sentiment in real-time</p>
              </div>
              <button className="w-11 h-6 rounded-full bg-primary relative">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-secondary">Max Call Duration</label>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>45 minutes</option>
                <option>60 minutes</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Bell className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Notifications</h3>
          </div>
          <div className="space-y-4">
            {notificationSettings.map((setting) => (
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

        {/* Integrations */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Globe className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Integrations</h3>
          </div>
          <div className="space-y-3">
            {integrations.map((integration) => (
              <div key={integration.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <Globe className="w-4 h-4 text-text-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{integration.name}</p>
                    <p className="text-xs text-text-muted">{integration.icon}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  integration.status === "connected" ? "bg-success/10 text-success" : "bg-surface border border-border text-text-muted"
                }`}>
                  {integration.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security Section */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Shield className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Security & Compliance</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Data Encryption</p>
            <p className="text-xs text-text-muted">AES-256 encryption enabled</p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-success/10 text-success text-xs">Active</span>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">GDPR Compliance</p>
            <p className="text-xs text-text-muted">Data handling policies enabled</p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-success/10 text-success text-xs">Compliant</span>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Call Retention</p>
            <p className="text-xs text-text-muted">Recordings kept for 90 days</p>
            <span className="inline-block mt-2 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs">90 Days</span>
          </div>
        </div>
      </div>
    </div>
  );
}
