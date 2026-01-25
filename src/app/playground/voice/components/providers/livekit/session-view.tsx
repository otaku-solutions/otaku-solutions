"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SessionViewProps {
  children: ReactNode;
  className?: string;
}

/**
 * SessionView - Full-screen layout for LiveKit voice session
 *
 * Layout:
 * - Gradient fade at top
 * - Main content area (visualizer + video tile)
 * - Gradient fade at bottom with control bar
 */
export function SessionView({ children, className }: SessionViewProps) {
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-black",
        className
      )}
    >
      {/* Top gradient fade */}
      <div className="absolute inset-x-4 top-0 z-10 h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />

      {/* Main content area */}
      <div className="relative h-full w-full flex flex-col">
        {children}
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute inset-x-4 bottom-0 z-10 h-40 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
    </div>
  );
}

interface SessionHeaderProps {
  children?: ReactNode;
  className?: string;
}

/**
 * SessionHeader - Top section for branding/links
 */
export function SessionHeader({ children, className }: SessionHeaderProps) {
  return (
    <div
      className={cn(
        "absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 py-4",
        className
      )}
    >
      {children}
    </div>
  );
}

interface SessionContentProps {
  children: ReactNode;
  className?: string;
}

/**
 * SessionContent - Main content area for visualizer and tiles
 */
export function SessionContent({ children, className }: SessionContentProps) {
  return (
    <div
      className={cn(
        "flex-1 flex items-center justify-center px-4",
        className
      )}
    >
      {children}
    </div>
  );
}

interface SessionFooterProps {
  children: ReactNode;
  className?: string;
}

/**
 * SessionFooter - Bottom section for control bar
 */
export function SessionFooter({ children, className }: SessionFooterProps) {
  return (
    <div
      className={cn(
        "absolute inset-x-3 bottom-0 z-50 pb-6",
        "flex items-center justify-center",
        className
      )}
    >
      <div className="max-w-2xl w-full flex justify-center">
        {children}
      </div>
    </div>
  );
}
