"use client";

import { cn } from "@/lib/utils";

interface DemoBadgeProps {
  variant: "live" | "mock" | "hybrid";
  className?: string;
}

export function DemoBadge({ variant, className }: DemoBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider",
        variant === "live" && "bg-success/10 text-success border border-success/20",
        variant === "mock" && "bg-primary/10 text-primary border border-primary/20",
        variant === "hybrid" && "bg-accent/10 text-accent border border-accent/20",
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full animate-pulse",
          variant === "live" && "bg-success",
          variant === "mock" && "bg-primary",
          variant === "hybrid" && "bg-accent"
        )}
      />
      {variant === "live" && "Live Data"}
      {variant === "mock" && "Demo Mode"}
      {variant === "hybrid" && "Hybrid"}
    </div>
  );
}
