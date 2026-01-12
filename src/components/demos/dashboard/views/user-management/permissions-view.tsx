"use client";

import { Check, X } from "lucide-react";
import { roles } from "@/lib/demo-data/user-management-data";

const permissionGroups = [
  {
    name: "User Management",
    permissions: ["users.view", "users.create", "users.edit", "users.delete"],
  },
  {
    name: "Content",
    permissions: ["content.view", "content.create", "content.edit", "content.delete"],
  },
  {
    name: "System",
    permissions: ["system.settings", "system.logs", "system.backup"],
  },
  {
    name: "API",
    permissions: ["api.keys", "api.webhooks", "api.logs"],
  },
];

export function PermissionsView() {
  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0">
        <h3 className="text-sm font-semibold text-text-primary mb-3">Permission Matrix</h3>

        <div className="rounded-xl bg-surface border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-surface-light">
                  <th className="text-left py-3 px-4 text-xs font-medium text-text-muted min-w-[200px]">Permission</th>
                  {roles.map((role) => (
                    <th key={role.id} className="text-center py-3 px-3 text-xs font-medium text-text-muted min-w-[80px]">
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {permissionGroups.map((group) => (
                  <>
                    <tr key={group.name} className="bg-surface-light/50">
                      <td colSpan={roles.length + 1} className="py-2 px-4 text-xs font-semibold text-amber-500">
                        {group.name}
                      </td>
                    </tr>
                    {group.permissions.map((permission) => (
                      <tr key={permission} className="border-b border-border/50 hover:bg-surface-light/30 transition-colors">
                        <td className="py-2.5 px-4 text-sm text-text-primary">{permission}</td>
                        {roles.map((role) => {
                          const hasPermission = role.permissions.includes(permission);
                          return (
                            <td key={role.id} className="text-center py-2.5 px-3">
                              {hasPermission ? (
                                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-500/10">
                                  <Check className="w-3.5 h-3.5 text-green-500" />
                                </div>
                              ) : (
                                <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-500/10">
                                  <X className="w-3.5 h-3.5 text-red-500" />
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
