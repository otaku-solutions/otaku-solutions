"use client";

import { cn } from "@/lib/utils";
import { AgentAvatar } from "./agent-avatar";
import type { Agent } from "@/lib/demo-data/agents";

interface AgentTypingProps {
  agent: Agent;
}

export function AgentTyping({ agent }: AgentTypingProps) {
  const colorClasses = {
    primary: "bg-primary",
    accent: "bg-accent",
    success: "bg-success",
    warning: "bg-warning",
  };

  return (
    <div className="flex gap-3 animate-fade-in">
      <AgentAvatar agent={agent} size="sm" showStatus />

      <div className="max-w-[80%] rounded-2xl rounded-tl-sm px-4 py-3 bg-surface-light border border-border">
        <div className="flex items-center gap-2 mb-1">
          <span
            className={cn(
              "text-xs font-medium",
              agent.color === "primary" && "text-primary",
              agent.color === "accent" && "text-accent",
              agent.color === "success" && "text-success",
              agent.color === "warning" && "text-warning"
            )}
          >
            {agent.name}
          </span>
          <span className="text-[10px] text-text-secondary">is typing</span>
        </div>

        <div className="flex items-center gap-1.5 h-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                "w-2 h-2 rounded-full animate-bounce",
                colorClasses[agent.color]
              )}
              style={{
                animationDelay: `${i * 150}ms`,
                animationDuration: "0.6s",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
