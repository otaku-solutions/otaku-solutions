"use client";

import { useEffect, useRef, useState } from "react";

export interface ConvexDashboardProps {
  /** The deployment cloud URL */
  deploymentUrl: string;
  /** The readable identifier for the deployment */
  deploymentName: string;
  /** A deploy key scoped to the deployment */
  deployKey: string;
  /** Pages to show in the sidebar. If empty array, sidebar is hidden. */
  visiblePages?: (
    | "health"
    | "data"
    | "functions"
    | "files"
    | "schedules"
    | "logs"
    | "history"
    | "settings"
  )[];
  /** Initial page to show (default: "data") */
  initialPage?: string;
  /** Additional className for the container */
  className?: string;
}

/**
 * Embedded Convex Dashboard Component
 *
 * Embeds the Convex dashboard via iframe with credential authentication.
 * Uses postMessage to send credentials after the iframe requests them.
 *
 * @see https://docs.convex.dev/dashboard/embedding
 */
export function ConvexDashboard({
  deploymentUrl,
  deploymentName,
  deployKey,
  visiblePages,
  initialPage = "data",
  className = "",
}: ConvexDashboardProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Wait for the iframe to send a dashboard-credentials-request message
      // This ensures credentials are only sent when the iframe is ready
      if (event.data?.type !== "dashboard-credentials-request") {
        return;
      }

      iframeRef.current?.contentWindow?.postMessage(
        {
          type: "dashboard-credentials",
          adminKey: deployKey,
          deploymentUrl,
          deploymentName,
          visiblePages,
        },
        "*"
      );

      // Show the iframe after a small delay to avoid login screen flash
      setTimeout(() => setIsReady(true), 100);
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [deploymentUrl, deployKey, deploymentName, visiblePages]);

  return (
    <div className={`relative w-full h-full overflow-hidden rounded-xl ${className}`}>
      {/* Loading state while waiting for credentials handshake */}
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center bg-background rounded-xl">
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <span className="text-sm text-muted-foreground">
              Loading Convex Dashboard...
            </span>
          </div>
        </div>
      )}

      <iframe
        ref={iframeRef}
        src={`https://dashboard-embedded.convex.dev/${initialPage}`}
        allow="clipboard-write"
        className={`w-full h-full border-0 rounded-xl transition-opacity duration-200 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
        title="Convex Dashboard"
      />
    </div>
  );
}

/**
 * Hook to get Convex dashboard credentials from environment variables
 * For use in server components or API routes
 */
export function useConvexDashboardCredentials() {
  return {
    deploymentUrl: process.env.NEXT_PUBLIC_CONVEX_URL || "",
    deploymentName: process.env.CONVEX_DEPLOYMENT || "",
    deployKey: process.env.CONVEX_DEPLOY_KEY || "",
  };
}
