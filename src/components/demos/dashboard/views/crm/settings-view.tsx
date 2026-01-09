"use client";

import { Settings, Users, Mail, Bell, Database, Workflow, Save, RotateCcw } from "lucide-react";

// Pipeline stages
const pipelineStages = [
  { id: 1, name: "Lead", color: "bg-primary", order: 1 },
  { id: 2, name: "Qualified", color: "bg-accent", order: 2 },
  { id: 3, name: "Proposal", color: "bg-warning", order: 3 },
  { id: 4, name: "Negotiation", color: "bg-success", order: 4 },
  { id: 5, name: "Closed Won", color: "bg-success", order: 5 },
  { id: 6, name: "Closed Lost", color: "bg-destructive", order: 6 },
];

// Notification settings
const notificationSettings = [
  { id: "new-lead", label: "New Lead Assigned", description: "Get notified when a lead is assigned to you", enabled: true },
  { id: "deal-update", label: "Deal Stage Changes", description: "Notify when deals move between stages", enabled: true },
  { id: "task-due", label: "Task Due Reminders", description: "Remind about upcoming task deadlines", enabled: true },
  { id: "email-open", label: "Email Opens", description: "Notify when contacts open your emails", enabled: false },
];

// Email settings
const emailSettings = [
  { id: "signature", label: "Email Signature", value: "Enabled" },
  { id: "tracking", label: "Email Tracking", value: "Enabled" },
  { id: "templates", label: "Default Template", value: "Professional" },
];

// Team members
const teamMembers = [
  { id: 1, name: "John Smith", email: "john@company.com", role: "Sales Manager", avatar: "JS" },
  { id: 2, name: "Sarah Chen", email: "sarah@company.com", role: "Sales Rep", avatar: "SC" },
  { id: 3, name: "Mike Johnson", email: "mike@company.com", role: "Sales Rep", avatar: "MJ" },
  { id: 4, name: "Emily Davis", email: "emily@company.com", role: "SDR", avatar: "ED" },
];

export function CRMSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">CRM Settings</h2>
          <p className="text-sm text-text-muted">Configure your sales pipeline and preferences</p>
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
        {/* Pipeline Configuration */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Workflow className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Pipeline Stages</h3>
          </div>
          <div className="space-y-3">
            {pipelineStages.map((stage) => (
              <div key={stage.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                  <span className="text-sm font-medium text-text-primary">{stage.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">Order: {stage.order}</span>
                  <button className="p-1 rounded hover:bg-surface transition-colors">
                    <Settings className="w-4 h-4 text-text-muted" />
                  </button>
                </div>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              + Add Stage
            </button>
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

        {/* Email Settings */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Mail className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Email Settings</h3>
          </div>
          <div className="space-y-4">
            {emailSettings.map((setting) => (
              <div key={setting.id} className="flex items-center justify-between">
                <label className="text-sm text-text-secondary">{setting.label}</label>
                <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                  <option>{setting.value}</option>
                </select>
              </div>
            ))}
            <div className="pt-4 border-t border-border">
              <label className="text-sm text-text-secondary mb-2 block">Connected Email Account</label>
              <div className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-text-muted" />
                  <span className="text-sm text-text-primary">john@company.com</span>
                </div>
                <span className="px-2 py-0.5 rounded text-xs font-medium bg-success/10 text-success">Connected</span>
              </div>
            </div>
          </div>
        </div>

        {/* Team Management */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-warning" />
            </div>
            <h3 className="font-semibold text-text-primary">Team Members</h3>
          </div>
          <div className="space-y-3">
            {teamMembers.map((member) => (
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
                  <option>Sales Manager</option>
                  <option>Sales Rep</option>
                  <option>SDR</option>
                  <option>Admin</option>
                </select>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              + Invite Team Member
            </button>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Database className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Data Management</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Import Contacts</p>
            <p className="text-xs text-text-muted mb-2">Upload CSV or Excel files</p>
            <button className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors">
              Import Data
            </button>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Export Data</p>
            <p className="text-xs text-text-muted mb-2">Download all CRM data</p>
            <button className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors">
              Export Data
            </button>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <p className="text-sm font-medium text-text-primary mb-1">Duplicate Detection</p>
            <p className="text-xs text-text-muted mb-2">Find and merge duplicates</p>
            <button className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary hover:bg-primary hover:text-white hover:border-primary transition-colors">
              Scan Duplicates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
