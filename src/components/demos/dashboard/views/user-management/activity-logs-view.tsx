"use client";

import { Search, Filter, Download } from "lucide-react";
import { activityLogs } from "@/lib/demo-data/user-management-data";
import { Button } from "@/components/ui/button";

export function ActivityLogsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Filter Bar */}
      <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search logs..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      {/* Logs Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <h3 className="text-sm font-semibold text-text-primary mb-4">Activity Logs</h3>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">User</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Action</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Target</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Timestamp</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">IP Address</th>
                </tr>
              </thead>
              <tbody>
                {activityLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-sm font-medium text-text-primary">{log.userName}</span>
                    </td>
                    <td className="py-3 px-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-500/10 text-amber-500">
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{log.target}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{log.timestamp}</td>
                    <td className="py-3 px-2 text-sm text-text-muted font-mono">{log.ip}</td>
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
