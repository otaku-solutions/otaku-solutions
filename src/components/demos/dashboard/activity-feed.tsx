"use client";

import { useEffect, useRef } from "react";
import { Zap, Bot, Database, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ActivityEvent } from "@/lib/demo-data/dashboard";
import { formatRelativeTime } from "@/lib/demo-data/dashboard";

interface ActivityFeedProps {
  events: ActivityEvent[];
  className?: string;
}

const iconMap = {
  automation: Zap,
  agent: Bot,
  integration: Database,
  alert: AlertTriangle,
};

const colorMap = {
  automation: "text-primary bg-primary/10",
  agent: "text-accent bg-accent/10",
  integration: "text-success bg-success/10",
  alert: "text-warning bg-warning/10",
};

const statusColorMap = {
  success: "bg-success",
  pending: "bg-warning",
  error: "bg-destructive",
};

export function ActivityFeed({ events, className }: ActivityFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new events
  useEffect(() => {
    if (scrollRef.current) {
      const scrollable = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollable) {
        scrollable.scrollTop = 0; // Scroll to top for newest first
      }
    }
  }, [events]);

  return (
    <div
      className={cn(
        "rounded-xl bg-surface border border-border overflow-hidden",
        className
      )}
    >
      <div className="px-4 py-3 border-b border-border">
        <h4 className="text-sm font-medium text-text-primary">Recent Activity</h4>
      </div>

      <ScrollArea ref={scrollRef} className="h-[280px]">
        <div className="p-2 space-y-1">
          {events.map((event) => {
            const Icon = iconMap[event.type];
            return (
              <div
                key={event.id}
                className="flex items-start gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors"
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    colorMap[event.type]
                  )}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary truncate">
                      {event.title}
                    </span>
                    <span
                      className={cn(
                        "w-1.5 h-1.5 rounded-full shrink-0",
                        statusColorMap[event.status]
                      )}
                    />
                  </div>
                  <p className="text-xs text-text-muted truncate">
                    {event.description}
                  </p>
                </div>

                <span className="text-[10px] text-text-muted shrink-0">
                  {formatRelativeTime(event.timestamp)}
                </span>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
