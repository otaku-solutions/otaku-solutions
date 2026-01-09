"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

interface LogEntry {
  id: string;
  timestamp: string;
  level: "info" | "warn" | "error" | "success";
  message: string;
  source?: string;
}

interface TerminalProps {
  logs: LogEntry[];
  className?: string;
  title?: string;
}

export function Terminal({ logs, className, title = "AGENT_LOGS" }: TerminalProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when logs change
  useEffect(() => {
    if (scrollRef.current) {
      const scrollable = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollable) {
        scrollable.scrollTop = scrollable.scrollHeight;
      }
    }
  }, [logs]);

  return (
    <div className={cn("flex flex-col h-full bg-background border border-border/50 rounded-sm overflow-hidden font-mono text-xs", className)}>
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-secondary/50 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500/50" />
          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
          <div className="w-2 h-2 rounded-full bg-green-500/50" />
          <span className="ml-2 text-text-muted opacity-70">bash -- {title}</span>
        </div>
        <div className="text-[10px] text-text-muted">v2.4.0</div>
      </div>

      {/* Logs Area */}
      <ScrollArea ref={scrollRef} className="flex-1 p-3">
        <div className="space-y-1">
          {logs.map((log) => (
            <div key={log.id} className="flex gap-2 font-mono opacity-0 animate-fade-in">
              <span className="text-text-muted shrink-0">[{log.timestamp}]</span>
              {log.source && (
                <span className="text-primary shrink-0">[{log.source}]</span>
              )}
              <span className={cn(
                "break-all",
                log.level === "info" && "text-text-secondary",
                log.level === "warn" && "text-amber-400",
                log.level === "error" && "text-destructive",
                log.level === "success" && "text-success"
              )}>
                {log.level === "success" && "✓ "}
                {log.message}
              </span>
            </div>
          ))}
          <div className="animate-pulse text-primary mt-2">_</div>
        </div>
      </ScrollArea>
    </div>
  );
}
