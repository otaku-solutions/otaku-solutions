"use client";

import { Bot, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThreadItem } from "./thread-item";
import { AgentAvatar } from "./agent-avatar";
import type { Thread, Agent } from "@/lib/demo-data/agents";

interface AgentsSidebarProps {
  threads: Thread[];
  activeThreadId: string;
  agents: Agent[];
  onThreadSelect: (threadId: string) => void;
  className?: string;
}

export function AgentsSidebar({
  threads,
  activeThreadId,
  agents,
  onThreadSelect,
  className,
}: AgentsSidebarProps) {
  // Separate pinned and unpinned threads
  const pinnedThreads = threads.filter((t) => t.isPinned);
  const unpinnedThreads = threads.filter((t) => !t.isPinned);

  return (
    <div
      className={cn(
        "w-52 bg-surface-light border-r border-border flex flex-col h-full",
        className
      )}
    >
      {/* Header */}
      <div className="px-3 py-3 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-text-primary">
              AI Agents
            </h3>
            <p className="text-[10px] text-text-secondary">
              {agents.filter((a) => a.isOnline).length} agents online
            </p>
          </div>
        </div>
      </div>

      {/* Threads List */}
      <div className="flex-1 overflow-y-auto py-2 px-2">
        {/* Pinned Threads */}
        {pinnedThreads.length > 0 && (
          <div className="mb-3">
            <div className="px-2 py-1 text-[10px] font-medium text-text-muted uppercase tracking-wider">
              Pinned
            </div>
            <div className="space-y-1">
              {pinnedThreads.map((thread) => (
                <ThreadItem
                  key={thread.id}
                  thread={thread}
                  isActive={thread.id === activeThreadId}
                  onClick={() => onThreadSelect(thread.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Other Threads */}
        {unpinnedThreads.length > 0 && (
          <div>
            <div className="px-2 py-1 text-[10px] font-medium text-text-muted uppercase tracking-wider">
              Threads
            </div>
            <div className="space-y-1">
              {unpinnedThreads.map((thread) => (
                <ThreadItem
                  key={thread.id}
                  thread={thread}
                  isActive={thread.id === activeThreadId}
                  onClick={() => onThreadSelect(thread.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* New Thread Button */}
      <div className="px-2 py-2 border-t border-border shrink-0">
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/5 transition-colors text-sm">
          <Plus className="w-4 h-4" />
          <span>New Thread</span>
        </button>
      </div>

      {/* Online Agents */}
      <div className="px-3 py-2 border-t border-border shrink-0">
        <div className="text-[10px] font-medium text-text-muted uppercase tracking-wider mb-2">
          Online Agents
        </div>
        <div className="flex flex-wrap gap-1">
          {agents
            .filter((a) => a.isOnline)
            .map((agent) => (
              <div
                key={agent.id}
                className="group relative"
                title={`${agent.name} - ${agent.role}`}
              >
                <AgentAvatar agent={agent} size="sm" showStatus />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
