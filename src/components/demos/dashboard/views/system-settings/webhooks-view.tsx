"use client";

import { Webhook, Plus, Edit, Trash2 } from "lucide-react";
import { webhooks, webhookStatusColors } from "@/lib/demo-data/system-settings-data";
import { Button } from "@/components/ui/button";

export function WebhooksView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Webhooks</h3>
        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
          <Plus className="w-4 h-4" />
          Add Webhook
        </Button>
      </div>

      {/* Webhooks Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">URL</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Events</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Last Triggered</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Success Rate</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {webhooks.map((webhook) => (
                  <tr key={webhook.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <code className="text-sm font-mono text-text-primary">{webhook.url}</code>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex flex-wrap gap-1">
                        {webhook.events.slice(0, 2).map((event) => (
                          <span
                            key={event}
                            className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-surface-light text-text-muted"
                          >
                            {event}
                          </span>
                        ))}
                        {webhook.events.length > 2 && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs bg-surface-light text-text-muted">
                            +{webhook.events.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${webhookStatusColors[webhook.status as keyof typeof webhookStatusColors]}`}>
                        {webhook.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{webhook.lastTriggered}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-surface-light overflow-hidden">
                          <div
                            className="h-full rounded-full bg-green-500"
                            style={{ width: `${webhook.successRate}%` }}
                          />
                        </div>
                        <span className="text-xs text-text-muted">{webhook.successRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <Edit className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors text-red-500">
                          <Trash2 className="w-4 h-4" />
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
