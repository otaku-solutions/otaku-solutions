"use client";

import { ArrowRight } from "lucide-react";
import { AgentAvatar } from "./agent-avatar";
import { getAgentById, type AgentMessage } from "@/lib/demo-data/agents";

interface HandoffIndicatorProps {
  message: AgentMessage;
}

export function HandoffIndicator({ message }: HandoffIndicatorProps) {
  const fromAgent = message.handoffFrom ? getAgentById(message.handoffFrom) : null;
  const toAgent = message.handoffTo ? getAgentById(message.handoffTo) : null;

  if (!fromAgent || !toAgent) return null;

  return (
    <div className="flex items-center justify-center gap-2 py-3 px-4 my-2 animate-fade-in">
      <div className="h-px flex-1 bg-border" />
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-light border border-border text-xs text-text-secondary">
        <AgentAvatar agent={fromAgent} size="xs" />
        <ArrowRight className="w-3 h-3" />
        <AgentAvatar agent={toAgent} size="xs" />
        <span>Handoff to {toAgent.name}</span>
      </div>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
