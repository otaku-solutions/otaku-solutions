"use client";

import { Key, Copy, Trash2, Eye, EyeOff } from "lucide-react";
import { apiKeys, apiKeyStatusColors } from "@/lib/demo-data/system-settings-data";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function ApiKeysView() {
  const [showKey, setShowKey] = useState<string | null>(null);

  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">API Keys</h3>
        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
          <Key className="w-4 h-4" />
          Generate New Key
        </Button>
      </div>

      {/* API Keys Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Name</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Key</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Created</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Last Used</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {apiKeys.map((key) => (
                  <tr key={key.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-sm font-medium text-text-primary">{key.name}</span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono text-text-muted">
                          {showKey === key.id ? key.key.replace(/•/g, "x") : key.key}
                        </code>
                        <button
                          onClick={() => setShowKey(showKey === key.id ? null : key.id)}
                          className="p-1 rounded hover:bg-surface-light transition-colors"
                        >
                          {showKey === key.id ? (
                            <EyeOff className="w-3.5 h-3.5 text-text-muted" />
                          ) : (
                            <Eye className="w-3.5 h-3.5 text-text-muted" />
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{key.createdAt}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{key.lastUsed}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${apiKeyStatusColors[key.status as keyof typeof apiKeyStatusColors]}`}>
                        {key.status}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <Copy className="w-4 h-4 text-text-muted" />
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

      {/* Info Box */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <p className="text-sm text-amber-500">
          <strong>Security Note:</strong> API keys provide full access to your account. Keep them secure and never share them publicly.
        </p>
      </div>
    </div>
  );
}
