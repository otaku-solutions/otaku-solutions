"use client";

import {
  Reasoning,
  ReasoningTrigger,
  ReasoningContent,
} from "@/components/ai-elements/reasoning";
import { cn } from "@/lib/utils";
import { Brain, Loader2 } from "lucide-react";

export interface ReasoningDisplayProps {
  content: string;
  isStreaming?: boolean;
  duration?: number; // seconds spent reasoning
  className?: string;
  defaultOpen?: boolean;
}

export function ReasoningDisplay({
  content,
  isStreaming = false,
  duration,
  className,
  defaultOpen,
}: ReasoningDisplayProps) {
  if (!content) {
    return null;
  }

  return (
    <Reasoning
      defaultOpen={defaultOpen ?? isStreaming}
      className={cn("my-3", className)}
    >
      <ReasoningTrigger className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        {isStreaming ? (
          <Loader2 className="w-4 h-4 animate-spin text-accent" />
        ) : (
          <Brain className="w-4 h-4" />
        )}
        <span>
          {isStreaming ? "Thinking..." : "Reasoning"}
          {duration && !isStreaming && ` (${duration}s)`}
        </span>
      </ReasoningTrigger>
      <ReasoningContent>
        <div className="p-4 rounded-lg bg-surface-light border border-border">
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {content}
            {isStreaming && (
              <span className="inline-block w-0.5 h-4 ml-0.5 bg-foreground animate-pulse" />
            )}
          </p>
        </div>
      </ReasoningContent>
    </Reasoning>
  );
}

export default ReasoningDisplay;
