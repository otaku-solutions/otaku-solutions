"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { SessionTimer } from "./session-timer";
import { LLMSelector, type LLMProvider } from "./llm-selector";
import {
  ChatInterface,
  type ChatMessage,
  type InlineToolCall,
} from "./chat-interface";
// Note: InlineToolCall and agent handoffs are now handled by AI Elements
import { SessionExpired } from "./session-expired";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SuggestionChip, SuggestionsInline } from "@/components/ai-elements/suggestion";
import { Settings2, Lightbulb } from "lucide-react";

interface PlaygroundContainerProps {
  className?: string;
}

interface StreamEvent {
  type:
    | "text"
    | "tool_call"
    | "tool_result"
    | "agent_handoff"
    | "error"
    | "done";
  content?: string;
  // Tool call fields
  toolName?: string;
  toolCallId?: string;
  args?: Record<string, unknown>;
  // Tool result fields
  result?: unknown;
  // Agent handoff fields
  agentId?: string;
  agentName?: string;
  // Error field
  error?: string;
}

export function PlaygroundContainer({ className }: PlaygroundContainerProps) {
  // Session state
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [provider, setProvider] = useState<LLMProvider>("anthropic");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [sessionError, setSessionError] = useState<string | null>(null);

  const messageIdCounter = useRef(0);
  const toolIdCounter = useRef(0);

  // Track active tool calls for current streaming message
  const activeToolCallsRef = useRef<Map<string, InlineToolCall>>(new Map());

  // Session timer
  const {
    formattedTime,
    timerState,
    progress,
    isExpired,
    isRunning,
    reset: resetTimer,
  } = useSessionTimer({
    duration: 900, // 15 minutes
    warningThreshold: 120, // 2 minutes
    urgentThreshold: 30, // 30 seconds
    onExpire: () => {
      setShowExpiredModal(true);
    },
  });

  // Generate unique IDs
  const generateMessageId = useCallback(() => {
    messageIdCounter.current += 1;
    return `msg-${Date.now()}-${messageIdCounter.current}`;
  }, []);

  const generateToolId = useCallback(() => {
    toolIdCounter.current += 1;
    return `tool-${Date.now()}-${toolIdCounter.current}`;
  }, []);

  // Create a new playground session
  const createSession = useCallback(async () => {
    try {
      setSessionError(null);
      const response = await fetch("/api/playground/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ llmProvider: provider }),
      });

      const data = await response.json();

      if (!data.success) {
        setSessionError(data.error || "Failed to create session");
        return null;
      }

      setSessionId(data.data.sessionId);
      return data.data.sessionId;
    } catch (error) {
      console.error("Error creating session:", error);
      setSessionError("Failed to create session");
      return null;
    }
  }, [provider]);

  // Initialize session on mount
  useEffect(() => {
    createSession();
  }, [createSession]);

  // Stream AI response from API
  const streamResponse = useCallback(
    async (userMessage: string, currentSessionId: string) => {
      setIsLoading(true);
      activeToolCallsRef.current.clear();

      const assistantMessageId = generateMessageId();
      const assistantMessage: ChatMessage = {
        id: assistantMessageId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
        provider,
        isStreaming: true,
        toolCalls: [],
      };
      setMessages((prev) => [...prev, assistantMessage]);

      try {
        const response = await fetch("/api/playground/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userMessage,
            sessionId: currentSessionId,
            llmProvider: provider,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error("Failed to get response");
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value);
          const lines = chunk.split("\n");

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;

            try {
              const event: StreamEvent = JSON.parse(line.slice(6));

              switch (event.type) {
                case "text":
                  if (event.content) {
                    fullContent += event.content;
                    setMessages((prev) =>
                      prev.map((msg) =>
                        msg.id === assistantMessageId
                          ? {
                              ...msg,
                              content: fullContent,
                              toolCalls: Array.from(
                                activeToolCallsRef.current.values()
                              ),
                            }
                          : msg
                      )
                    );
                  }
                  break;

                case "tool_call":
                  if (event.toolCallId && event.toolName) {
                    const toolCall: InlineToolCall = {
                      id: event.toolCallId,
                      name: event.toolName,
                      status: "running",
                      args: event.args,
                      startedAt: new Date(),
                    };
                    activeToolCallsRef.current.set(event.toolCallId, toolCall);

                    // Update message with new tool call
                    setMessages((prev) =>
                      prev.map((msg) =>
                        msg.id === assistantMessageId
                          ? {
                              ...msg,
                              toolCalls: Array.from(
                                activeToolCallsRef.current.values()
                              ),
                            }
                          : msg
                      )
                    );
                  } else if (event.toolName) {
                    // Fallback: generate ID if not provided
                    const toolId = generateToolId();
                    const toolCall: InlineToolCall = {
                      id: toolId,
                      name: event.toolName,
                      status: "running",
                      args: event.args,
                      startedAt: new Date(),
                    };
                    activeToolCallsRef.current.set(toolId, toolCall);

                    setMessages((prev) =>
                      prev.map((msg) =>
                        msg.id === assistantMessageId
                          ? {
                              ...msg,
                              toolCalls: Array.from(
                                activeToolCallsRef.current.values()
                              ),
                            }
                          : msg
                      )
                    );
                  }
                  break;

                case "tool_result":
                  if (event.toolCallId) {
                    const existingTool = activeToolCallsRef.current.get(
                      event.toolCallId
                    );
                    if (existingTool) {
                      const completedAt = new Date();
                      const updatedTool: InlineToolCall = {
                        ...existingTool,
                        status: event.error ? "failed" : "completed",
                        result: event.result,
                        error: event.error,
                        completedAt,
                        executionTimeMs:
                          completedAt.getTime() -
                          existingTool.startedAt.getTime(),
                      };
                      activeToolCallsRef.current.set(
                        event.toolCallId,
                        updatedTool
                      );

                      // Update message with completed tool
                      setMessages((prev) =>
                        prev.map((msg) =>
                          msg.id === assistantMessageId
                            ? {
                                ...msg,
                                toolCalls: Array.from(
                                  activeToolCallsRef.current.values()
                                ),
                              }
                            : msg
                        )
                      );
                    }
                  } else if (event.toolName) {
                    // Try to find by name if no ID
                    const entries = Array.from(
                      activeToolCallsRef.current.entries()
                    );
                    const match = entries.find(
                      ([, tool]) =>
                        tool.name === event.toolName &&
                        tool.status === "running"
                    );
                    if (match) {
                      const [toolId, existingTool] = match;
                      const completedAt = new Date();
                      const updatedTool: InlineToolCall = {
                        ...existingTool,
                        status: event.error ? "failed" : "completed",
                        result: event.result,
                        error: event.error,
                        completedAt,
                        executionTimeMs:
                          completedAt.getTime() -
                          existingTool.startedAt.getTime(),
                      };
                      activeToolCallsRef.current.set(toolId, updatedTool);

                      setMessages((prev) =>
                        prev.map((msg) =>
                          msg.id === assistantMessageId
                            ? {
                                ...msg,
                                toolCalls: Array.from(
                                  activeToolCallsRef.current.values()
                                ),
                              }
                            : msg
                        )
                      );
                    }
                  }
                  break;

                case "agent_handoff":
                  // Insert a system message banner
                  const handoffMessage: ChatMessage = {
                    id: generateMessageId(),
                    role: "system",
                    content: `Handed off to ${event.agentName || event.agentId || "Agent"}`,
                    timestamp: new Date(),
                    isHandoff: true,
                    agentId: event.agentId,
                    agentName: event.agentName,
                  };
                  setMessages((prev) => [...prev, handoffMessage]);
                  break;

                case "error":
                  console.error("Stream error:", event.error);
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMessageId
                        ? {
                            ...msg,
                            content:
                              fullContent || `Error: ${event.error}`,
                            isStreaming: false,
                            toolCalls: Array.from(
                              activeToolCallsRef.current.values()
                            ),
                          }
                        : msg
                    )
                  );
                  break;

                case "done":
                  setMessages((prev) =>
                    prev.map((msg) =>
                      msg.id === assistantMessageId
                        ? {
                            ...msg,
                            isStreaming: false,
                            toolCalls: Array.from(
                              activeToolCallsRef.current.values()
                            ),
                          }
                        : msg
                    )
                  );
                  break;
              }
            } catch {
              // Ignore parse errors for incomplete chunks
            }
          }
        }

        // Ensure streaming flag is cleared
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  isStreaming: false,
                  toolCalls: Array.from(activeToolCallsRef.current.values()),
                }
              : msg
          )
        );
      } catch (error) {
        console.error("Error streaming response:", error);
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMessageId
              ? {
                  ...msg,
                  content: "Sorry, an error occurred. Please try again.",
                  isStreaming: false,
                }
              : msg
          )
        );
      } finally {
        setIsLoading(false);
        activeToolCallsRef.current.clear();
      }
    },
    [provider, generateMessageId, generateToolId]
  );

  // Handle sending messages
  const handleSendMessage = useCallback(
    async (content: string) => {
      if (isExpired || !sessionId) return;

      // Add user message
      const userMessage: ChatMessage = {
        id: generateMessageId(),
        role: "user",
        content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage]);

      // Stream AI response from API
      await streamResponse(content, sessionId);
    },
    [isExpired, sessionId, generateMessageId, streamResponse]
  );

  // Handle starting new session
  const handleStartNewSession = useCallback(() => {
    setShowExpiredModal(false);
    setMessages([]);
    resetTimer();
  }, [resetTimer]);

  // Handle provider change
  const handleProviderChange = useCallback((newProvider: LLMProvider) => {
    setProvider(newProvider);
  }, []);

  // Suggested prompts
  const suggestedPrompts = [
    "Search my recent emails",
    "What's on my calendar today?",
    "Find files in my Drive",
    "Summarize my inbox",
  ];

  // Calculate stats for header
  const toolCallCount = messages.reduce(
    (acc, msg) => acc + (msg.toolCalls?.length || 0),
    0
  );

  return (
    <div className={cn("relative", className)}>
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Settings2 className="w-4 h-4 text-text-muted" />
            <span className="text-sm font-medium text-text-primary">
              Configuration
            </span>
          </div>
          <div className="h-4 w-px bg-border hidden sm:block" />
          <Badge variant="secondary" className="text-[10px] bg-accent/10 text-accent border-accent/20">
            Demo Mode
          </Badge>
          {sessionError && (
            <Badge variant="destructive" className="text-[10px]">
              {sessionError}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Stats badges */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-text-muted">
            <span>{messages.filter((m) => m.role !== "system").length} msgs</span>
            <span className="text-border">•</span>
            <span>{toolCallCount} tools</span>
          </div>

          <LLMSelector
            provider={provider}
            onChange={handleProviderChange}
            disabled={isLoading}
          />
          <SessionTimer
            formattedTime={formattedTime}
            timerState={timerState}
            progress={progress}
            isExpired={isExpired}
          />
        </div>
      </div>

      {/* Main Content - Full Width Chat */}
      <div className="relative">
        <ChatInterface
          messages={messages}
          isLoading={isLoading}
          isDisabled={isExpired || !isRunning}
          provider={provider}
          onSendMessage={handleSendMessage}
          className="h-[450px] sm:h-[500px] md:h-[550px] lg:h-[600px]"
        />

        {/* Floating Tips Button */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "absolute bottom-20 right-4 h-10 w-10 rounded-full shadow-lg",
                "bg-surface border-border hover:bg-surface-light",
                "transition-all duration-200 hover:scale-105"
              )}
            >
              <Lightbulb className="w-4 h-4 text-accent" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64" align="end" side="top">
            <h4 className="text-sm font-medium text-text-primary mb-3">
              Try These
            </h4>
            <SuggestionsInline className="flex-col items-stretch gap-2">
              {suggestedPrompts.map((tip) => (
                <SuggestionChip
                  key={tip}
                  suggestion={tip}
                  onClick={(s) => handleSendMessage(s)}
                  disabled={isExpired || isLoading}
                  className="w-full justify-start text-left rounded-lg"
                >
                  &quot;{tip}&quot;
                </SuggestionChip>
              ))}
            </SuggestionsInline>
          </PopoverContent>
        </Popover>
      </div>

      {/* Session Expired Modal */}
      <SessionExpired
        isOpen={showExpiredModal}
        onStartNew={handleStartNewSession}
      />
    </div>
  );
}

export default PlaygroundContainer;
