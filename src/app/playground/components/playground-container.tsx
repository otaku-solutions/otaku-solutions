"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { type LLMProvider } from "./llm-selector";
import { SessionExpired } from "./session-expired";
import { ChatInterfaceV2, type MessageAttachment } from "./v2/chat-interface-v2";

// Types imported from v2 chat interface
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

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: Date;
  provider?: LLMProvider;
  isStreaming?: boolean;
  toolCalls?: InlineToolCall[];
  attachments?: MessageAttachment[];
  isHandoff?: boolean;
  agentId?: string;
  agentName?: string;
}

interface PlaygroundContainerProps {
  className?: string;
  userId?: string;
  activeConversationId?: string | null;
  onConversationCreated?: (conversationId: string) => void;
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

export function PlaygroundContainer({
  className,
  userId = "default-user",
  activeConversationId: externalActiveConversationId,
  onConversationCreated,
}: PlaygroundContainerProps) {
  // Auth session
  const { data: session } = useSession();

  // Extract user's first name from session
  const userName = useMemo(() => {
    if (session?.user?.name) {
      // Get first name from full name
      return session.user.name.split(" ")[0];
    }
    if (session?.user?.email) {
      // Extract name from email (part before @)
      const emailName = session.user.email.split("@")[0];
      // Capitalize first letter
      return emailName.charAt(0).toUpperCase() + emailName.slice(1);
    }
    return null;
  }, [session]);

  // Session state
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [provider, setProvider] = useState<LLMProvider>("anthropic");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);

  // Conversation state
  const [_conversations, setConversations] = useState<{ id: string }[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(
    externalActiveConversationId || null
  );

  // Sync with external active conversation ID
  useEffect(() => {
    if (externalActiveConversationId !== undefined) {
      setActiveConversationId(externalActiveConversationId);
    }
  }, [externalActiveConversationId]);

  const messageIdCounter = useRef(0);
  const toolIdCounter = useRef(0);

  // Track active tool calls for current streaming message
  const activeToolCallsRef = useRef<Map<string, InlineToolCall>>(new Map());

  // Track if conversation was auto-created for current session
  const conversationCreatedRef = useRef(false);

  // Session timer
  const {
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
      const response = await fetch("/api/playground/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ llmProvider: provider }),
      });

      const data = await response.json();

      if (!data.success) {
        console.error("Failed to create session:", data.error);
        return null;
      }

      setSessionId(data.data.sessionId);
      return data.data.sessionId;
    } catch (error) {
      console.error("Error creating session:", error);
      return null;
    }
  }, [provider]);

  // Initialize session on mount
  useEffect(() => {
    createSession();
  }, [createSession]);

  // Conversation Management Functions (for V2 UI)

  // Create a new conversation
  const createNewConversation = useCallback(async (title?: string): Promise<string | null> => {
    if (!sessionId) return null;

    try {
      const response = await fetch("/api/playground/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          sessionId,
          title: title || "New Conversation",
          lastMessage: "",
          messageCount: 0,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Failed to create conversation:", data.error);
        return null;
      }

      const newConversation = data.conversation;
      setConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(newConversation.id);
      conversationCreatedRef.current = true;

      // Notify parent component
      if (onConversationCreated) {
        onConversationCreated(newConversation.id);
      }

      return newConversation.id;
    } catch (error) {
      console.error("Error creating conversation:", error);
      return null;
    }
  }, [userId, sessionId, onConversationCreated]);

  // Update conversation metadata (title, lastMessage, messageCount)
  const updateConversationMetadata = useCallback(async (
    conversationId: string,
    updates: { title?: string; lastMessage?: string; messageCount?: number }
  ) => {

    try {
      const response = await fetch(`/api/playground/conversations/${conversationId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Failed to update conversation:", data.error);
        return;
      }

      // Update local state
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === conversationId ? { ...conv, ...updates } : conv
        )
      );
    } catch (error) {
      console.error("Error updating conversation:", error);
    }
  }, []);

  // Generate title from first message content (first 50 chars)
  const generateTitleFromMessage = useCallback((message: string): string => {
    const cleaned = message.trim().replace(/\s+/g, " ");
    if (cleaned.length <= 50) return cleaned;
    return cleaned.substring(0, 47) + "...";
  }, []);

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
    async (content: string, attachments?: MessageAttachment[]) => {
      if (isExpired || !sessionId) return;

      // Auto-create conversation on first message
      let currentConversationId = activeConversationId;
      if (!conversationCreatedRef.current && messages.length === 0) {
        // Generate title from first message
        const title = generateTitleFromMessage(content);
        const newConvId = await createNewConversation(title);
        if (newConvId) {
          currentConversationId = newConvId;
        }
      }

      // Add user message with attachments
      const userMessage: ChatMessage = {
        id: generateMessageId(),
        role: "user",
        content,
        timestamp: new Date(),
        attachments,
      };

      setMessages((prev) => [...prev, userMessage]);

      // Update conversation metadata
      if (currentConversationId) {
        const messageCount = messages.filter((m) => m.role !== "system").length + 1;
        await updateConversationMetadata(currentConversationId, {
          lastMessage: content.substring(0, 100),
          messageCount,
        });
      }

      // Stream AI response from API
      await streamResponse(content, sessionId);

      // Update message count again after assistant response
      if (currentConversationId) {
        const finalMessageCount = messages.filter((m) => m.role !== "system").length + 2;
        await updateConversationMetadata(currentConversationId, {
          messageCount: finalMessageCount,
        });
      }
    },
    [
      isExpired,
      sessionId,
      generateMessageId,
      streamResponse,
      activeConversationId,
      messages,
      createNewConversation,
      updateConversationMetadata,
      generateTitleFromMessage,
    ]
  );

  // Handle starting new session
  const handleStartNewSession = useCallback(() => {
    setShowExpiredModal(false);
    setMessages([]);
    resetTimer();
    // Reset conversation tracking
    conversationCreatedRef.current = false;
    setActiveConversationId(null);
  }, [resetTimer]);

  // Handle provider change
  const handleProviderChange = useCallback((newProvider: LLMProvider) => {
    setProvider(newProvider);
  }, []);

  return (
    <div className={cn("flex h-full flex-col", className)}>
      {/* Main Content - Chat fills remaining height */}
      <div className="relative flex-1 overflow-hidden bg-background">
        <ChatInterfaceV2
          messages={messages}
          isLoading={isLoading}
          isDisabled={isExpired || !isRunning}
          provider={provider}
          sessionId={sessionId || ""}
          onSendMessage={handleSendMessage}
          onProviderChange={handleProviderChange}
          userName={userName}
        />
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
