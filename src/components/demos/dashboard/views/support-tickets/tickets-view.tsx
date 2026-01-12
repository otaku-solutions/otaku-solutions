"use client";

import { Search, Filter, MoreVertical } from "lucide-react";
import { tickets, statusColors, priorityColors } from "@/lib/demo-data/support-tickets-data";
import { Button } from "@/components/ui/button";

export function TicketsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Filter Bar */}
      <div className="animate-item opacity-0 flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search tickets..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-amber-500/50"
          />
        </div>
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Pending</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>
        <select className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-text-primary">
          <option>All Priority</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="w-4 h-4" />
          More Filters
        </Button>
      </div>

      {/* Tickets Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Ticket</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Subject</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Customer</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Priority</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Assigned</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Updated</th>
                  <th className="py-3 px-2"></th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <span className="text-sm font-mono text-amber-500">{ticket.ticketNumber}</span>
                    </td>
                    <td className="py-3 px-2">
                      <p className="text-sm text-text-primary truncate max-w-[200px]">{ticket.subject}</p>
                    </td>
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm text-text-primary">{ticket.customer}</p>
                        <p className="text-xs text-text-muted">{ticket.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${priorityColors[ticket.priority]}`}>
                        {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${statusColors[ticket.status]}`}>
                        {ticket.status.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-secondary">{ticket.assignedTo}</td>
                    <td className="py-3 px-2 text-sm text-text-muted">
                      {new Date(ticket.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-2">
                      <button className="p-1 hover:bg-surface-light rounded transition-colors">
                        <MoreVertical className="w-4 h-4 text-text-muted" />
                      </button>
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
