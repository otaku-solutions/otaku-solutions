"use client";

import { Clock, CheckCircle, AlertTriangle, Shield } from "lucide-react";
import { slaTiers } from "@/lib/demo-data/support-tickets-data";

const tierColors = {
  Standard: { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/20" },
  Priority: { bg: "bg-amber-500/10", text: "text-amber-500", border: "border-amber-500/20" },
  Enterprise: { bg: "bg-purple-500/10", text: "text-purple-500", border: "border-purple-500/20" },
};

export function SlaView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">SLA Tiers</h3>
          <p className="text-xs text-text-muted">Service level agreement configurations</p>
        </div>
      </div>

      {/* SLA Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {slaTiers.map((tier) => {
          const colors = tierColors[tier.name as keyof typeof tierColors];
          return (
            <div
              key={tier.id}
              className={`animate-item opacity-0 p-4 rounded-xl bg-surface border ${colors.border}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                  <Shield className={`w-5 h-5 ${colors.text}`} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-text-primary">{tier.name}</h4>
                  <p className="text-xs text-text-muted">SLA Tier</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">Response Time</span>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{tier.responseTime}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-text-muted" />
                    <span className="text-sm text-text-secondary">Resolution Time</span>
                  </div>
                  <span className="text-sm font-medium text-text-primary">{tier.resolutionTime}</span>
                </div>
              </div>

              {/* Compliance Meter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-text-muted">Compliance</span>
                  <span className={`text-sm font-semibold ${tier.compliance >= 95 ? "text-green-500" : tier.compliance >= 90 ? "text-amber-500" : "text-red-500"}`}>
                    {tier.compliance}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${tier.compliance >= 95 ? "bg-green-500" : tier.compliance >= 90 ? "bg-amber-500" : "bg-red-500"}`}
                    style={{ width: `${tier.compliance}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SLA Performance Summary */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <h3 className="text-sm font-semibold text-text-primary mb-4">Overall SLA Performance</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-green-500">On Track</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">847</p>
            <p className="text-xs text-text-muted">tickets this month</p>
          </div>
          <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-medium text-amber-500">At Risk</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">23</p>
            <p className="text-xs text-text-muted">tickets approaching deadline</p>
          </div>
          <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-red-500">Breached</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">12</p>
            <p className="text-xs text-text-muted">tickets past SLA</p>
          </div>
        </div>
      </div>

      {/* SLA Info */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <h4 className="text-sm font-semibold text-amber-500 mb-2">SLA Escalation Policy</h4>
        <p className="text-sm text-text-secondary">
          Tickets approaching SLA breach are automatically escalated to senior agents.
          Critical breaches trigger notifications to team leads and are prioritized in the queue.
        </p>
      </div>
    </div>
  );
}
