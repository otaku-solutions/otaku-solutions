"use client";

import { ConvexDashboard } from "@/components/convex-dashboard";
import { AdminGuard } from "../components/admin-guard";

/**
 * Admin Convex Dashboard page
 * Provides a database management interface for admin users
 * Embeds the Convex Dashboard via iframe
 */
export default function AdminStudioPage() {
  // Get credentials from environment variables
  const deploymentUrl = process.env.NEXT_PUBLIC_CONVEX_URL || "";
  const deploymentName = process.env.NEXT_PUBLIC_CONVEX_DEPLOYMENT || "";
  const deployKey = process.env.NEXT_PUBLIC_CONVEX_DEPLOY_KEY || "";

  // If credentials are missing, show setup instructions
  if (!deploymentUrl || !deploymentName || !deployKey) {
    return (
      <AdminGuard>
        <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl overflow-hidden md:min-h-min p-8">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Convex Dashboard Setup Required</h1>
            <p className="text-muted-foreground mb-6">
              To embed the Convex Dashboard, you need to configure the following environment variables:
            </p>
            <div className="bg-card rounded-lg p-4 font-mono text-sm space-y-2">
              <div>
                <span className="text-muted-foreground"># Already set:</span>
                <br />
                <span className="text-green-500">NEXT_PUBLIC_CONVEX_URL</span>={deploymentUrl || "(not set)"}
              </div>
              <div>
                <span className="text-muted-foreground"># Required for embedded dashboard:</span>
                <br />
                <span className={deploymentName ? "text-green-500" : "text-yellow-500"}>
                  NEXT_PUBLIC_CONVEX_DEPLOYMENT
                </span>={deploymentName || "(not set)"}
                <br />
                <span className={deployKey ? "text-green-500" : "text-yellow-500"}>
                  NEXT_PUBLIC_CONVEX_DEPLOY_KEY
                </span>={deployKey ? "***" : "(not set)"}
              </div>
            </div>
            <p className="text-muted-foreground mt-6 text-sm">
              You can get these values from the Convex CLI or dashboard.
              See the{" "}
              <a
                href="https://docs.convex.dev/dashboard/embedding"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                Convex embedding documentation
              </a>{" "}
              for more details.
            </p>
          </div>
        </div>
      </AdminGuard>
    );
  }

  return (
    <AdminGuard>
      <div className="bg-muted/50 h-[calc(100vh-6rem)] rounded-xl overflow-hidden border border-border">
        <ConvexDashboard
          deploymentUrl={deploymentUrl}
          deploymentName={deploymentName}
          deployKey={deployKey}
          initialPage="data"
          visiblePages={["health", "data", "functions", "files", "schedules", "logs", "history", "settings"]}
          className="h-full"
        />
      </div>
    </AdminGuard>
  );
}
