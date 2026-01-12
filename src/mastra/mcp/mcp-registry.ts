import { MCPClient } from "@mastra/mcp";
import {
  createGoogleWorkspaceMCP,
  getGoogleWorkspaceTools,
  disconnectGoogleWorkspaceMCP,
} from "./google-workspace";
import {
  createFirecrawlMCP,
  getFirecrawlTools,
  disconnectFirecrawlMCP,
  isFirecrawlConfigured,
  getFirecrawlApiKey,
  FIRECRAWL_SERVER_ID,
} from "./firecrawl";

/**
 * Supported MCP server types
 */
export type MCPServerType = "google-workspace" | "firecrawl";

/**
 * MCP Server status
 */
export type MCPServerStatus = "disconnected" | "connecting" | "connected" | "error";

/**
 * MCP Server registration info
 */
export interface MCPServerInfo {
  id: MCPServerType;
  name: string;
  description: string;
  status: MCPServerStatus;
  client: MCPClient | null;
  tools: Record<string, unknown>;
  error?: string;
}

/**
 * Configuration for initializing MCP servers
 */
export interface MCPRegistryConfig {
  /** Google OAuth access token (required for Google Workspace) */
  googleAccessToken?: string;
  /** Google Workspace MCP server URL */
  googleMcpUrl?: string;
  /** Firecrawl API key (optional, falls back to env var) */
  firecrawlApiKey?: string;
  /** Firecrawl MCP server URL */
  firecrawlMcpUrl?: string;
  /** Which servers to connect to */
  enabledServers?: MCPServerType[];
}

/**
 * MCP Registry - Manages multiple MCP server connections
 *
 * The registry:
 * 1. Tracks all available MCP servers and their status
 * 2. Provides unified access to tools across all servers
 * 3. Handles connection lifecycle for multiple servers
 */
export class MCPRegistry {
  private servers: Map<MCPServerType, MCPServerInfo> = new Map();
  private config: MCPRegistryConfig;

  constructor(config: MCPRegistryConfig) {
    this.config = config;
    this.initializeServerInfo();
  }

  /**
   * Initialize server info with disconnected status
   */
  private initializeServerInfo(): void {
    // Google Workspace
    this.servers.set("google-workspace", {
      id: "google-workspace",
      name: "Google Workspace",
      description: "Access Gmail, Calendar, Drive, and Docs",
      status: "disconnected",
      client: null,
      tools: {},
    });

    // Firecrawl
    this.servers.set("firecrawl", {
      id: "firecrawl",
      name: "Firecrawl",
      description: "Web scraping, crawling, and search",
      status: "disconnected",
      client: null,
      tools: {},
    });
  }

  /**
   * Connect to specified MCP servers
   */
  async connect(serverTypes?: MCPServerType[]): Promise<void> {
    const serversToConnect =
      serverTypes || this.config.enabledServers || ["google-workspace"];

    const connectPromises = serversToConnect.map((serverType) =>
      this.connectServer(serverType)
    );

    await Promise.allSettled(connectPromises);
  }

  /**
   * Connect to a specific MCP server
   */
  private async connectServer(serverType: MCPServerType): Promise<void> {
    const serverInfo = this.servers.get(serverType);
    if (!serverInfo) {
      console.warn(`Unknown MCP server type: ${serverType}`);
      return;
    }

    serverInfo.status = "connecting";

    try {
      switch (serverType) {
        case "google-workspace":
          await this.connectGoogleWorkspace(serverInfo);
          break;
        case "firecrawl":
          await this.connectFirecrawl(serverInfo);
          break;
      }

      serverInfo.status = "connected";
      console.log(
        `Connected to ${serverInfo.name} MCP with ${Object.keys(serverInfo.tools).length} tools`
      );
    } catch (error) {
      serverInfo.status = "error";
      serverInfo.error =
        error instanceof Error ? error.message : "Unknown error";
      console.error(`Failed to connect to ${serverInfo.name} MCP:`, error);
    }
  }

  /**
   * Connect to Google Workspace MCP
   */
  private async connectGoogleWorkspace(serverInfo: MCPServerInfo): Promise<void> {
    if (!this.config.googleAccessToken) {
      throw new Error("Google access token is required");
    }

    const client = createGoogleWorkspaceMCP(
      this.config.googleAccessToken,
      this.config.googleMcpUrl
    );

    const toolsets = await getGoogleWorkspaceTools(client);

    serverInfo.client = client;
    serverInfo.tools = this.flattenToolsets(toolsets);
  }

  /**
   * Connect to Firecrawl MCP
   */
  private async connectFirecrawl(serverInfo: MCPServerInfo): Promise<void> {
    const apiKey = this.config.firecrawlApiKey || getFirecrawlApiKey();

    if (!apiKey) {
      throw new Error("Firecrawl API key is required");
    }

    const client = createFirecrawlMCP({
      apiKey,
      serverUrl: this.config.firecrawlMcpUrl,
    });

    const toolsets = await getFirecrawlTools(client);

    serverInfo.client = client;
    serverInfo.tools = this.flattenToolsets(toolsets);
  }

  /**
   * Flatten toolsets into a single tools object
   */
  private flattenToolsets(
    toolsets: Record<string, Record<string, unknown>>
  ): Record<string, unknown> {
    const tools: Record<string, unknown> = {};

    for (const [, serverTools] of Object.entries(toolsets)) {
      Object.assign(tools, serverTools);
    }

    return tools;
  }

  /**
   * Disconnect from all MCP servers
   */
  async disconnect(): Promise<void> {
    const disconnectPromises = Array.from(this.servers.values()).map(
      async (serverInfo) => {
        if (serverInfo.client) {
          try {
            switch (serverInfo.id) {
              case "google-workspace":
                await disconnectGoogleWorkspaceMCP(serverInfo.client);
                break;
              case "firecrawl":
                await disconnectFirecrawlMCP(serverInfo.client);
                break;
            }
          } catch (error) {
            console.error(`Error disconnecting ${serverInfo.name}:`, error);
          }
          serverInfo.client = null;
          serverInfo.tools = {};
          serverInfo.status = "disconnected";
        }
      }
    );

    await Promise.allSettled(disconnectPromises);
  }

  /**
   * Disconnect from a specific MCP server
   */
  async disconnectServer(serverType: MCPServerType): Promise<void> {
    const serverInfo = this.servers.get(serverType);
    if (!serverInfo || !serverInfo.client) {
      return;
    }

    try {
      switch (serverType) {
        case "google-workspace":
          await disconnectGoogleWorkspaceMCP(serverInfo.client);
          break;
        case "firecrawl":
          await disconnectFirecrawlMCP(serverInfo.client);
          break;
      }
    } catch (error) {
      console.error(`Error disconnecting ${serverInfo.name}:`, error);
    }

    serverInfo.client = null;
    serverInfo.tools = {};
    serverInfo.status = "disconnected";
  }

  /**
   * Get all available tools across all connected servers
   */
  getAllTools(): Record<string, unknown> {
    const allTools: Record<string, unknown> = {};

    for (const serverInfo of this.servers.values()) {
      if (serverInfo.status === "connected") {
        Object.assign(allTools, serverInfo.tools);
      }
    }

    return allTools;
  }

  /**
   * Get tools from a specific server
   */
  getServerTools(serverType: MCPServerType): Record<string, unknown> {
    const serverInfo = this.servers.get(serverType);
    return serverInfo?.tools || {};
  }

  /**
   * Get tools filtered by prefixes (for agent-specific tools)
   */
  getToolsByPrefixes(prefixes: string[]): Record<string, unknown> {
    const filteredTools: Record<string, unknown> = {};
    const allTools = this.getAllTools();

    for (const [toolName, tool] of Object.entries(allTools)) {
      const matches = prefixes.some(
        (prefix) =>
          toolName.toLowerCase().includes(prefix.toLowerCase()) ||
          toolName.toLowerCase().startsWith(prefix.toLowerCase())
      );

      if (matches) {
        filteredTools[toolName] = tool;
      }
    }

    return filteredTools;
  }

  /**
   * Get status of all servers
   */
  getServerStatuses(): Map<MCPServerType, MCPServerInfo> {
    return new Map(this.servers);
  }

  /**
   * Get status of a specific server
   */
  getServerStatus(serverType: MCPServerType): MCPServerInfo | undefined {
    return this.servers.get(serverType);
  }

  /**
   * Check if a specific server is connected
   */
  isConnected(serverType: MCPServerType): boolean {
    const serverInfo = this.servers.get(serverType);
    return serverInfo?.status === "connected";
  }

  /**
   * Check if Firecrawl is available (configured)
   */
  isFirecrawlAvailable(): boolean {
    return isFirecrawlConfigured();
  }

  /**
   * Get connected server IDs
   */
  getConnectedServers(): MCPServerType[] {
    return Array.from(this.servers.entries())
      .filter(([, info]) => info.status === "connected")
      .map(([id]) => id);
  }

  /**
   * Find which server provides a specific tool
   */
  getToolProvider(toolName: string): MCPServerType | null {
    for (const [serverType, serverInfo] of this.servers.entries()) {
      if (toolName in serverInfo.tools) {
        return serverType;
      }
    }
    return null;
  }
}

/**
 * Factory function to create and connect an MCP Registry
 */
export async function createMCPRegistry(
  config: MCPRegistryConfig
): Promise<MCPRegistry> {
  const registry = new MCPRegistry(config);
  await registry.connect();
  return registry;
}

/**
 * Export utility types
 */
export { FIRECRAWL_SERVER_ID };
