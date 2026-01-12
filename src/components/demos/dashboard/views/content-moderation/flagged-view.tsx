"use client";

import { Eye, Trash2 } from "lucide-react";
import { flaggedContent, priorityColors, statusColors } from "@/lib/demo-data/content-moderation-data";

export function FlaggedView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Flagged Content</h3>
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Status</option>
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
          <option>Escalated</option>
        </select>
      </div>

      {/* Flagged Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Content</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Type</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Reason</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Priority</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Created</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {flaggedContent.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <p className="text-sm text-text-primary truncate max-w-[200px]">{item.content}</p>
                    </td>
                    <td className="py-3 px-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-surface-light text-text-muted">
                        {item.type}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{item.reason}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${priorityColors[item.priority as keyof typeof priorityColors]}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[item.status as keyof typeof statusColors]}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{item.createdAt}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <Eye className="w-4 h-4 text-text-muted" />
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
