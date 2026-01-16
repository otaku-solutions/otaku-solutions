"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ExecutionLog } from "@/lib/demo-data/workflow";

interface ExecutionPanelProps {
  logs: ExecutionLog[];
  isExecuting: boolean;
  className?: string;
}

export function ExecutionPanel({ logs, isExecuting, className }: ExecutionPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      const scrollable = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollable) {
        scrollable.scrollTop = scrollable.scrollHeight;
      }
    }
  }, [logs]);

  return (
    <div
      className={cn(
        "h-48 sm:h-56 lg:h-64 bg-background border-t border-border",
        className
      )}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-surface-light">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-text-primary">Execution Log</span>
          {isExecuting && (
            <span className="flex items-center gap-1 text-[10px] text-primary">
              <Loader2 className="w-3 h-3 animate-spin" />
              Running...
            </span>
          )}
        </div>
        <span className="text-[10px] text-text-muted">
          {logs.length} {logs.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      <ScrollArea ref={scrollRef} className="h-[calc(100%-32px)]">
        <div className="p-2 space-y-1 font-mono text-xs">
          {logs.length === 0 ? (
            <div className="text-text-muted text-center py-4">
              Click &quot;Execute&quot; to run the workflow
            </div>
          ) : (
            logs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-2 py-1 animate-fade-in"
              >
                {log.status === "running" && (
                  <Loader2 className="w-3 h-3 text-primary animate-spin shrink-0 mt-0.5" />
                )}
                {log.status === "completed" && (
                  <CheckCircle2 className="w-3 h-3 text-success shrink-0 mt-0.5" />
                )}
                {log.status === "error" && (
                  <XCircle className="w-3 h-3 text-destructive shrink-0 mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <span className="text-text-muted">
                    [{log.timestamp.toLocaleTimeString()}]
                  </span>{" "}
                  <span
                    className={cn(
                      log.status === "running" && "text-primary",
                      log.status === "completed" && "text-success",
                      log.status === "error" && "text-destructive"
                    )}
                  >
                    {log.message}
                  </span>
                  {log.duration && (
                    <span className="text-text-muted ml-1">
                      ({log.duration}ms)
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
          {isExecuting && (
            <div className="text-primary animate-pulse">_</div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
