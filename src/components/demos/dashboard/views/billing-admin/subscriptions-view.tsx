"use client";

import { MoreHorizontal, ArrowUp, Pause, XCircle } from "lucide-react";
import { subscriptions, subscriptionStatusColors, planColors } from "@/lib/demo-data/billing-admin-data";
import { Button } from "@/components/ui/button";

export function SubscriptionsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">All Subscriptions</h3>
        <div className="flex gap-2">
          <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
            <option>All Status</option>
            <option>Active</option>
            <option>Trial</option>
            <option>Paused</option>
            <option>Canceled</option>
          </select>
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Customer</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Plan</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Amount</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Start Date</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Next Billing</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{sub.customer}</p>
                        <p className="text-xs text-text-muted">{sub.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${planColors[sub.plan as keyof typeof planColors] || "bg-gray-500/10 text-gray-500"}`}>
                        {sub.plan}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${subscriptionStatusColors[sub.status as keyof typeof subscriptionStatusColors]}`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm font-medium text-text-primary">${sub.amount}/mo</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{sub.startDate}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{sub.nextBilling || "—"}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors" title="Upgrade">
                          <ArrowUp className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors" title="Pause">
                          <Pause className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors text-red-500" title="Cancel">
                          <XCircle className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-text-muted" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
