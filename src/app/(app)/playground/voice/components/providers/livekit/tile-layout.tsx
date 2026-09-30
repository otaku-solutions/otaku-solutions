"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LocalVideoTile } from "./local-video-tile";

interface TileLayoutProps {
  children: ReactNode;
  chatOpen?: boolean;
  className?: string;
}

/**
 * TileLayout - Grid layout for visualizer and local video tile
 *
 * Layout structure:
 * - When chat is closed: Visualizer centered, video tile in bottom-right
 * - When chat is open: Visualizer and video tile in top row
 */
export function TileLayout({
  children,
  chatOpen = false,
  className,
}: TileLayoutProps) {
  return (
    <div
      className={cn(
        "relative w-full max-w-2xl mx-auto pointer-events-none",
        chatOpen
          ? "grid grid-cols-[1fr_1fr] grid-rows-[90px_1fr_90px] gap-4"
          : "grid grid-cols-[1fr_1fr] grid-rows-[90px_1fr_90px]",
        className
      )}
    >
      {/* Visualizer - Center of grid when chat closed, scales down when open */}
      <div
        className={cn(
          "flex items-center justify-center transition-all duration-300",
          chatOpen
            ? "col-span-1 row-start-1 justify-end"
            : "col-span-2 row-span-3 scale-100"
        )}
      >
        {children}
      </div>

      {/* Local video tile - Bottom right when chat closed, top right when open */}
      <div
        className={cn(
          "pointer-events-auto transition-all duration-300",
          chatOpen
            ? "col-start-2 row-start-1 flex items-start justify-start"
            : "absolute bottom-0 right-0"
        )}
      >
        <LocalVideoTile size={90} />
      </div>
    </div>
  );
}
