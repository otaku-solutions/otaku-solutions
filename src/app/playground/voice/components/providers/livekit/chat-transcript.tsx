"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { User, Bot } from "lucide-react";
import { useSessionContext, type TranscriptMessage } from "./session-provider";

interface ChatTranscriptProps {
  maxHeight?: string;
  className?: string;
}

export function ChatTranscript({
  maxHeight = "300px",
  className,
}: ChatTranscriptProps) {
  const { messages } = useSessionContext();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div
        className={cn(
          "flex items-center justify-center text-text-secondary text-sm",
          className
        )}
        style={{ minHeight: "100px" }}
      >
        Conversation will appear here...
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className={cn("overflow-y-auto space-y-3 pr-2", className)}
      style={{ maxHeight }}
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}
    </div>
  );
}

function MessageBubble({ message }: { message: TranscriptMessage }) {
  const isAgent = message.role === "agent";

  return (
    <div
      className={cn(
        "flex gap-3",
        isAgent ? "flex-row" : "flex-row-reverse"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full",
          isAgent ? "bg-[#22d3ee]/20" : "bg-primary/20"
        )}
      >
        {isAgent ? (
          <Bot className="h-4 w-4 text-[#22d3ee]" />
        ) : (
          <User className="h-4 w-4 text-primary" />
        )}
      </div>

      {/* Message */}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2",
          isAgent
            ? "bg-[#22d3ee]/10 text-text-primary rounded-tl-sm"
            : "bg-primary/10 text-text-primary rounded-tr-sm"
        )}
      >
        <p className="text-sm leading-relaxed">
          {message.text}
          {!message.isFinal && (
            <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-text-secondary" />
          )}
        </p>
        <p className="mt-1 text-xs text-text-muted">
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
