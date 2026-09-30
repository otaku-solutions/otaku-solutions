/**
 * Playground Container Types
 */

import type { LLMProvider } from "../llm-selector";
import type { MessageAttachment } from "../v2/chat-interface-v2";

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

export interface PlaygroundContainerProps {
  className?: string;
  userId?: string;
  activeConversationId?: string | null;
  onConversationCreated?: (conversationId: string) => void;
  // External timer control (optional - falls back to internal timer if not provided)
  isExpired?: boolean;
  isTimerRunning?: boolean;
  onNewSession?: () => void;
}

export interface StreamEvent {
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
