/**
 * Mastra AI Configuration
 *
 * This module exports the playground agent configuration, MCP utilities,
 * workflows, orchestration, and other resources for the AI playground feature.
 */

// Export playground agent configuration
export {
  getModel,
  PLAYGROUND_SYSTEM_PROMPT,
  getPlaygroundSystemPrompt,
  GATEWAY_MODELS,
  MODEL_DISPLAY_NAMES,
  getModelDisplayName,
  type LLMProvider,
} from "./agents/playground-agent";

// Export orchestrator agent configuration
export {
  ORCHESTRATOR_SYSTEM_PROMPT,
  AVAILABLE_AGENTS,
  AGENT_DESCRIPTIONS,
  ROUTING_KEYWORDS,
  AGENT_TOOL_PREFIXES,
  routeToAgentToolDef,
  createRouteToAgentTool,
  getSpecializedAgentPrompt,
  type AgentId,
  type RouteToAgentArgs,
} from "./agents/orchestrator-agent";

// Export orchestration (multi-agent executor)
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
  type Message,
} from "./orchestration";

// Export workflows
export {
  emailSummaryWorkflow,
  type SearchEmailsInput,
  type SummarizeEmailsInput,
  type EmailWorkflowContext,
} from "./workflows";

// Export Google Workspace tools
export {
  googleWorkspaceTools,
  searchEmails,
  getEmail,
  listCalendarEvents,
  searchDriveFiles,
  getDocContent,
  type GoogleWorkspaceTools,
} from "./tools/google-workspace";

// Export MCP clients and registry
export {
  // Google Workspace MCP
  createGoogleWorkspaceMCP,
  getGoogleWorkspaceTools,
  disconnectGoogleWorkspaceMCP,
  // Firecrawl MCP
  createFirecrawlMCP,
  getFirecrawlTools,
  disconnectFirecrawlMCP,
  getFirecrawlToolConfirmation,
  isFirecrawlConfigured,
  FIRECRAWL_SERVER_ID,
  FIRECRAWL_TOOLS,
  FIRECRAWL_TOOL_METADATA,
  // MCP Registry
  MCPRegistry,
  createMCPRegistry,
  type MCPClient,
  type MCPServerType,
  type MCPServerStatus,
  type MCPServerInfo,
  type MCPRegistryConfig,
  type FirecrawlMCPConfig,
} from "./mcp";

// Export extended stream event types
export * from "./types";

// Export Mastra storage (PostgresStore + PgVector + Memory)
export {
  getPostgresStore,
  getPgVector,
  getMemory,
  initializeMastraStorage,
  closeMastraStorage,
  PostgresStore,
  PgVector,
  Memory,
} from "./storage";
