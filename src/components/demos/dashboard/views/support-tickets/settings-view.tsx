"use client";

import { Bell, Clock, Mail, MessageSquare, Shield, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SupportSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Auto-Assignment */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Auto-Assignment</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Round Robin Assignment</p>
                <p className="text-xs text-text-muted">Distribute tickets evenly among online agents</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Skill-Based Routing</p>
                <p className="text-xs text-text-muted">Route tickets based on agent expertise</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-text-primary">Workload Balancing</p>
                <p className="text-xs text-text-muted">Consider current ticket load when assigning</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-sm font-medium text-text-primary">Email Notifications</p>
                  <p className="text-xs text-text-muted">Send email for new tickets and updates</p>
                </div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-sm font-medium text-text-primary">Slack Integration</p>
                  <p className="text-xs text-text-muted">Post notifications to Slack channels</p>
                </div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-text-muted" />
                <div>
                  <p className="text-sm font-medium text-text-primary">SLA Breach Alerts</p>
                  <p className="text-xs text-text-muted">Alert when tickets approach SLA deadline</p>
                </div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Working Hours */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Working Hours</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Start Time</label>
              <input
                type="time"
                defaultValue="09:00"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">End Time</label>
              <input
                type="time"
                defaultValue="18:00"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="text-sm font-medium text-text-primary">Timezone</label>
            <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
              <option>America/New_York (EST)</option>
              <option>America/Los_Angeles (PST)</option>
              <option>Europe/London (GMT)</option>
              <option>Asia/Tokyo (JST)</option>
            </select>
          </div>

          <p className="mt-3 text-xs text-text-muted">
            SLA timers pause outside of working hours for Standard tier tickets.
          </p>
        </div>
      </div>

      <div className="animate-item opacity-0 flex justify-end">
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">Save Settings</Button>
      </div>
    </div>
  );
}
