"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./demo-badge";
import { DemoControls } from "./demo-controls";

interface DemoWrapperProps {
  title: string;
  description?: string;
  badge?: "live" | "mock" | "hybrid";
  onReset?: () => void;
  onPlayPause?: () => void;
  isPlaying?: boolean;
  showPlayPause?: boolean;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function DemoWrapper({
  title,
  description,
  badge = "mock",
  onReset,
  onPlayPause,
  isPlaying,
  showPlayPause,
  children,
  className,
  contentClassName,
}: DemoWrapperProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl bg-surface border border-border overflow-hidden",
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface-light border-b border-border">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>

          <div className="h-4 w-px bg-border" />

          <div className="flex items-center gap-2">
            <h3 className="text-sm font-medium text-text-primary">{title}</h3>
            <DemoBadge variant={badge} />
          </div>
        </div>

        <DemoControls
          onReset={onReset}
          onPlayPause={onPlayPause}
          isPlaying={isPlaying}
          showPlayPause={showPlayPause}
        />
      </div>

      {/* Description */}
      {description && (
        <div className="px-4 py-2 bg-surface border-b border-border">
          <p className="text-xs text-text-muted">{description}</p>
        </div>
      )}

      {/* Content */}
      <div className={cn("flex-1 min-h-0", contentClassName)}>{children}</div>
    </div>
  );
}
