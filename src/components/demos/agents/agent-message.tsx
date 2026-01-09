"use client";

import { User, CheckCircle, Loader2, XCircle, Wrench } from "lucide-react";
import { cn } from "@/lib/utils";
import { AgentAvatar } from "./agent-avatar";
import { HandoffIndicator } from "./handoff-indicator";
import type { Agent, AgentMessage as AgentMessageType, ToolUsage } from "@/lib/demo-data/agents";

interface AgentMessageProps {
  message: AgentMessageType;
  agent?: Agent;
  isStreaming?: boolean;
}

export function AgentMessage({ message, agent, isStreaming = false }: AgentMessageProps) {
  const isUser = message.role === "user";

  // Render handoff indicator for handoff messages
  if (message.isHandoff) {
    return <HandoffIndicator message={message} />;
  }

  return (
    <div
      className={cn(
        "flex gap-3 animate-fade-in",
        isUser && "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      {isUser ? (
        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
          <User className="w-4 h-4 text-primary" />
        </div>
      ) : (
        agent && <AgentAvatar agent={agent} size="sm" showStatus />
      )}

      {/* Message Bubble */}
      <div
        className={cn(
          "max-w-[85%] rounded-xl px-3 py-2",
          isUser
            ? "bg-primary text-white rounded-tr-sm"
            : cn(
                "rounded-tl-sm border bg-surface-light",
                agent?.color === "primary" && "border-primary/40",
                agent?.color === "accent" && "border-accent/40",
                agent?.color === "success" && "border-success/40",
                agent?.color === "warning" && "border-warning/40",
                !agent && "border-border"
              )
        )}
      >
        {/* Agent Name & Role */}
        {!isUser && agent && (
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
            <span className="text-[10px] text-text-secondary">{agent.role}</span>
          </div>
        )}

        {/* Tools Used - Only show after streaming completes */}
        {!isUser && !isStreaming && message.toolsUsed && message.toolsUsed.length > 0 && (
          <div className="mb-2 space-y-1.5">
            {message.toolsUsed.map((tool, idx) => (
              <ToolUsageIndicator key={idx} tool={tool} agentColor={agent?.color} />
            ))}
          </div>
        )}

        {/* Message Content */}
        <div
          className={cn(
            "text-sm leading-relaxed whitespace-pre-wrap",
            isUser ? "text-white" : "text-text-primary"
          )}
        >
          <span
            dangerouslySetInnerHTML={{
              __html: formatMessage(message.content),
            }}
          />
          {/* Streaming cursor */}
          {isStreaming && (
            <span className="inline-block w-0.5 h-4 ml-0.5 bg-current animate-pulse" />
          )}
        </div>

        {/* Timestamp - Only show after streaming completes */}
        {!isStreaming && (
          <div
            className={cn(
              "mt-1 text-[10px]",
              isUser ? "text-white/60" : "text-text-muted"
            )}
          >
            {message.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// Tool usage indicator component
function ToolUsageIndicator({ tool, agentColor: _agentColor }: { tool: ToolUsage; agentColor?: Agent["color"] }) {
  const statusIcon = {
    running: <Loader2 className="w-3 h-3 animate-spin" />,
    completed: <CheckCircle className="w-3 h-3" />,
    failed: <XCircle className="w-3 h-3" />,
  };

  const statusColors = {
    running: "text-accent bg-accent/10 border-accent/20",
    completed: "text-success bg-success/10 border-success/20",
    failed: "text-destructive bg-destructive/10 border-destructive/20",
  };

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-2 py-1.5 rounded-lg border text-xs",
        statusColors[tool.status]
      )}
    >
      <Wrench className="w-3 h-3 text-text-muted" />
      <span className="font-mono font-medium">{tool.name}</span>
      <div className="flex-1" />
      {statusIcon[tool.status]}
      {tool.result && tool.status === "completed" && (
        <span className="text-text-muted ml-1 truncate max-w-[100px]">{tool.result}</span>
      )}
    </div>
  );
}

// Simple markdown-like formatting
function formatMessage(content: string): string {
  return content
    // Bold text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
    // Code blocks
    .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-surface/50 rounded-lg p-3 my-2 overflow-x-auto text-xs"><code>$2</code></pre>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="bg-surface/50 px-1.5 py-0.5 rounded text-xs">$1</code>')
    // Tables (simple markdown tables)
    .replace(/\|(.+)\|/g, (match) => {
      const cells = match.split("|").filter(Boolean).map(cell => cell.trim());
      return `<div class="flex gap-2 text-xs py-0.5">${cells.map(c =>
        c.match(/^-+$/) ? "" : `<span class="flex-1">${c}</span>`
      ).join("")}</div>`;
    })
    // Line breaks
    .replace(/\n/g, "<br />");
}
