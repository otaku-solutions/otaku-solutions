"use client";

import {
  useState,
  useRef,
  useCallback,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
  MessageActions,
  MessageAction,
} from "@/components/ai-elements/message";
import {
  Tool,
  ToolHeader,
  ToolContent,
  ToolInput,
  ToolOutput,
} from "@/components/ai-elements/tool";
import { LoaderDots } from "@/components/ai-elements/loader";
import { ShimmerLoading } from "@/components/ai-elements/shimmer";
import { User, Bot, Send, Loader2, Sparkles, Copy, Check, RotateCcw } from "lucide-react";
import type { LLMProvider } from "./llm-selector";
import type { ToolUIPart } from "ai";

// Tool call interface that maps to AI Elements Tool component
export interface InlineToolCall {
  id: string;
  name: string;
  status: "pending" | "running" | "completed" | "failed";
  args?: Record<string, unknown>;
  result?: unknown;
  error?: string;
  startedAt: Date;
  completedAt?: Date;
  executionTimeMs?: number;
}

// Convert our status to ToolUIPart state
function mapStatusToState(status: InlineToolCall["status"]): ToolUIPart["state"] {
  switch (status) {
    case "pending":
      return "input-streaming";
    case "running":
      return "input-available";
    case "completed":
      return "output-available";
    case "failed":
      return "output-error";
    default:
      return "input-streaming";
  }
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  provider?: LLMProvider;
  isStreaming?: boolean;
  toolCalls?: InlineToolCall[];
  // For agent handoff messages
  isHandoff?: boolean;
  agentId?: string;
  agentName?: string;
}

interface ChatInterfaceProps {
  messages: ChatMessage[];
  isLoading: boolean;
  isDisabled: boolean;
  provider: LLMProvider;
  onSendMessage: (message: string) => void;
  className?: string;
}

export function ChatInterface({
  messages,
  isLoading,
  isDisabled,
  provider,
  onSendMessage,
  className,
}: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = useCallback(
    (e?: FormEvent) => {
      e?.preventDefault();
      if (!input.trim() || isLoading || isDisabled) return;

      onSendMessage(input.trim());
      setInput("");

      // Reset textarea height
      if (inputRef.current) {
        inputRef.current.style.height = "auto";
      }
    },
    [input, isLoading, isDisabled, onSendMessage]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    },
    [handleSubmit]
  );

  // Auto-resize textarea
  const handleTextareaChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInput(e.target.value);
      e.target.style.height = "auto";
      e.target.style.height = `${Math.min(e.target.scrollHeight, 150)}px`;
    },
    []
  );

  // Filter out system messages that aren't handoffs for display
  const displayMessages = messages.filter(
    (m) => m.role !== "system" || m.isHandoff
  );

  return (
    <div
      className={cn(
        "flex flex-col h-full rounded-lg border border-border bg-surface overflow-hidden",
        className
      )}
    >
      {/* Conversation Area with AI Elements */}
      <Conversation className="flex-1">
        {displayMessages.length === 0 ? (
          <ConversationEmptyState
            icon={<Bot className="w-8 h-8" />}
            title="Start a Conversation"
            description="Send a message to begin chatting with the AI. You can switch between OpenAI and Anthropic models using the selector above."
          />
        ) : (
          <ConversationContent className="p-4 gap-6">
            {displayMessages.map((message) => (
              <ChatMessageItem
                key={message.id}
                message={message}
                provider={provider}
              />
            ))}

            {/* Loading indicator for new response */}
            {isLoading &&
              !messages.some(
                (m) => m.role === "assistant" && m.isStreaming
              ) && (
                <Message from="assistant">
                  <div className="flex items-center gap-3">
                    <ProviderAvatar provider={provider} />
                    <MessageContent>
                      <div className="flex items-center gap-2">
                        <LoaderDots className="text-muted-foreground" />
                        <ShimmerLoading
                          text="Thinking..."
                          className="text-sm text-muted-foreground"
                        />
                      </div>
                    </MessageContent>
                  </div>
                </Message>
              )}
          </ConversationContent>
        )}

        <ConversationScrollButton />
      </Conversation>

      {/* Input Area */}
      <div className="border-t border-border p-3 bg-surface-light">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={handleTextareaChange}
              onKeyDown={handleKeyDown}
              placeholder={
                isDisabled
                  ? "Session expired..."
                  : "Type your message... (Enter to send)"
              }
              disabled={isDisabled || isLoading}
              rows={1}
              className={cn(
                "w-full px-4 py-2.5 rounded-xl bg-surface border border-border resize-none",
                "text-sm text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "min-h-[42px] max-h-[150px]"
              )}
            />
          </div>

          <Button
            type="submit"
            size="icon"
            disabled={!input.trim() || isLoading || isDisabled}
            className="shrink-0 h-[42px] w-[42px] rounded-xl"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </Button>
        </form>

        <p className="text-[10px] text-muted-foreground mt-2 text-center">
          Press Enter to send, Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}

// Provider avatar component
function ProviderAvatar({ provider }: { provider: LLMProvider }) {
  const colors = {
    openai: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
    anthropic: "border-orange-500/30 bg-orange-500/10 text-orange-400",
  };

  return (
    <div
      className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center border shrink-0",
        colors[provider]
      )}
    >
      <Bot className="w-4 h-4" />
    </div>
  );
}

// Individual message component
function ChatMessageItem({
  message,
  provider,
}: {
  message: ChatMessage;
  provider: LLMProvider;
}) {
  // Handle handoff banner messages
  if (message.role === "system" && message.isHandoff) {
    return (
      <div className="flex items-center justify-center gap-2 py-2">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span className="text-xs font-medium text-accent">
            Handed off to {message.agentName || message.agentId || "Agent"}
          </span>
        </div>
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      </div>
    );
  }

  const isUser = message.role === "user";
  const messageProvider = message.provider || provider;

  const providerColors = {
    openai: "text-emerald-400",
    anthropic: "text-orange-400",
  };

  return (
    <Message from={isUser ? "user" : "assistant"}>
      <div className={cn("flex items-start gap-3", isUser && "flex-row-reverse")}>
        {/* Avatar */}
        {isUser ? (
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-primary" />
          </div>
        ) : (
          <ProviderAvatar provider={messageProvider} />
        )}

        {/* Message Content */}
        <div className={cn("max-w-[85%] min-w-0", isUser && "text-right")}>
          {/* User message */}
          {isUser && (
            <MessageContent>
              <div className="bg-primary text-primary-foreground rounded-2xl rounded-tr-sm px-4 py-3">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {message.content}
                </p>
                <p className="text-[10px] text-primary-foreground/60 mt-1">
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </MessageContent>
          )}

          {/* Assistant message */}
          {!isUser && (
            <MessageContent>
              {/* Provider badge */}
              <div className="flex items-center gap-2 mb-2">
                <span
                  className={cn(
                    "text-[10px] font-medium uppercase tracking-wide",
                    providerColors[messageProvider]
                  )}
                >
                  {messageProvider}
                </span>
                {message.isStreaming && (
                  <span className="flex items-center gap-1 text-[10px] text-accent">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    streaming
                  </span>
                )}
              </div>

              {/* Tool Calls using AI Elements */}
              {message.toolCalls && message.toolCalls.length > 0 && (
                <div className="space-y-2 mb-3">
                  {message.toolCalls.map((toolCall) => (
                    <Tool key={toolCall.id} defaultOpen={toolCall.status === "running"}>
                      <ToolHeader
                        title={toolCall.name}
                        type="tool-invocation"
                        state={mapStatusToState(toolCall.status)}
                      />
                      <ToolContent>
                        {toolCall.args && (
                          <ToolInput input={toolCall.args} />
                        )}
                        {(toolCall.result || toolCall.error) && (
                          <ToolOutput
                            output={toolCall.result}
                            errorText={toolCall.error}
                          />
                        )}
                        {toolCall.executionTimeMs && (
                          <div className="px-4 pb-3">
                            <span className="text-[10px] text-muted-foreground">
                              Completed in {toolCall.executionTimeMs}ms
                            </span>
                          </div>
                        )}
                      </ToolContent>
                    </Tool>
                  ))}
                </div>
              )}

              {/* Message text with Streamdown rendering */}
              {message.content && (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <MessageResponse>{message.content}</MessageResponse>
                  {message.isStreaming && (
                    <span className="inline-block w-0.5 h-4 ml-0.5 bg-foreground animate-pulse" />
                  )}
                </div>
              )}

              {/* Show streaming cursor if no content yet */}
              {!message.content && message.isStreaming && (
                <div className="flex items-center gap-2">
                  <LoaderDots className="text-muted-foreground" />
                  <ShimmerLoading
                    text="Processing..."
                    className="text-xs text-muted-foreground"
                  />
                </div>
              )}

              {/* Message Actions */}
              {message.content && !message.isStreaming && (
                <MessageActions className="mt-2">
                  <CopyMessageAction content={message.content} />
                </MessageActions>
              )}

              {/* Timestamp */}
              <p className="text-[10px] text-muted-foreground mt-2">
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </MessageContent>
          )}
        </div>
      </div>
    </Message>
  );
}

// Copy action component
function CopyMessageAction({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MessageAction
      onClick={handleCopy}
      tooltip={copied ? "Copied!" : "Copy message"}
    >
      {copied ? (
        <Check className="w-3 h-3 text-success" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
    </MessageAction>
  );
}

export default ChatInterface;
