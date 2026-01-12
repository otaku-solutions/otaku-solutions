"use client";

import { Star, MessageSquare, Clock, Ticket } from "lucide-react";
import { agents, agentStatusColors } from "@/lib/demo-data/support-tickets-data";

const statusLabels = {
  online: "Online",
  away: "Away",
  offline: "Offline",
};

export function AgentsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Support Agents</h3>
        <span className="text-sm text-text-muted">{agents.length} total agents</span>
      </div>

      {/* Agents Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors"
          >
            {/* Agent Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-500 font-semibold">
                  {agent.avatar}
                </div>
                <div
                  className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-surface ${agentStatusColors[agent.status]}`}
                />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">{agent.name}</p>
                <p className="text-xs text-text-muted">{statusLabels[agent.status]}</p>
              </div>
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-sm font-medium">{agent.avgRating}</span>
              </div>
            </div>

            {/* Agent Stats */}
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded-lg bg-surface-light text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Ticket className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <p className="text-lg font-semibold text-text-primary">{agent.openTickets}</p>
                <p className="text-xs text-text-muted">Open</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-light text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <MessageSquare className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <p className="text-lg font-semibold text-text-primary">{agent.resolvedToday}</p>
                <p className="text-xs text-text-muted">Today</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-light text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock className="w-3.5 h-3.5 text-text-muted" />
                </div>
                <p className="text-lg font-semibold text-text-primary">{agent.avgResponseTime}</p>
                <p className="text-xs text-text-muted">Avg Resp</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="animate-item opacity-0 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <p className="text-xs text-text-muted mb-1">Online Agents</p>
          <p className="text-2xl font-bold text-text-primary">
            {agents.filter((a) => a.status === "online").length}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border">
          <p className="text-xs text-text-muted mb-1">Total Open Tickets</p>
          <p className="text-2xl font-bold text-text-primary">
            {agents.reduce((sum, a) => sum + a.openTickets, 0)}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border">
          <p className="text-xs text-text-muted mb-1">Resolved Today</p>
          <p className="text-2xl font-bold text-text-primary">
            {agents.reduce((sum, a) => sum + a.resolvedToday, 0)}
          </p>
        </div>
        <div className="p-4 rounded-xl bg-surface border border-border">
          <p className="text-xs text-text-muted mb-1">Team Avg Rating</p>
          <p className="text-2xl font-bold text-amber-500">
            {(agents.reduce((sum, a) => sum + a.avgRating, 0) / agents.length).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  );
}
