"use client";

import {
  Search,
  PenTool,
  Code,
  Workflow,
  Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Agent } from "@/lib/demo-data/agents";

// Icon mapping
const iconMap = {
  Search,
  PenTool,
  Code,
  Workflow,
  Bot,
};

interface AgentAvatarProps {
  agent: Agent;
  size?: "xs" | "sm" | "md" | "lg";
  showStatus?: boolean;
  className?: string;
}

const sizeClasses = {
  xs: "w-5 h-5",
  sm: "w-8 h-8",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

const iconSizeClasses = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-5 h-5",
  lg: "w-6 h-6",
};

const statusSizeClasses = {
  xs: "w-1.5 h-1.5 -bottom-0 -right-0",
  sm: "w-2 h-2 -bottom-0.5 -right-0.5",
  md: "w-2.5 h-2.5 -bottom-0.5 -right-0.5",
  lg: "w-3 h-3 -bottom-0.5 -right-0.5",
};

export function AgentAvatar({
  agent,
  size = "md",
  showStatus = false,
  className,
}: AgentAvatarProps) {
  const Icon = iconMap[agent.avatar as keyof typeof iconMap] || Bot;

  const colorClasses = {
    primary: "bg-primary/20 text-primary border-primary/30",
    accent: "bg-accent/20 text-accent border-accent/30",
    success: "bg-success/20 text-success border-success/30",
    warning: "bg-warning/20 text-warning border-warning/30",
  };

  return (
    <div className={cn("relative shrink-0", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center border",
          sizeClasses[size],
          colorClasses[agent.color]
        )}
      >
        <Icon className={iconSizeClasses[size]} />
      </div>

      {showStatus && agent.isOnline && (
        <span
          className={cn(
            "absolute rounded-full bg-success border-2 border-background",
            statusSizeClasses[size]
          )}
        />
      )}
    </div>
  );
}
