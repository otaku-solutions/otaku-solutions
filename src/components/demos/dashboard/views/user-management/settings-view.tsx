"use client";

import { Shield, Clock, Key, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UserManagementSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Security Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Security Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Two-Factor Authentication</p>
                <p className="text-xs text-text-muted">Require 2FA for all users</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Password Expiry</p>
                <p className="text-xs text-text-muted">Force password change every 90 days</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-text-primary">Login Attempt Limit</p>
                <p className="text-xs text-text-muted">Lock account after 5 failed attempts</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Session Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Session Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Session Timeout</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>4 hours</option>
                <option>8 hours</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-text-primary">Single Session</p>
                <p className="text-xs text-text-muted">Allow only one active session per user</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="animate-item opacity-0 flex justify-end">
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
