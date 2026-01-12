"use client";

import { Shield, Globe, Database, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SystemSettingsSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Rate Limiting */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Rate Limiting</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Requests per minute</label>
              <input
                type="number"
                defaultValue={100}
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">Burst limit</label>
              <input
                type="number"
                defaultValue={200}
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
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
              defaultValue="https://example.com\nhttps://app.example.com"
              rows={3}
              className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary font-mono"
            />
            <p className="mt-1 text-xs text-text-muted">One origin per line. Use * for all origins.</p>
          </div>
        </div>
      </div>

      {/* Backup Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Backup Schedule</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Backup Frequency</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>Every 6 hours</option>
                <option>Every 12 hours</option>
                <option>Daily</option>
                <option>Weekly</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">Retention Period</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>7 days</option>
                <option>14 days</option>
                <option>30 days</option>
                <option>90 days</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Email Configuration */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Mail className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Email Configuration</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-text-primary">SMTP Host</label>
              <input
                type="text"
                defaultValue="smtp.sendgrid.net"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">SMTP Port</label>
              <input
                type="number"
                defaultValue={587}
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">From Address</label>
              <input
                type="email"
                defaultValue="noreply@example.com"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary">From Name</label>
              <input
                type="text"
                defaultValue="Acme Corporation"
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
