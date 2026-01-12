"use client";

import {
  Loader,
  LoaderCentered,
  LoaderDots,
  LoaderInline,
  LoaderPulse,
} from "@/components/ai-elements/loader";
import { ShimmerLoading } from "@/components/ai-elements/shimmer";
import { cn } from "@/lib/utils";

export interface StreamingLoaderProps {
  /** Type of loader to display */
  variant?: "spinner" | "dots" | "pulse" | "shimmer";
  /** Optional loading text */
  text?: string;
  /** Size of the loader */
  size?: number;
  className?: string;
}

/**
 * Unified streaming loader component
 */
export function StreamingLoader({
  variant = "dots",
  text = "Loading...",
  size,
  className,
}: StreamingLoaderProps) {
  switch (variant) {
    case "spinner":
      return <Loader size={size} text={text} className={className} />;
    case "dots":
      return (
        <div className={cn("flex items-center gap-2 text-muted-foreground", className)}>
          <LoaderDots />
          {text && <span className="text-sm">{text}</span>}
        </div>
      );
    case "pulse":
      return (
        <div className={cn("flex items-center gap-2 text-muted-foreground", className)}>
          <LoaderPulse size={size} />
          {text && <span className="text-sm">{text}</span>}
        </div>
      );
    case "shimmer":
      return <ShimmerLoading text={text} className={className} />;
    default:
      return <LoaderDots className={className} />;
  }
}

/**
 * Inline loader for use within text or buttons
 */
export function InlineLoader({
  size = 14,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return <LoaderInline size={size} className={className} />;
}

/**
 * Centered loader for empty states or full-page loading
 */
export function CenteredLoader({
  text,
  size = 24,
  className,
}: {
  text?: string;
  size?: number;
  className?: string;
}) {
  return <LoaderCentered size={size} text={text} className={className} />;
}

/**
 * Message streaming indicator
 */
export function MessageStreamingIndicator({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 text-muted-foreground py-2", className)}>
      <LoaderDots />
      <span className="text-sm">Generating response...</span>
    </div>
  );
}

/**
 * Tool execution indicator
 */
export function ToolExecutionIndicator({
  toolName,
  className,
}: {
  toolName: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2 text-muted-foreground py-2", className)}>
      <Loader size={14} />
      <span className="text-sm">Running {formatToolName(toolName)}...</span>
    </div>
  );
}

/**
 * Skeleton loader for content placeholders
 */
export function ContentSkeleton({
  lines = 3,
  className,
}: {
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-4 rounded bg-muted animate-pulse",
            i === lines - 1 ? "w-2/3" : "w-full"
          )}
        />
      ))}
    </div>
  );
}

function formatToolName(name: string): string {
  return name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default StreamingLoader;
