import { test, expect, APIRequestContext } from "@playwright/test";

/**
 * MCP Server Health Tests
 *
 * These tests verify the workspace-mcp server is:
 * 1. Running and healthy
 * 2. In OAuth 2.1 external provider mode
 * 3. Has expected Google Workspace tools available
 *
 * Prerequisites:
 * - workspace-mcp server running on http://localhost:8000
 * - Server started with: uv run main.py --transport streamable-http
 * - Environment variables set:
 *   - MCP_ENABLE_OAUTH21=true
 *   - EXTERNAL_OAUTH21_PROVIDER=true
 *   - WORKSPACE_MCP_STATELESS_MODE=true
 */

const MCP_SERVER_URL = "http://localhost:8000";

// MCP streamable-http requires Accept header for both JSON and SSE
const MCP_HEADERS = {
  "Content-Type": "application/json",
  Accept: "application/json, text/event-stream",
};

/**
 * Helper to initialize MCP session and get session ID
 * The streamable-http transport requires session management
 */
async function initializeMcpSession(
  request: APIRequestContext
): Promise<string> {
  const response = await request.post(`${MCP_SERVER_URL}/mcp`, {
    headers: MCP_HEADERS,
    data: {
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2024-11-05",
        clientInfo: { name: "playwright-test", version: "1.0.0" },
        capabilities: {},
      },
    },
  });

  const sessionId = response.headers()["mcp-session-id"];
  if (!sessionId) {
    throw new Error("Failed to get MCP session ID from initialize response");
  }
  return sessionId;
}

/**
 * Helper to parse SSE response and extract JSON data
 * MCP streamable-http returns responses as Server-Sent Events
 */
function parseSSEResponse(text: string): unknown {
  // SSE format: "event: message\ndata: {...json...}\n\n"
  const lines = text.split("\n");
  for (const line of lines) {
    if (line.startsWith("data: ")) {
      return JSON.parse(line.substring(6));
    }
  }
  // If no SSE format found, try parsing as plain JSON
  return JSON.parse(text);
}

/**
 * Helper to call tools/list with session
 */
async function getToolsList(
  request: APIRequestContext,
  sessionId: string
): Promise<{ tools: Array<{ name: string; description: string; inputSchema: unknown }> }> {
  const response = await request.post(`${MCP_SERVER_URL}/mcp`, {
    headers: {
      ...MCP_HEADERS,
      "Mcp-Session-Id": sessionId,
    },
    data: {
      jsonrpc: "2.0",
      id: 2,
      method: "tools/list",
    },
  });

  const text = await response.text();
  const body = parseSSEResponse(text) as {
    result: { tools: Array<{ name: string; description: string; inputSchema: unknown }> };
  };
  return body.result;
}

test.describe("MCP Server Health", () => {
  test("MCP server is running and healthy", async ({ request }) => {
    const response = await request.get(`${MCP_SERVER_URL}/health`);
    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.status).toBe("healthy");
    expect(body.service).toBe("workspace-mcp");
    expect(body.transport).toBe("streamable-http");
  });

  test("MCP server accepts initialize request and returns session ID", async ({
    request,
  }) => {
    const response = await request.post(`${MCP_SERVER_URL}/mcp`, {
      headers: MCP_HEADERS,
      data: {
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2024-11-05",
          clientInfo: { name: "playwright-test", version: "1.0.0" },
          capabilities: {},
        },
      },
    });

    expect(response.ok()).toBeTruthy();

    // Verify session ID is returned in headers
    const sessionId = response.headers()["mcp-session-id"];
    expect(sessionId).toBeDefined();
    expect(sessionId.length).toBeGreaterThan(0);

    // Verify response body contains server info
    const text = await response.text();
    const body = parseSSEResponse(text) as {
      result: { serverInfo: { name: string } };
    };
    expect(body.result).toBeDefined();
    expect(body.result.serverInfo.name).toBe("google_workspace");
  });

  test("MCP server responds to tools/list with session", async ({ request }) => {
    // Initialize session first
    const sessionId = await initializeMcpSession(request);

    // Now request tools list
    const result = await getToolsList(request, sessionId);

    expect(result.tools).toBeDefined();
    expect(Array.isArray(result.tools)).toBeTruthy();
    expect(result.tools.length).toBeGreaterThan(0);
  });

  test("MCP server has Gmail tools available", async ({ request }) => {
    const sessionId = await initializeMcpSession(request);
    const result = await getToolsList(request, sessionId);
    const toolNames = result.tools.map((t) => t.name);

    // Verify Gmail tools
    expect(toolNames).toContain("search_messages");
  });

  test("MCP server has Google Drive tools available", async ({ request }) => {
    const sessionId = await initializeMcpSession(request);
    const result = await getToolsList(request, sessionId);
    const toolNames = result.tools.map((t) => t.name);

    // Verify Drive tools
    expect(toolNames).toContain("list_drive_items");
  });

  test("MCP server has Calendar tools available", async ({ request }) => {
    const sessionId = await initializeMcpSession(request);
    const result = await getToolsList(request, sessionId);
    const toolNames = result.tools.map((t) => t.name);

    // Verify Calendar tools
    expect(toolNames).toContain("list_calendars");
    expect(toolNames).toContain("get_events");
  });

  test("MCP server returns tool schemas with descriptions", async ({
    request,
  }) => {
    const sessionId = await initializeMcpSession(request);
    const result = await getToolsList(request, sessionId);

    // Verify at least one tool has proper structure
    const sampleTool = result.tools.find((t) => t.name === "search_messages");
    expect(sampleTool).toBeDefined();
    expect(sampleTool!.description).toBeDefined();
    expect(typeof sampleTool!.description).toBe("string");
    expect(sampleTool!.inputSchema).toBeDefined();
  });
});
