"use client";

import { endpoints, endpointStatusColors, methodColors } from "@/lib/demo-data/api-developer-data";

export function EndpointsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0">
        <h3 className="text-sm font-semibold text-text-primary">API Endpoints</h3>
      </div>

      {/* Endpoints Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Endpoint</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Method</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Calls</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Avg Latency</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Error Rate</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                </tr>
              </thead>
              <tbody>
                {endpoints.map((endpoint) => (
                  <tr key={endpoint.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <code className="text-sm font-mono text-text-primary">{endpoint.path}</code>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${methodColors[endpoint.method as keyof typeof methodColors]}`}>
                        {endpoint.method}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-primary">{endpoint.calls.toLocaleString()}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">{endpoint.avgLatency}ms</td>
                    <td className="py-3 px-2">
                      <span className={`text-sm ${endpoint.errorRate > 1 ? "text-red-500" : "text-text-muted"}`}>
                        {endpoint.errorRate}%
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${endpointStatusColors[endpoint.status as keyof typeof endpointStatusColors]}`}>
                        {endpoint.status}
                      </span>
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
