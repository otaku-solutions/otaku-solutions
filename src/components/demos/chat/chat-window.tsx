"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChatMessage } from "./chat-message";
import { ChatTyping } from "./chat-typing";
import type { ChatMessage as ChatMessageType } from "@/lib/demo-data/chat";

interface ChatWindowProps {
  messages: ChatMessageType[];
  isTyping?: boolean;
  className?: string;
}

export function ChatWindow({ messages, isTyping = false, className }: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      const scrollable = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]"
      );
      if (scrollable) {
        scrollable.scrollTop = scrollable.scrollHeight;
      }
    }
  }, [messages, isTyping]);

  return (
    <ScrollArea ref={scrollRef} className={cn("h-full", className)}>
      <div className="p-4 space-y-4">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isTyping && <ChatTyping />}
      </div>
    </ScrollArea>
  );
}
