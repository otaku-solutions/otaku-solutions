/**
 * Bento Card Component
 */

import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { BentoCardProps } from "../types";

export function BentoCard({
  option,
  onClick,
  size = "small",
  description,
}: BentoCardProps) {
  const Icon = option.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative text-left p-5 rounded-xl bg-card border border-border transition-all duration-200 hover:bg-muted hover:border-foreground/10",
        size === "large" && "p-6"
      )}
    >
      <div className="flex items-start gap-3">
        <div className="shrink-0 w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
          <Icon className="w-4 h-4 text-muted-foreground" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium text-foreground text-sm mb-1">
            {option.name}
          </h4>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {description || option.description}
          </p>
        </div>
      </div>

      {/* Minimal hover indicator */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <Play className="w-3.5 h-3.5 text-muted-foreground" />
      </div>
    </button>
  );
}
