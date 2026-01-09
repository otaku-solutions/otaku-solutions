"use client";

import { Globe, Palette, Clock, Save, RotateCcw, Link, Users } from "lucide-react";

// Publishing settings
const publishingSettings = [
  { id: "auto-publish", label: "Auto-Publish Scheduled Posts", description: "Automatically publish posts at scheduled times", enabled: true },
  { id: "review", label: "Require Review Before Publishing", description: "Posts need approval before going live", enabled: false },
  { id: "seo", label: "Auto-Generate SEO Metadata", description: "Automatically create meta descriptions", enabled: true },
  { id: "social", label: "Auto-Share to Social Media", description: "Share new posts to connected accounts", enabled: true },
];

// Connected platforms
const platforms = [
  { id: "twitter", name: "Twitter/X", status: "connected", followers: "12.4K" },
  { id: "linkedin", name: "LinkedIn", status: "connected", followers: "8.2K" },
  { id: "facebook", name: "Facebook", status: "connected", followers: "15.7K" },
  { id: "instagram", name: "Instagram", status: "disconnected", followers: "-" },
];

// Team members with content access
const teamMembers = [
  { id: 1, name: "Sarah Johnson", role: "Editor", avatar: "SJ", permissions: "Full Access" },
  { id: 2, name: "Mike Chen", role: "Writer", avatar: "MC", permissions: "Create & Edit" },
  { id: 3, name: "Emily Davis", role: "Reviewer", avatar: "ED", permissions: "Review Only" },
];

export function ContentHubSettingsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-text-primary">Content Hub Settings</h2>
          <p className="text-sm text-text-muted">Configure your content management preferences</p>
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
        {/* Publishing Settings */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Globe className="w-4 h-4 text-primary" />
            </div>
            <h3 className="font-semibold text-text-primary">Publishing Settings</h3>
          </div>
          <div className="space-y-4">
            {publishingSettings.map((setting) => (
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

        {/* Scheduling Preferences */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-accent" />
            </div>
            <h3 className="font-semibold text-text-primary">Scheduling Preferences</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-secondary">Default Timezone</label>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>UTC-5 (Eastern Time)</option>
                <option>UTC-8 (Pacific Time)</option>
                <option>UTC+0 (GMT)</option>
                <option>UTC+1 (Central European)</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-secondary">Best Times to Post</label>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>Auto-detect</option>
                <option>Morning (9 AM)</option>
                <option>Afternoon (2 PM)</option>
                <option>Evening (7 PM)</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-sm text-text-secondary">Post Frequency Limit</label>
              <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>No limit</option>
                <option>3 posts per day</option>
                <option>5 posts per day</option>
                <option>10 posts per day</option>
              </select>
            </div>
            <div className="pt-4 border-t border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-text-primary">Queue Buffer Days</p>
                <span className="text-sm text-text-muted">7 days</span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                defaultValue="7"
                className="w-full h-2 rounded-full bg-surface-light appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Connected Platforms */}
        <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
              <Link className="w-4 h-4 text-success" />
            </div>
            <h3 className="font-semibold text-text-primary">Connected Platforms</h3>
          </div>
          <div className="space-y-3">
            {platforms.map((platform) => (
              <div key={platform.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <Globe className="w-4 h-4 text-text-muted" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{platform.name}</p>
                    <p className="text-xs text-text-muted">{platform.followers} followers</p>
                  </div>
                </div>
                <button className={`px-3 py-1 rounded text-xs font-medium ${
                  platform.status === "connected"
                    ? "bg-success/10 text-success"
                    : "bg-primary text-white hover:bg-primary/90"
                }`}>
                  {platform.status === "connected" ? "Connected" : "Connect"}
                </button>
              </div>
            ))}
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
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-medium text-primary">{member.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-text-primary">{member.name}</p>
                    <p className="text-xs text-text-muted">{member.role}</p>
                  </div>
                </div>
                <select className="px-2 py-1 rounded bg-surface border border-border text-xs text-text-primary">
                  <option>{member.permissions}</option>
                  <option>Full Access</option>
                  <option>Create & Edit</option>
                  <option>Review Only</option>
                  <option>View Only</option>
                </select>
              </div>
            ))}
            <button className="w-full py-2 rounded-lg border border-dashed border-border text-sm text-text-muted hover:text-text-primary hover:border-primary transition-colors">
              + Invite Team Member
            </button>
          </div>
        </div>
      </div>

      {/* Content Defaults */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
            <Palette className="w-4 h-4 text-destructive" />
          </div>
          <h3 className="font-semibold text-text-primary">Content Defaults</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <label className="text-sm text-text-secondary mb-2 block">Default Category</label>
            <select className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary">
              <option>Blog Posts</option>
              <option>News</option>
              <option>Tutorials</option>
              <option>Case Studies</option>
            </select>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <label className="text-sm text-text-secondary mb-2 block">Default Author</label>
            <select className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary">
              <option>Current User</option>
              <option>Team Account</option>
              <option>Company Name</option>
            </select>
          </div>
          <div className="p-3 rounded-lg bg-surface-light border border-border">
            <label className="text-sm text-text-secondary mb-2 block">Default Status</label>
            <select className="w-full px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary">
              <option>Draft</option>
              <option>Pending Review</option>
              <option>Scheduled</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
