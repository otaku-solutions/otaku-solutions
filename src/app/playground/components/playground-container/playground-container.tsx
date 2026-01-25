"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { type LLMProvider } from "../llm-selector";
import { SessionExpired } from "../session-expired";
import { ChatInterfaceV2, type MessageAttachment } from "../v2/chat-interface-v2";
import { type ConversationCheckpoint } from "../checkpoint-list";
import type {
  ChatMessage,
  InlineToolCall,
  PlaygroundContainerProps,
  StreamEvent,
} from "./types";

export function PlaygroundContainer({
  className,
  userId = "default-user",
  activeConversationId: externalActiveConversationId,
  onConversationCreated,
  // External timer control
  isExpired: externalIsExpired,
  isTimerRunning: externalIsTimerRunning,
  onNewSession: externalOnNewSession,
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

  // Checkpoint state
  const [checkpoints, setCheckpoints] = useState<ConversationCheckpoint[]>([]);
  const userMessageCountRef = useRef(0);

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

  // Session timer - use external control if provided, otherwise internal
  const useExternalTimer = externalIsExpired !== undefined;

  const internalTimer = useSessionTimer({
    duration: 900, // 15 minutes
    warningThreshold: 120, // 2 minutes
    urgentThreshold: 30, // 30 seconds
    autoStart: !useExternalTimer, // Don't auto-start if using external timer
    onExpire: () => {
      if (!useExternalTimer) {
        setShowExpiredModal(true);
      }
    },
  });

  // Determine which timer values to use
  const isExpired = useExternalTimer ? externalIsExpired : internalTimer.isExpired;
  const isRunning = useExternalTimer
    ? (externalIsTimerRunning ?? true)
    : internalTimer.isRunning;
  const resetTimer = internalTimer.reset;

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
      return data.data;
    } catch (error) {
      console.error("Error creating session:", error);
      return null;
    }
  }, [provider]);

  // Check for existing active session before creating new one
  const initializeSession = useCallback(async () => {
    try {
      // First, check if there's an existing active session
      const response = await fetch("/api/playground/session", {
        method: "GET",
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data?.sessionId && data.data?.timeRemaining > 0) {
          // Found existing active session - resume it
          console.log("[Session] Resuming existing session:", data.data.sessionId);
          setSessionId(data.data.sessionId);

          // Update internal timer to match remaining time (if using internal timer)
          if (!useExternalTimer && data.data.timeRemaining > 0) {
            // Timer will continue from remaining time
            internalTimer.setTimeRemaining(Math.floor(data.data.timeRemaining / 1000));
          }
          return data.data;
        }
      }

      // No active session found (404) or session expired - create new one
      console.log("[Session] Creating new session");
      return await createSession();
    } catch (error) {
      console.error("Error initializing session:", error);
      // Fallback to creating new session
      return await createSession();
    }
  }, [createSession, useExternalTimer, internalTimer]);

  // Initialize session on mount
  useEffect(() => {
    initializeSession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // Checkpoint Management Functions

  // Fetch checkpoints from API
  const fetchCheckpoints = useCallback(async () => {
    if (!sessionId) return;

    try {
      const response = await fetch(`/api/playground/checkpoints?sessionId=${sessionId}`);
      const data = await response.json();

      if (data.success && data.checkpoints) {
        setCheckpoints(
          data.checkpoints.map((cp: {
            id: string;
            title: string;
            createdAt: string;
            messageCount: number;
            messageIndex: number;
            provider: string;
            isAutoSaved: boolean;
          }) => ({
            id: cp.id,
            title: cp.title,
            date: new Date(cp.createdAt),
            messageCount: cp.messageCount,
            messageIndex: cp.messageIndex,
            provider: cp.provider as LLMProvider,
            isAutoSaved: cp.isAutoSaved,
          }))
        );
      }
    } catch (error) {
      console.error("Error fetching checkpoints:", error);
    }
  }, [sessionId]);

  // Load checkpoints when session changes
  useEffect(() => {
    if (sessionId) {
      fetchCheckpoints();
    }
  }, [sessionId, fetchCheckpoints]);

  // Create a checkpoint
  const createCheckpoint = useCallback(
    async (messageIndex: number, isAutoSave: boolean = false) => {
      if (!sessionId) return;

      // Calculate message count (non-system messages up to and including messageIndex)
      const relevantMessages = messages.slice(0, messageIndex + 1);
      const messageCount = relevantMessages.filter((m) => m.role !== "system" || m.isHandoff).length;

      // Generate a title based on the message at that index
      const message = messages[messageIndex];
      let title: string;
      if (isAutoSave) {
        title = `Auto-save at ${messageCount} messages`;
      } else if (message) {
        const content = message.content || "";
        title = content.length > 30 ? content.substring(0, 27) + "..." : content || `Checkpoint at message ${messageIndex + 1}`;
      } else {
        title = `Checkpoint at message ${messageIndex + 1}`;
      }

      try {
        const response = await fetch("/api/playground/checkpoints", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            title,
            messageIndex,
            messageCount,
            provider,
            isAutoSaved: isAutoSave,
          }),
        });

        const data = await response.json();

        if (data.success && data.checkpoint) {
          const newCheckpoint: ConversationCheckpoint = {
            id: data.checkpoint.id,
            title: data.checkpoint.title,
            date: new Date(data.checkpoint.createdAt),
            messageCount: data.checkpoint.messageCount,
            messageIndex: data.checkpoint.messageIndex,
            provider: data.checkpoint.provider as LLMProvider,
            isAutoSaved: data.checkpoint.isAutoSaved,
          };

          setCheckpoints((prev) => [newCheckpoint, ...prev]);
          return newCheckpoint;
        }
      } catch (error) {
        console.error("Error creating checkpoint:", error);
      }
      return null;
    },
    [sessionId, messages, provider]
  );

  // Restore to a checkpoint
  const restoreCheckpoint = useCallback(
    (checkpointId: string) => {
      const checkpoint = checkpoints.find((cp) => cp.id === checkpointId);
      if (!checkpoint) return;

      // Truncate messages to the checkpoint state
      setMessages((prev) => prev.slice(0, checkpoint.messageIndex + 1));

      // Update user message count for auto-checkpoint tracking
      const restoredMessages = messages.slice(0, checkpoint.messageIndex + 1);
      userMessageCountRef.current = restoredMessages.filter((m) => m.role === "user").length;
    },
    [checkpoints, messages]
  );

  // Delete a checkpoint
  const deleteCheckpoint = useCallback(
    async (checkpointId: string) => {
      try {
        const response = await fetch(`/api/playground/checkpoints?id=${checkpointId}`, {
          method: "DELETE",
        });

        const data = await response.json();

        if (data.success) {
          setCheckpoints((prev) => prev.filter((cp) => cp.id !== checkpointId));
        }
      } catch (error) {
        console.error("Error deleting checkpoint:", error);
      }
    },
    []
  );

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

      // Increment user message count for auto-checkpoint tracking
      userMessageCountRef.current += 1;

      // Auto-checkpoint every 5 user messages
      if (userMessageCountRef.current > 0 && userMessageCountRef.current % 5 === 0) {
        // Create auto-checkpoint at the current message (before assistant response)
        const currentMessageIndex = messages.length; // This will be the index of the user message we just added
        createCheckpoint(currentMessageIndex, true);
      }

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
      createCheckpoint,
    ]
  );

  // Auto-checkpoint before agent handoff
  const lastHandoffIndexRef = useRef<number>(-1);
  useEffect(() => {
    // Find the most recent handoff message
    const handoffIndex = messages.findLastIndex((m) => m.isHandoff);
    if (handoffIndex > lastHandoffIndexRef.current && handoffIndex > 0) {
      // Create checkpoint at the message before the handoff
      createCheckpoint(handoffIndex - 1, true);
      lastHandoffIndexRef.current = handoffIndex;
    }
  }, [messages, createCheckpoint]);

  // Handle starting new session
  const handleStartNewSession = useCallback(() => {
    setShowExpiredModal(false);
    setMessages([]);
    setCheckpoints([]);
    resetTimer();
    // Reset conversation tracking
    conversationCreatedRef.current = false;
    setActiveConversationId(null);
    // Reset checkpoint tracking
    userMessageCountRef.current = 0;
    lastHandoffIndexRef.current = -1;

    // Call external callback if provided
    if (externalOnNewSession) {
      externalOnNewSession();
    }
  }, [resetTimer, externalOnNewSession]);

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
          checkpoints={checkpoints}
          onCreateCheckpoint={createCheckpoint}
          onRestoreCheckpoint={restoreCheckpoint}
          onDeleteCheckpoint={deleteCheckpoint}
        />
      </div>

      {/* Session Expired Modal - show for internal timer via showExpiredModal, or external timer via isExpired */}
      <SessionExpired
        isOpen={useExternalTimer ? isExpired : showExpiredModal}
        onStartNew={handleStartNewSession}
      />
    </div>
  );
}

export default PlaygroundContainer;
