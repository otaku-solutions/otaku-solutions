"use client";

import { CreditCard, FileText, Bell, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BillingSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Payment Gateway */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <CreditCard className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Payment Gateway</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Provider</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>Stripe</option>
                <option>PayPal</option>
                <option>Square</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Test Mode</p>
                <p className="text-xs text-text-muted">Use test API keys for development</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-surface-light transition-colors">
                <span className="absolute left-1 top-1 w-4 h-4 rounded-full bg-text-muted transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Tax Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Tax Settings</h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Automatic Tax Calculation</p>
                <p className="text-xs text-text-muted">Calculate taxes based on customer location</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">Default Tax Rate</label>
              <input
                type="text"
                defaultValue="0%"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Invoice Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Invoice Settings</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary">Invoice Prefix</label>
              <input
                type="text"
                defaultValue="INV-"
                className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">Payment Terms</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>Due on receipt</option>
                <option>Net 15</option>
                <option>Net 30</option>
                <option>Net 60</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Dunning Settings */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Dunning Settings</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Payment Reminder</p>
                <p className="text-xs text-text-muted">Send reminder 3 days before due date</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Overdue Notice</p>
                <p className="text-xs text-text-muted">Send notice when payment is overdue</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-text-primary">Failed Payment Retry</p>
                <p className="text-xs text-text-muted">Retry failed payments automatically</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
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
