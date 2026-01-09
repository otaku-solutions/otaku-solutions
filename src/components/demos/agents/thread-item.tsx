"use client";

import {
  Hash,
  Search,
  Code,
  PenTool,
  Pin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Thread } from "@/lib/demo-data/agents";

// Icon mapping
const iconMap = {
  Hash,
  Search,
  Code,
  PenTool,
};

interface ThreadItemProps {
  thread: Thread;
  isActive: boolean;
  onClick: () => void;
}

export function ThreadItem({ thread, isActive, onClick }: ThreadItemProps) {
  const Icon = iconMap[thread.icon as keyof typeof iconMap] || Hash;

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all duration-200",
        isActive
          ? "bg-primary/20 text-text-primary border border-primary/30"
          : "text-text-secondary hover:bg-white/5 hover:text-text-primary border border-transparent"
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-medium truncate">{thread.name}</span>
          {thread.isPinned && (
            <Pin className="w-3 h-3 text-text-muted shrink-0" />
          )}
        </div>

        {thread.lastMessage && (
          <p className="text-xs text-text-muted truncate mt-0.5">
            {thread.lastMessage}
          </p>
        )}
      </div>

      {/* Unread Count */}
      {thread.unreadCount > 0 && (
        <span className="w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center font-medium shrink-0">
          {thread.unreadCount}
        </span>
      )}
    </button>
  );
}
