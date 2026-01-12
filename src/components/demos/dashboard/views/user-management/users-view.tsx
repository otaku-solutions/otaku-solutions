"use client";

import { MoreHorizontal, Edit, UserX } from "lucide-react";
import { users, statusColors, roleColors } from "@/lib/demo-data/user-management-data";
import { Button } from "@/components/ui/button";

export function UsersView() {
  return (
    <div className="p-3 space-y-3">
      {/* Users Table */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-primary">All Users</h3>
            <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
              Add User
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">User</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Email</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Role</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Status</th>
                  <th className="text-left py-3 px-2 text-xs font-medium text-text-muted">Last Login</th>
                  <th className="text-right py-3 px-2 text-xs font-medium text-text-muted">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b border-border/50 hover:bg-surface-light/50 transition-colors">
                    <td className="py-3 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-medium text-amber-500">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <span className="text-sm font-medium text-text-primary">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{user.email}</td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${roleColors[user.role as keyof typeof roleColors] || "bg-gray-500/10 text-gray-500"}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="py-3 px-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[user.status as keyof typeof statusColors]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="py-3 px-2 text-sm text-text-muted">{user.lastLogin}</td>
                    <td className="py-3 px-2">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <Edit className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <UserX className="w-4 h-4 text-text-muted" />
                        </button>
                        <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                          <MoreHorizontal className="w-4 h-4 text-text-muted" />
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
