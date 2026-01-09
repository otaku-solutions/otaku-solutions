"use client";

import { Bot } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatTypingProps {
  className?: string;
}

export function ChatTyping({ className }: ChatTypingProps) {
  return (
    <div className={cn("flex gap-3 animate-fade-in", className)}>
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
        <Bot className="w-4 h-4 text-accent" />
      </div>

      {/* Typing Indicator */}
      <div className="bg-surface-light border border-border rounded-2xl rounded-tl-sm px-4 py-3">
        <div className="flex items-center gap-1">
          <div
            className="w-2 h-2 rounded-full bg-text-muted animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <div
            className="w-2 h-2 rounded-full bg-text-muted animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <div
            className="w-2 h-2 rounded-full bg-text-muted animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}
