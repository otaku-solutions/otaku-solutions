"use client";

import { Eye, XCircle, CheckCircle } from "lucide-react";
import { reports, reportStatusColors } from "@/lib/demo-data/content-moderation-data";

export function ReportsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">User Reports</h3>
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Status</option>
          <option>Open</option>
          <option>Resolved</option>
          <option>Dismissed</option>
        </select>
      </div>

      {/* Reports Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Reporter</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Content ID</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Reason</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Created</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-sm font-medium text-text-primary">{report.reporterName}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className="text-sm font-mono text-amber-500">{report.contentId}</span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{report.reason}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${reportStatusColors[report.status as keyof typeof reportStatusColors]}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{report.createdAt}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors" title="Review">
                          <Eye className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors text-green-500" title="Resolve">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors text-red-500" title="Dismiss">
                          <XCircle className="w-4 h-4" />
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
