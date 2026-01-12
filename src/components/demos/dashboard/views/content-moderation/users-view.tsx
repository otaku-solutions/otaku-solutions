"use client";

import { CheckCircle, Clock, XCircle } from "lucide-react";
import { moderators } from "@/lib/demo-data/content-moderation-data";

export function ModerationUsersView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0">
        <h3 className="text-sm font-semibold text-text-primary">Moderation Team</h3>
      </div>

      {/* Moderators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {moderators.map((mod) => (
          <div
            key={mod.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-lg font-medium text-amber-500">
                {mod.avatar}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-text-primary">{mod.name}</h4>
                <p className="text-xs text-text-muted">Moderator</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center p-2 rounded-lg bg-surface-light">
                <p className="text-lg font-bold text-text-primary">{mod.reviewed}</p>
                <p className="text-xs text-text-muted">Reviewed</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-surface-light">
                <p className="text-lg font-bold text-green-500">{mod.approved}</p>
                <p className="text-xs text-text-muted">Approved</p>
              </div>
              <div className="text-center p-2 rounded-lg bg-surface-light">
                <p className="text-lg font-bold text-red-500">{mod.rejected}</p>
                <p className="text-xs text-text-muted">Rejected</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-text-muted">
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Avg: {mod.avgResponseTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span>Online</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
