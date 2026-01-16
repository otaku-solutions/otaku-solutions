/**
 * Orchestration Module Exports
 *
 * This module exports the multi-agent orchestration system including
 * the executor, confirmation manager, and all related types.
 */

export {
  MultiAgentExecutor,
  createMultiAgentExecutor,
  type ExecutorConfig,
  type StreamEvent,
  type StreamEventType,
  type StreamEventCallback,
  type TextEvent,
  type ToolCallEvent,
  type ToolResultEvent,
  type ErrorEvent,
  type DoneEvent,
  type AgentHandoffEvent,
  type AgentId,
  type RouteToAgentArgs,
  type Message,
} from "./agent-executor";

export {
  ConfirmationManager,
  createConfirmationManager,
  ToolDeniedError,
  ConfirmationTimeoutError,
  TOOLS_REQUIRING_CONFIRMATION,
  DEFAULT_CONFIRMATION_TIMEOUT_MS,
  type ToolConfirmationConfig,
  type PendingConfirmation,
} from "./confirmation-manager";
