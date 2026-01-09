"use client";

import { useState, useCallback } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoWrapper } from "../demo-wrapper";
import { ChatWindow } from "./chat-window";
import { ChatInput } from "./chat-input";
import {
  initialMessages,
  suggestedPrompts,
  getMockResponse,
  getTypingDuration,
  generateMessageId,
  type ChatMessage,
} from "@/lib/demo-data/chat";

interface ChatDemoProps {
  className?: string;
}

export function ChatDemo({ className }: ChatDemoProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [model, setModel] = useState<"claude" | "chatgpt">("claude");

  // Handle sending a message
  const handleSend = useCallback(
    (content: string) => {
      // Add user message
      const userMessage: ChatMessage = {
        id: generateMessageId(),
        role: "user",
        content,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);

      // Start typing indicator
      setIsTyping(true);

      // Get mock response
      const response = getMockResponse(content);
      const typingDuration = getTypingDuration(response);

      // Simulate AI response delay
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: generateMessageId(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
          model,
        };
        setMessages((prev) => [...prev, assistantMessage]);
        setIsTyping(false);
      }, typingDuration);
    },
    [model]
  );

  // Handle reset
  const handleReset = useCallback(() => {
    setMessages(initialMessages);
    setIsTyping(false);
  }, []);

  // Handle suggested prompt click
  const handleSuggestedPrompt = useCallback(
    (prompt: string) => {
      handleSend(prompt);
    },
    [handleSend]
  );

  return (
    <DemoWrapper
      title="AI Chat Assistant"
      description="Interactive chat demo with Claude AI - ask about automation, voice agents, or training"
      badge="mock"
      onReset={handleReset}
      className={className}
    >
      <div className="flex flex-col h-[500px] bg-background">
        {/* Model Selector */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-border">
          <span className="text-xs text-text-muted">Model:</span>
          {(["claude", "chatgpt"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setModel(m)}
              className={cn(
                "px-2 py-1 text-xs font-medium rounded-md transition-all capitalize",
                model === m
                  ? "bg-primary/20 text-primary"
                  : "text-text-muted hover:text-text-primary hover:bg-surface-light"
              )}
            >
              {m === "claude" ? "Claude" : "ChatGPT"}
            </button>
          ))}
        </div>

        {/* Chat Window */}
        <div className="flex-1 min-h-0">
          <ChatWindow messages={messages} isTyping={isTyping} />
        </div>

        {/* Suggested Prompts */}
        {messages.length <= 1 && (
          <div className="px-4 py-2 border-t border-border">
            <div className="flex items-center gap-1.5 mb-2">
              <Sparkles className="w-3 h-3 text-accent" />
              <span className="text-xs text-text-muted">Try asking:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt.id}
                  onClick={() => handleSuggestedPrompt(prompt.prompt)}
                  disabled={isTyping}
                  className={cn(
                    "px-3 py-1.5 text-xs rounded-full border transition-all",
                    "border-border text-text-muted",
                    "hover:border-primary hover:text-primary hover:bg-primary/5",
                    "disabled:opacity-50 disabled:cursor-not-allowed"
                  )}
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <ChatInput
          onSend={handleSend}
          disabled={isTyping}
          placeholder={isTyping ? "AI is typing..." : "Type your message..."}
        />
      </div>
    </DemoWrapper>
  );
}
