"use client";

import { Search, Filter, Download } from "lucide-react";
import { requestLogs, httpStatusColors, methodColors } from "@/lib/demo-data/api-developer-data";
import { Button } from "@/components/ui/button";

export function LogsView() {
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
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Status</option>
          <option>2xx Success</option>
          <option>4xx Client Error</option>
          <option>5xx Server Error</option>
        </select>
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="w-4 h-4" />
          Export
        </Button>
      </div>

      {/* Logs Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Timestamp</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Endpoint</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Method</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Duration</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">IP</th>
                </tr>
              </thead>
              <tbody>
                {requestLogs.map((log) => (
                  <tr key={log.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2 text-sm text-text-muted font-mono">{log.timestamp}</td>
                    <td className="py-3 px-2">
                      <code className="text-sm font-mono text-text-primary">{log.endpoint}</code>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${methodColors[log.method as keyof typeof methodColors]}`}>
                        {log.method}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${httpStatusColors[log.status as keyof typeof httpStatusColors]}`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{log.duration}ms</td>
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
