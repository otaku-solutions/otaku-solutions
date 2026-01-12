/**
 * Extended stream event types for multi-agent system
 *
 * These events are emitted during agent execution and consumed by the
 * playground UI to render AI Elements components (Sources, Plan, Confirmation, etc.)
 */

// Base event structure
export interface BaseStreamEvent {
  timestamp: number;
}

// All possible stream event types
export type StreamEventType =
  | "text"
  | "tool_call"
  | "tool_result"
  | "error"
  | "done"
  | "agent_handoff"
  // Extended events for AI Elements
  | "reasoning"
  | "sources"
  | "plan_update"
  | "confirmation_required"
  | "confirmation_resolved";

// Text content streaming
export interface TextEvent extends BaseStreamEvent {
  type: "text";
  content: string;
}

// Tool invocation
export interface ToolCallEvent extends BaseStreamEvent {
  type: "tool_call";
  toolName: string;
  toolCallId: string;
  args: Record<string, unknown>;
}

// Tool result
export interface ToolResultEvent extends BaseStreamEvent {
  type: "tool_result";
  toolName: string;
  toolCallId: string;
  result?: unknown;
  error?: string;
}

// Error event
export interface ErrorEvent extends BaseStreamEvent {
  type: "error";
  error: string;
  code?: string;
}

// Stream complete
export interface DoneEvent extends BaseStreamEvent {
  type: "done";
  fullResponse?: string;
}

// Agent handoff
export interface AgentHandoffEvent extends BaseStreamEvent {
  type: "agent_handoff";
  fromAgent: string;
  toAgent: string;
  agentId: string;
  agentName: string;
  refinedQuery?: string;
  context?: string;
}

// AI reasoning/thinking process
export interface ReasoningEvent extends BaseStreamEvent {
  type: "reasoning";
  content: string;
  isStreaming: boolean;
  duration?: number; // seconds spent reasoning
}

// Source for citations
export interface SourceItem {
  url: string;
  title: string;
  favicon?: string;
  snippet?: string;
  index: number;
}

// Sources from research
export interface SourcesEvent extends BaseStreamEvent {
  type: "sources";
  sources: SourceItem[];
}

// Plan step status
export type PlanStepStatus = "pending" | "in_progress" | "completed" | "failed";

// Plan step
export interface PlanStep {
  number: number;
  title: string;
  status: PlanStepStatus;
  agentId?: string;
  result?: string;
}

// Plan update for workflow orchestration
export interface PlanUpdateEvent extends BaseStreamEvent {
  type: "plan_update";
  planId: string;
  title: string;
  status: PlanStepStatus;
  steps: PlanStep[];
  currentStep: number;
  totalSteps: number;
}

// Risk level for tool confirmation
export type ToolRiskLevel = "low" | "medium" | "high";

// Tool confirmation request
export interface ConfirmationRequiredEvent extends BaseStreamEvent {
  type: "confirmation_required";
  confirmationId: string;
  toolName: string;
  toolDescription?: string;
  args: Record<string, unknown>;
  category: string;
  riskLevel: ToolRiskLevel;
  timeoutMs: number;
}

// Confirmation resolved
export interface ConfirmationResolvedEvent extends BaseStreamEvent {
  type: "confirmation_resolved";
  confirmationId: string;
  decision: ConfirmationDecision;
}

// User confirmation decision options
export type ConfirmationDecision =
  | "approve" // One-time approval
  | "deny" // One-time denial
  | "always_approve" // Remember and auto-approve
  | "always_deny"; // Remember and auto-deny

// Union of all stream events
export type StreamEvent =
  | TextEvent
  | ToolCallEvent
  | ToolResultEvent
  | ErrorEvent
  | DoneEvent
  | AgentHandoffEvent
  | ReasoningEvent
  | SourcesEvent
  | PlanUpdateEvent
  | ConfirmationRequiredEvent
  | ConfirmationResolvedEvent;

// Callback type for stream event handling
export type StreamEventCallback = (event: StreamEvent) => void;

// Helper to create events with timestamp
export function createEvent<T extends StreamEvent>(
  event: Omit<T, "timestamp">
): T {
  return {
    ...event,
    timestamp: Date.now(),
  } as T;
}

// Type guard helpers
export function isTextEvent(event: StreamEvent): event is TextEvent {
  return event.type === "text";
}

export function isReasoningEvent(event: StreamEvent): event is ReasoningEvent {
  return event.type === "reasoning";
}

export function isSourcesEvent(event: StreamEvent): event is SourcesEvent {
  return event.type === "sources";
}

export function isPlanUpdateEvent(
  event: StreamEvent
): event is PlanUpdateEvent {
  return event.type === "plan_update";
}

export function isConfirmationRequiredEvent(
  event: StreamEvent
): event is ConfirmationRequiredEvent {
  return event.type === "confirmation_required";
}
