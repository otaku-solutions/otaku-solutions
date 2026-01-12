"use client";

import { integrations, integrationStatusColors } from "@/lib/demo-data/system-settings-data";
import { Button } from "@/components/ui/button";

export function IntegrationsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">All Integrations</h3>
        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
          Add Integration
        </Button>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {integrations.map((integration) => (
          <div
            key={integration.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center text-2xl">
                {integration.icon}
              </div>
              <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${integrationStatusColors[integration.status as keyof typeof integrationStatusColors]}`}>
                {integration.status}
              </span>
            </div>

            <h4 className="text-base font-semibold text-text-primary mb-1">{integration.name}</h4>
            <p className="text-xs text-text-muted mb-3">{integration.description}</p>

            {integration.lastSync && (
              <p className="text-xs text-text-muted mb-3">Last sync: {integration.lastSync}</p>
            )}

            <div className="flex gap-2">
              {integration.status === "connected" ? (
                <>
                  <Button variant="outline" size="sm" className="flex-1">Configure</Button>
                  <Button variant="outline" size="sm" className="text-red-500 hover:text-red-600">Disconnect</Button>
                </>
              ) : (
                <Button size="sm" className="flex-1 bg-amber-500 hover:bg-amber-600 text-white">Connect</Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
