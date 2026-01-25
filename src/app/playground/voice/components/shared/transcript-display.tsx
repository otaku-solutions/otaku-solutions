"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { User, Bot } from "lucide-react";
import { MessageResponse } from "@/components/ai-elements/message";
import type { TranscriptEntry } from "../../page";

interface TranscriptDisplayProps {
  entries: TranscriptEntry[];
  className?: string;
  maxHeight?: string;
}

export function TranscriptDisplay({
  entries,
  className,
  maxHeight = "300px",
}: TranscriptDisplayProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new entries are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [entries]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface p-4",
        className
      )}
    >
      <h3 className="mb-3 text-sm font-medium text-text-secondary">
        Transcript
      </h3>
      <div
        ref={scrollRef}
        className="space-y-3 overflow-y-auto"
        style={{ maxHeight }}
      >
        {entries.map((entry) => (
          <TranscriptMessage key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}

function TranscriptMessage({ entry }: { entry: TranscriptEntry }) {
  const isUser = entry.speaker === "user";

  return (
    <div
      className={cn(
        "flex gap-3",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-primary/20" : "bg-accent/20"
        )}
      >
        {isUser ? (
          <User className="h-4 w-4 text-primary" />
        ) : (
          <Bot className="h-4 w-4 text-accent" />
        )}
      </div>

      {/* Message bubble */}
      <div
        className={cn(
          "max-w-[80%] rounded-xl px-4 py-2",
          isUser
            ? "bg-primary/10 text-text-primary"
            : "bg-accent/10 text-text-primary"
        )}
      >
        <div className="text-sm leading-relaxed prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-a:text-accent prose-a:underline prose-a:underline-offset-2 hover:prose-a:text-accent/80">
          <MessageResponse>{entry.text}</MessageResponse>
          {!entry.isComplete && (
            <span className="ml-1 inline-block h-4 w-1 animate-pulse bg-text-secondary" />
          )}
        </div>
        <p className="mt-1 text-xs text-text-muted">
          {entry.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
