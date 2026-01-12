"use client";

import { Shield, Globe, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ApiSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Rate Limiting */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Rate Limiting</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Requests per minute</label>
              <input
                type="number"
                defaultValue={1000}
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">Burst limit</label>
              <input
                type="number"
                defaultValue={2000}
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* API Versioning */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">API Versioning</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Current Version</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>v2 (Latest)</option>
                <option>v1 (Deprecated)</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Require Version Header</p>
                <p className="text-xs text-text-muted">Require API-Version header in requests</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CORS Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">CORS Settings</h3>
          </div>

          <div>
            <label className="text-sm font-medium text-text-primary">Allowed Origins</label>
            <textarea
              defaultValue="https://example.com\nhttps://app.example.com\nhttp://localhost:3000"
              rows={4}
              className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary font-mono"
            />
            <p className="mt-1 text-xs text-text-muted">One origin per line. Use * for all origins (not recommended for production).</p>
          </div>
        </div>
      </div>

      {/* Deprecation */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Deprecation Schedule</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Send Deprecation Warnings</p>
                <p className="text-xs text-text-muted">Add Deprecation header to deprecated endpoints</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">v1 Sunset Date</label>
              <input
                type="date"
                defaultValue="2025-06-01"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="animate-item opacity-0 flex justify-end">
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">Save Settings</Button>
      </div>
    </div>
  );
}
