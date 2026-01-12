import { MCPClient } from "@mastra/mcp";

/**
 * Firecrawl MCP Server ID
 */
export const FIRECRAWL_SERVER_ID = "firecrawl";

/**
 * Firecrawl tool names for filtering and confirmation
 */
export const FIRECRAWL_TOOLS = {
  SCRAPE_URL: "scrape_url",
  CRAWL_SITE: "crawl_site",
  SEARCH_WEB: "search_web",
  MAP_SITE: "map_site",
} as const;

/**
 * Firecrawl tool metadata for confirmation UI
 */
export const FIRECRAWL_TOOL_METADATA = {
  [FIRECRAWL_TOOLS.SCRAPE_URL]: {
    displayName: "Scrape URL",
    description: "Extract content from a single webpage",
    category: "firecrawl",
    riskLevel: "medium" as const,
  },
  [FIRECRAWL_TOOLS.CRAWL_SITE]: {
    displayName: "Crawl Website",
    description: "Crawl multiple pages from a website",
    category: "firecrawl",
    riskLevel: "medium" as const,
  },
  [FIRECRAWL_TOOLS.SEARCH_WEB]: {
    displayName: "Search Web",
    description: "Search the web for information",
    category: "firecrawl",
    riskLevel: "low" as const,
  },
  [FIRECRAWL_TOOLS.MAP_SITE]: {
    displayName: "Map Site Structure",
    description: "Discover and map website structure",
    category: "firecrawl",
    riskLevel: "low" as const,
  },
};

/**
 * Configuration for Firecrawl MCP client
 */
export interface FirecrawlMCPConfig {
  /** Firecrawl API key */
  apiKey: string;
  /** Optional custom MCP server URL */
  serverUrl?: string;
}

/**
 * Create a Firecrawl MCP Client
 *
 * Creates an MCP client configured to connect to the Firecrawl MCP server.
 * Firecrawl provides web scraping, crawling, and search capabilities.
 *
 * @param config - Firecrawl configuration including API key
 * @returns MCPClient instance configured for Firecrawl
 */
export function createFirecrawlMCP(config: FirecrawlMCPConfig) {
  const serverUrl =
    config.serverUrl ||
    process.env.FIRECRAWL_MCP_URL ||
    "https://mcp.firecrawl.dev";

  return new MCPClient({
    id: FIRECRAWL_SERVER_ID,
    servers: {
      firecrawl: {
        url: new URL(serverUrl),
        requestInit: {
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            Accept: "application/json, text/event-stream",
          },
        },
        eventSourceInit: {
          fetch: (url: string | URL, init?: RequestInit) =>
            fetch(url, {
              ...init,
              headers: {
                ...init?.headers,
                Authorization: `Bearer ${config.apiKey}`,
                Accept: "application/json, text/event-stream",
              },
            }),
        },
      },
    },
  });
}

/**
 * Get tools from the Firecrawl MCP client
 *
 * Connects to the MCP server and retrieves available tools.
 * These tools can be passed to AI models for function calling.
 *
 * @param mcpClient - The MCPClient instance
 * @returns Promise resolving to the available tools
 */
export async function getFirecrawlTools(mcpClient: MCPClient) {
  try {
    const toolsets = await mcpClient.listToolsets();
    return toolsets;
  } catch (error) {
    console.error("Failed to get Firecrawl MCP tools:", error);
    throw error;
  }
}

/**
 * Disconnect the Firecrawl MCP client
 *
 * Properly closes the connection to the MCP server.
 *
 * @param mcpClient - The MCPClient instance to disconnect
 */
export async function disconnectFirecrawlMCP(mcpClient: MCPClient) {
  try {
    await mcpClient.disconnect();
  } catch (error) {
    console.error("Error disconnecting Firecrawl MCP:", error);
  }
}

/**
 * Check if a tool requires confirmation based on Firecrawl tool metadata
 *
 * @param toolName - The name of the tool
 * @returns Tool metadata if confirmation is required, null otherwise
 */
export function getFirecrawlToolConfirmation(toolName: string) {
  const metadata =
    FIRECRAWL_TOOL_METADATA[toolName as keyof typeof FIRECRAWL_TOOL_METADATA];
  return metadata || null;
}

/**
 * Check if Firecrawl is configured (API key available)
 */
export function isFirecrawlConfigured(): boolean {
  return !!process.env.FIRECRAWL_API_KEY;
}

/**
 * Get the Firecrawl API key from environment
 */
export function getFirecrawlApiKey(): string | undefined {
  return process.env.FIRECRAWL_API_KEY;
}
