"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Database, Users, Activity, ArrowRight } from "lucide-react";
import { AdminGuard } from "./components/admin-guard";

interface Stats {
  users: number;
  sessions: number;
  messages: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    // Could fetch actual stats from an API
    setStats({
      users: 0,
      sessions: 0,
      messages: 0,
    });
  }, []);

  return (
    <AdminGuard>
      {/* Stats Grid */}
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="bg-muted/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.users ?? "-"}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10">
              <Activity className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.sessions ?? "-"}</p>
              <p className="text-sm text-muted-foreground">Playground Sessions</p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-500/10">
              <Database className="h-6 w-6 text-green-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats?.messages ?? "-"}</p>
              <p className="text-sm text-muted-foreground">Total Messages</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-muted/50 min-h-[50vh] flex-1 rounded-xl p-6">
        <h2 className="mb-4 text-lg font-semibold">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/admin/studio"
            className="group flex items-center justify-between rounded-xl border bg-card p-4 transition-colors hover:bg-accent"
          >
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Database Studio</p>
                <p className="text-sm text-muted-foreground">
                  View and edit database records
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>

          <Link
            href="/admin/users"
            className="group flex items-center justify-between rounded-xl border bg-card p-4 transition-colors hover:bg-accent"
          >
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-primary" />
              <div>
                <p className="font-medium">Manage Users</p>
                <p className="text-sm text-muted-foreground">
                  View and manage user accounts
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
          </Link>
        </div>
      </div>
    </AdminGuard>
  );
}
