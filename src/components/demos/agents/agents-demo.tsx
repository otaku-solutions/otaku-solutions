"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { Users, RotateCcw, Hash, Search, Code, PenTool } from "lucide-react";
import { cn } from "@/lib/utils";
import { DemoWrapper } from "../demo-wrapper";
import { AgentMessage } from "./agent-message";
import { AgentTyping } from "./agent-typing";
import { AgentAvatar } from "./agent-avatar";
import {
  agents,
  getAgentById,
  generateMessageId,
  type AgentMessage as AgentMessageType } from "@/lib/demo-data/agents";
import {
  getConversationForThread } from "@/lib/demo-data/agent-conversations";

// Thread definitions with icons and metadata
const threads = [
  {
    id: "general",
    name: "Product Launch",
    description: "Multi-agent collaboration",
    icon: Hash,
    agents: ["orchestrator", "research", "writing", "code"] },
  {
    id: "research-project",
    name: "Market Research",
    description: "Analysis workspace",
    icon: Search,
    agents: ["research", "writing"] },
  {
    id: "code-review",
    name: "Code Review",
    description: "Technical discussion",
    icon: Code,
    agents: ["code"] },
  {
    id: "content-hub",
    name: "Content Hub",
    description: "Writing & content",
    icon: PenTool,
    agents: ["writing", "research"] },
];

interface AgentsDemoProps {
  className?: string;
  defaultThread?: string;
  hideThreadSelector?: boolean;
  autoPlay?: boolean;
}

export function AgentsDemo({
  className,
  defaultThread = "general",
  hideThreadSelector = false,
  autoPlay = true }: AgentsDemoProps) {
  // State
  const [currentThreadId, setCurrentThreadId] = useState(defaultThread);
  const [messages, setMessages] = useState<AgentMessageType[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [respondingAgentId, setRespondingAgentId] = useState<string | null>(null);
  const [scriptIndex, setScriptIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  // Streaming state
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [streamedContent, setStreamedContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Get current thread and conversation
  const currentThread = threads.find((t) => t.id === currentThreadId) || threads[0];
  const conversation = useMemo(
    () => getConversationForThread(currentThreadId),
    [currentThreadId]
  );

  // Active agents for current thread
  const activeAgents = useMemo(
    () => agents.filter((a) => currentThread.agents.includes(a.id)),
    [currentThread]
  );

  const respondingAgent = respondingAgentId ? getAgentById(respondingAgentId) : null;

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth" });
    }
  }, [messages.length, streamedContent]);

  // Stream text word by word
  const streamMessage = useCallback((
    messageId: string,
    fullContent: string,
    onComplete: () => void
  ) => {
    const words = fullContent.split(/(\s+)/); // Split but keep whitespace
    let currentIndex = 0;

    setStreamingMessageId(messageId);
    setStreamedContent("");
    setIsStreaming(true);

    // Speed: slower for more readable streaming
    const streamSpeed = 75;

    streamIntervalRef.current = setInterval(() => {
      if (currentIndex < words.length) {
        setStreamedContent(prev => prev + words[currentIndex]);
        currentIndex++;
      } else {
        // Streaming complete
        if (streamIntervalRef.current) {
          clearInterval(streamIntervalRef.current);
        }
        setIsStreaming(false);
        setStreamingMessageId(null);
        setStreamedContent("");
        onComplete();
      }
    }, streamSpeed);
  }, []);

  // Auto-play conversation with streaming
  useEffect(() => {
    if (!isPlaying || scriptIndex >= conversation.length || isStreaming) {
      if (scriptIndex >= conversation.length && !isStreaming) {
        setIsTyping(false);
        setRespondingAgentId(null);
      }
      return;
    }

    const nextMessage = conversation[scriptIndex];
    const isUserMessage = nextMessage.role === "user";

    // Show typing indicator for agent messages (brief pause before streaming)
    if (!isUserMessage && nextMessage.agentId) {
      setRespondingAgentId(nextMessage.agentId);
      setIsTyping(true);
    }

    // Delay before message appears (shorter for user, longer for agent)
    const initialDelay = isUserMessage ? 600 : 1000;

    timeoutRef.current = setTimeout(() => {
      setIsTyping(false);

      // Create the message
      const newMessageId = generateMessageId();
      const newMessage: AgentMessageType = {
        id: newMessageId,
        role: nextMessage.role,
        agentId: nextMessage.agentId,
        content: nextMessage.content, // Full content stored
        timestamp: new Date(),
        isHandoff: nextMessage.isHandoff,
        handoffFrom: nextMessage.handoffFrom,
        handoffTo: nextMessage.handoffTo,
        toolsUsed: nextMessage.toolsUsed };

      // Add message to list
      setMessages((prev) => [...prev, newMessage]);

      // Start streaming the content
      streamMessage(newMessageId, nextMessage.content, () => {
        // After streaming completes, move to next message
        setScriptIndex((prev) => prev + 1);
      });
    }, initialDelay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isPlaying, scriptIndex, conversation, isStreaming, streamMessage]);

  // Handle thread change
  const handleThreadChange = useCallback((threadId: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);

    setCurrentThreadId(threadId);
    setMessages([]);
    setScriptIndex(0);
    setIsTyping(false);
    setRespondingAgentId(null);
    setIsPlaying(true);
    setIsStreaming(false);
    setStreamingMessageId(null);
    setStreamedContent("");
  }, []);

  // Handle reset/replay
  const handleReset = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);

    setMessages([]);
    setScriptIndex(0);
    setIsTyping(false);
    setRespondingAgentId(null);
    setIsPlaying(true);
    setIsStreaming(false);
    setStreamingMessageId(null);
    setStreamedContent("");
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (streamIntervalRef.current) clearInterval(streamIntervalRef.current);
    };
  }, []);

  const ThreadIcon = currentThread.icon;

  return (
    <DemoWrapper
      title="AI Agents Workspace"
      description="Multi-agent collaboration with specialized AI assistants"
      badge="mock"
      onReset={handleReset}
      className={className}
    >
      <div className="flex flex-col h-[450px] sm:h-[550px] md:h-[600px] bg-surface">
        {/* Thread Selector - Tab Style */}
        {!hideThreadSelector && (
          <div className="flex border-b border-border bg-surface-light shrink-0 overflow-x-auto">
            {threads.map((thread) => {
              const Icon = thread.icon;
              const isActive = thread.id === currentThreadId;
              return (
                <button
                  key={thread.id}
                  onClick={() => handleThreadChange(thread.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap border-b-2 -mb-px",
                    isActive
                      ? "border-primary text-primary bg-primary/5"
                      : "border-transparent text-text-muted hover:text-text-secondary hover:bg-surface"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {thread.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Thread Header */}
        <div className="px-4 py-2.5 border-b border-border bg-surface-light shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ThreadIcon className="w-4 h-4 text-text-muted" />
              <div>
                <h3 className="text-sm font-semibold text-text-primary">
                  #{currentThread.name.toLowerCase().replace(/\s+/g, "-")}
                </h3>
                <p className="text-[10px] text-text-muted">
                  {currentThread.description}
                </p>
              </div>
            </div>

            {/* Active Agents */}
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {activeAgents.slice(0, 4).map((agent) => (
                  <AgentAvatar
                    key={agent.id}
                    agent={agent}
                    size="sm"
                    className="ring-1 ring-surface-light"
                  />
                ))}
              </div>
              <span className="text-[10px] text-text-muted">
                <Users className="w-3 h-3 inline mr-0.5" />
                {activeAgents.length}
              </span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-3 space-y-2"
        >
          {messages.map((message) => (
            <AgentMessage
              key={message.id}
              message={{
                ...message,
                // If this message is currently streaming, show partial content
                content: message.id === streamingMessageId
                  ? streamedContent
                  : message.content }}
              agent={message.agentId ? getAgentById(message.agentId) : undefined}
              isStreaming={message.id === streamingMessageId}
            />
          ))}

          {/* Typing Indicator */}
          {isTyping && respondingAgent && (
            <AgentTyping agent={respondingAgent} />
          )}

          {/* Empty state */}
          {messages.length === 0 && !isTyping && (
            <div className="flex items-center justify-center h-24 text-text-muted text-xs">
              Starting conversation...
            </div>
          )}
        </div>

        {/* Bottom Bar - Progress & Replay */}
        <div className="px-3 py-2 border-t border-border bg-surface-light shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] text-text-muted">
              <span>
                {scriptIndex >= conversation.length && !isStreaming
                  ? "Demo complete"
                  : `${Math.min(scriptIndex + 1, conversation.length)} / ${conversation.length}`}
              </span>
              {/* Progress bar */}
              <div className="w-20 h-1 bg-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{
                    width: `${(scriptIndex / conversation.length) * 100}%` }}
                />
              </div>
            </div>

            {scriptIndex >= conversation.length && !isStreaming && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/10 text-primary text-[10px] font-medium hover:bg-primary/20 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                Replay
              </button>
            )}
          </div>
        </div>
      </div>
    </DemoWrapper>
  );
}
