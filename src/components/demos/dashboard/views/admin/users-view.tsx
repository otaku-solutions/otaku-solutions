"use client";

import { Search, UserPlus, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "Admin", status: "active", avatar: "JD" },
  { id: 2, name: "Sarah Smith", email: "sarah@company.com", role: "User", status: "active", avatar: "SS" },
  { id: 3, name: "Mike Johnson", email: "mike@startup.io", role: "User", status: "pending", avatar: "MJ" },
  { id: 4, name: "Emily Brown", email: "emily@org.com", role: "Moderator", status: "active", avatar: "EB" },
  { id: 5, name: "Alex Wilson", email: "alex@tech.co", role: "User", status: "inactive", avatar: "AW" },
  { id: 6, name: "Chris Lee", email: "chris@agency.io", role: "User", status: "active", avatar: "CL" },
];

export function AdminUsersView() {
  return (
    <div className="p-3 space-y-3">
      {/* Header */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search users..."
              className="pl-9 pr-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
        <Button size="sm" className="gap-2 bg-amber-500 hover:bg-amber-600">
          <UserPlus className="w-4 h-4" />
          Add User
        </Button>
      </div>

      {/* Users Table */}
      <div className="animate-item opacity-0 rounded-xl bg-surface border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-surface-light border-b border-border">
            <tr>
              <th className="text-left text-xs font-medium text-text-muted px-4 py-3">User</th>
              <th className="text-left text-xs font-medium text-text-muted px-4 py-3">Role</th>
              <th className="text-left text-xs font-medium text-text-muted px-4 py-3">Status</th>
              <th className="text-right text-xs font-medium text-text-muted px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-border last:border-0 hover:bg-surface-light transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <span className="text-xs text-amber-500 font-medium">{user.avatar}</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{user.name}</p>
                      <p className="text-xs text-text-muted">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm text-text-secondary">{user.role}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${
                    user.status === "active" ? "bg-success/10 text-success border-success/20" :
                    user.status === "pending" ? "bg-warning/10 text-warning border-warning/20" :
                    "bg-surface-light text-text-muted border-border"
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="p-1.5 rounded-lg hover:bg-surface-light transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-text-muted" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="animate-item opacity-0 flex items-center justify-between">
        <span className="text-xs text-text-muted">Showing 6 of 12,847 users</span>
        <div className="flex items-center gap-1">
          <button className="px-3 py-1.5 text-xs rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary">
            Previous
          </button>
          <button className="px-3 py-1.5 text-xs rounded-lg bg-amber-500 text-white">1</button>
          <button className="px-3 py-1.5 text-xs rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary">
            2
          </button>
          <button className="px-3 py-1.5 text-xs rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary">
            3
          </button>
          <button className="px-3 py-1.5 text-xs rounded-lg bg-surface border border-border text-text-muted hover:text-text-primary">
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
