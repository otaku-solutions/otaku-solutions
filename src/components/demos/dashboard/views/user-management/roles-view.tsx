"use client";

import { Shield, Users, Edit, Key } from "lucide-react";
import { roles } from "@/lib/demo-data/user-management-data";
import { Button } from "@/components/ui/button";

export function RolesView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text-primary">Role Management</h3>
        <Button size="sm" className="bg-amber-500 hover:bg-amber-600 text-white">
          Create Role
        </Button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {roles.map((role) => (
          <div
            key={role.id}
            className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border hover:border-amber-500/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-amber-500" />
              </div>
              <button className="p-1.5 rounded hover:bg-surface-light transition-colors">
                <Edit className="w-4 h-4 text-text-muted" />
              </button>
            </div>

            <h4 className="text-base font-semibold text-text-primary mb-1">{role.name}</h4>
            <p className="text-xs text-text-muted mb-4">{role.description}</p>

            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-text-muted">
                <Users className="w-3.5 h-3.5" />
                <span>{role.userCount} users</span>
              </div>
              <div className="flex items-center gap-1.5 text-text-muted">
                <Key className="w-3.5 h-3.5" />
                <span>{role.permissions.length} permissions</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
