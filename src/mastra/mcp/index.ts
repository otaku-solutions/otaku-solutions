/**
 * MCP (Model Context Protocol) Client Exports
 *
 * This module exports MCP client factories and utilities for connecting
 * Mastra agents to external services via the Model Context Protocol.
 */

// Google Workspace MCP client
export {
  createGoogleWorkspaceMCP,
  getGoogleWorkspaceTools,
  disconnectGoogleWorkspaceMCP,
} from "./google-workspace";

// Firecrawl MCP client
export {
  createFirecrawlMCP,
  getFirecrawlTools,
  disconnectFirecrawlMCP,
  getFirecrawlToolConfirmation,
  isFirecrawlConfigured,
  getFirecrawlApiKey,
  FIRECRAWL_SERVER_ID,
  FIRECRAWL_TOOLS,
  FIRECRAWL_TOOL_METADATA,
  type FirecrawlMCPConfig,
} from "./firecrawl";

// MCP Registry for managing multiple servers
export {
  MCPRegistry,
  createMCPRegistry,
  type MCPServerType,
  type MCPServerStatus,
  type MCPServerInfo,
  type MCPRegistryConfig,
} from "./mcp-registry";

// Re-export MCPClient type for convenience
export type { MCPClient } from "@mastra/mcp";
