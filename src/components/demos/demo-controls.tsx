"use client";

import { RotateCcw, Play, Pause, Maximize2, Minimize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DemoControlsProps {
  onReset?: () => void;
  onPlayPause?: () => void;
  onFullscreen?: () => void;
  isPlaying?: boolean;
  isFullscreen?: boolean;
  showPlayPause?: boolean;
  showFullscreen?: boolean;
  className?: string;
}

export function DemoControls({
  onReset,
  onPlayPause,
  onFullscreen,
  isPlaying = true,
  isFullscreen = false,
  showPlayPause = false,
  showFullscreen = false,
  className,
}: DemoControlsProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {showPlayPause && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onPlayPause}
          className="h-8 w-8 p-0 hover:bg-surface-light"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-text-muted" />
          ) : (
            <Play className="w-4 h-4 text-text-muted" />
          )}
        </Button>
      )}

      <Button
        variant="ghost"
        size="sm"
        onClick={onReset}
        className="h-8 w-8 p-0 hover:bg-surface-light"
      >
        <RotateCcw className="w-4 h-4 text-text-muted" />
      </Button>

      {showFullscreen && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onFullscreen}
          className="h-8 w-8 p-0 hover:bg-surface-light"
        >
          {isFullscreen ? (
            <Minimize2 className="w-4 h-4 text-text-muted" />
          ) : (
            <Maximize2 className="w-4 h-4 text-text-muted" />
          )}
        </Button>
      )}
    </div>
  );
}
