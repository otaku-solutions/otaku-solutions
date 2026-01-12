"use client";

import { Building, Globe, Flag, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

export function GeneralView() {
  return (
    <div className="p-3 space-y-3">
      {/* Organization Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Building className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Organization</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Organization Name</label>
              <input
                type="text"
                defaultValue="Acme Corporation"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">Logo</label>
              <div className="mt-1 flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 font-bold">
                  AC
                </div>
                <Button variant="outline" size="sm">Upload Logo</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Locale Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Locale Settings</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Timezone</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>UTC (Coordinated Universal Time)</option>
                <option>America/New_York (Eastern Time)</option>
                <option>America/Los_Angeles (Pacific Time)</option>
                <option>Europe/London (GMT)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">Language</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Flags */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Flag className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Feature Flags</h3>
          </div>

          <div className="space-y-3">
            {[
              { name: "Beta Features", description: "Enable beta features for testing", enabled: true },
              { name: "Analytics V2", description: "Use new analytics engine", enabled: true },
              { name: "AI Assistant", description: "Enable AI-powered assistant", enabled: false },
              { name: "Dark Mode", description: "Allow dark mode theme", enabled: true },
            ].map((flag) => (
              <div key={flag.name} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-text-primary">{flag.name}</p>
                  <p className="text-xs text-text-muted">{flag.description}</p>
                </div>
                <button className={`relative w-11 h-6 rounded-full transition-colors ${flag.enabled ? "bg-amber-500" : "bg-surface-light"}`}>
                  <span className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${flag.enabled ? "right-1" : "left-1"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Maintenance Mode */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Maintenance Mode</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-primary">Enable Maintenance Mode</p>
              <p className="text-xs text-text-muted">Show maintenance page to all users</p>
            </div>
            <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
              <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="animate-item opacity-0 flex justify-end">
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">Save Changes</Button>
      </div>
    </div>
  );
}
