import { MCPClient } from "@mastra/mcp";

/**
 * Google Workspace MCP Client Factory
 *
 * Creates an MCP client configured to connect to the Google Workspace MCP server.
 * The client uses the user's OAuth access token for authentication.
 *
 * @param accessToken - The user's Google OAuth access token from the session
 * @param mcpServerUrl - Optional custom MCP server URL (defaults to env var or localhost)
 * @returns MCPClient instance configured for Google Workspace
 */
export function createGoogleWorkspaceMCP(
  accessToken: string,
  mcpServerUrl?: string
) {
  const serverUrl =
    mcpServerUrl ||
    process.env.GOOGLE_WORKSPACE_MCP_URL ||
    "http://localhost:8080/mcp";

  return new MCPClient({
    id: "google-workspace",
    servers: {
      workspace: {
        url: new URL(serverUrl),
        // For streamable-http transport POST requests
        requestInit: {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            Accept: "application/json, text/event-stream",
          },
        },
        // For SSE fallback authentication (when server switches to SSE mode)
        eventSourceInit: {
          fetch: (url: string | URL, init?: RequestInit) =>
            fetch(url, {
              ...init,
              headers: {
                ...init?.headers,
                Authorization: `Bearer ${accessToken}`,
                Accept: "application/json, text/event-stream",
              },
            }),
        },
      },
    },
  });
}

/**
 * Get tools from the Google Workspace MCP client
 *
 * Connects to the MCP server and retrieves available tools.
 * These tools can be passed to AI models for function calling.
 *
 * @param mcpClient - The MCPClient instance
 * @returns Promise resolving to the available tools
 */
export async function getGoogleWorkspaceTools(mcpClient: MCPClient) {
  try {
    const toolsets = await mcpClient.listToolsets();
    return toolsets;
  } catch (error) {
    console.error("Failed to get Google Workspace MCP tools:", error);
    throw error;
  }
}

/**
 * Disconnect the MCP client
 *
 * Properly closes the connection to the MCP server.
 *
 * @param mcpClient - The MCPClient instance to disconnect
 */
export async function disconnectGoogleWorkspaceMCP(mcpClient: MCPClient) {
  try {
    await mcpClient.disconnect();
  } catch (error) {
    console.error("Error disconnecting Google Workspace MCP:", error);
  }
}
