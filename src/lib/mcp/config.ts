import { tool } from "ai";
import { z } from "zod";

// MCP Server types
export type MCPServerType = "gmail" | "calendar" | "drive" | "docs" | "youtube";

// MCP Server configuration
export interface MCPServerConfig {
  id: MCPServerType;
  name: string;
  description: string;
  icon: string;
  scopes: string[];
}

// Available MCP servers (matching auth.config.ts scopes)
export const MCP_SERVERS: Record<MCPServerType, MCPServerConfig> = {
  gmail: {
    id: "gmail",
    name: "Gmail",
    description: "Read and search emails",
    icon: "mail",
    scopes: ["https://www.googleapis.com/auth/gmail.readonly"],
  },
  calendar: {
    id: "calendar",
    name: "Google Calendar",
    description: "View events and availability",
    icon: "calendar",
    scopes: ["https://www.googleapis.com/auth/calendar"],
  },
  drive: {
    id: "drive",
    name: "Google Drive",
    description: "Search and access files",
    icon: "folder",
    scopes: ["https://www.googleapis.com/auth/drive.readonly"],
  },
  docs: {
    id: "docs",
    name: "Google Docs",
    description: "Read document contents",
    icon: "file-text",
    scopes: ["https://www.googleapis.com/auth/documents.readonly"],
  },
  youtube: {
    id: "youtube",
    name: "YouTube",
    description: "Access YouTube data",
    icon: "youtube",
    scopes: ["https://www.googleapis.com/auth/youtube.readonly"],
  },
};

// Schema definitions for tools
const searchEmailsSchema = z.object({
  query: z.string().describe("Search query (e.g., 'from:someone@example.com', 'subject:meeting', 'is:unread')"),
  maxResults: z.number().optional().default(10).describe("Maximum number of results to return"),
});

const getEmailSchema = z.object({
  messageId: z.string().describe("The ID of the email message"),
});

const listCalendarEventsSchema = z.object({
  maxResults: z.number().optional().default(10).describe("Maximum number of events to return"),
  timeMin: z.string().optional().describe("Start time in ISO format (defaults to now)"),
  timeMax: z.string().optional().describe("End time in ISO format"),
});

const searchDriveFilesSchema = z.object({
  query: z.string().describe("Search query (e.g., 'name contains report', 'mimeType = application/pdf')"),
  maxResults: z.number().optional().default(10).describe("Maximum number of results"),
});

const getFileContentSchema = z.object({
  fileId: z.string().describe("The ID of the file"),
});

// Create Google Workspace tools using the access token
export function createGoogleWorkspaceTools(accessToken: string) {
  return {
    searchEmails: tool({
      description: "Search Gmail for emails matching a query",
      inputSchema: searchEmailsSchema,
      execute: async (input: z.infer<typeof searchEmailsSchema>) => {
        const { query, maxResults } = input;
        try {
          const response = await fetch(
            `https://gmail.googleapis.com/gmail/v1/users/me/messages?q=${encodeURIComponent(query)}&maxResults=${maxResults || 10}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error(`Gmail API error: ${response.statusText}`);
          }

          const data = await response.json();
          return { messages: data.messages || [], resultSizeEstimate: data.resultSizeEstimate };
        } catch (error) {
          return { error: error instanceof Error ? error.message : "Failed to search emails" };
        }
      },
    }),

    getEmail: tool({
      description: "Get a specific email by ID",
      inputSchema: getEmailSchema,
      execute: async (input: z.infer<typeof getEmailSchema>) => {
        const { messageId } = input;
        try {
          const response = await fetch(
            `https://gmail.googleapis.com/gmail/v1/users/me/messages/${messageId}?format=full`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error(`Gmail API error: ${response.statusText}`);
          }

          const data = await response.json();

          // Extract relevant parts
          const headers = data.payload?.headers || [];
          const getHeader = (name: string) => headers.find((h: { name: string; value: string }) => h.name.toLowerCase() === name.toLowerCase())?.value;

          return {
            id: data.id,
            threadId: data.threadId,
            subject: getHeader("Subject"),
            from: getHeader("From"),
            to: getHeader("To"),
            date: getHeader("Date"),
            snippet: data.snippet,
          };
        } catch (error) {
          return { error: error instanceof Error ? error.message : "Failed to get email" };
        }
      },
    }),

    listCalendarEvents: tool({
      description: "List upcoming calendar events",
      inputSchema: listCalendarEventsSchema,
      execute: async (input: z.infer<typeof listCalendarEventsSchema>) => {
        const { maxResults, timeMin, timeMax } = input;
        try {
          const now = new Date().toISOString();
          const params = new URLSearchParams({
            maxResults: String(maxResults || 10),
            timeMin: timeMin || now,
            singleEvents: "true",
            orderBy: "startTime",
          });

          if (timeMax) {
            params.append("timeMax", timeMax);
          }

          const response = await fetch(
            `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error(`Calendar API error: ${response.statusText}`);
          }

          const data = await response.json();
          return {
            events: (data.items || []).map((event: Record<string, unknown>) => ({
              id: event.id,
              summary: event.summary,
              description: event.description,
              start: event.start,
              end: event.end,
              location: event.location,
              attendees: event.attendees,
            })),
          };
        } catch (error) {
          return { error: error instanceof Error ? error.message : "Failed to list calendar events" };
        }
      },
    }),

    searchDriveFiles: tool({
      description: "Search Google Drive for files",
      inputSchema: searchDriveFilesSchema,
      execute: async (input: z.infer<typeof searchDriveFilesSchema>) => {
        const { query, maxResults } = input;
        try {
          const response = await fetch(
            `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(query)}&pageSize=${maxResults || 10}&fields=files(id,name,mimeType,createdTime,modifiedTime,size,webViewLink)`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!response.ok) {
            throw new Error(`Drive API error: ${response.statusText}`);
          }

          const data = await response.json();
          return { files: data.files || [] };
        } catch (error) {
          return { error: error instanceof Error ? error.message : "Failed to search Drive files" };
        }
      },
    }),

    getFileContent: tool({
      description: "Get the content of a Google Doc or text file",
      inputSchema: getFileContentSchema,
      execute: async (input: z.infer<typeof getFileContentSchema>) => {
        const { fileId } = input;
        try {
          // First, get file metadata to check type
          const metaResponse = await fetch(
            `https://www.googleapis.com/drive/v3/files/${fileId}?fields=id,name,mimeType`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!metaResponse.ok) {
            throw new Error(`Drive API error: ${metaResponse.statusText}`);
          }

          const metadata = await metaResponse.json();

          // For Google Docs, use the Docs API
          if (metadata.mimeType === "application/vnd.google-apps.document") {
            const docsResponse = await fetch(
              `https://docs.googleapis.com/v1/documents/${fileId}`,
              {
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              }
            );

            if (!docsResponse.ok) {
              throw new Error(`Docs API error: ${docsResponse.statusText}`);
            }

            const doc = await docsResponse.json();
            return {
              id: doc.documentId,
              title: doc.title,
              content: extractTextFromDoc(doc),
            };
          }

          // For other files, try to export as text
          const exportResponse = await fetch(
            `https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );

          if (!exportResponse.ok) {
            throw new Error(`Drive API error: ${exportResponse.statusText}`);
          }

          const content = await exportResponse.text();
          return {
            id: fileId,
            name: metadata.name,
            mimeType: metadata.mimeType,
            content: content.slice(0, 10000), // Limit content size
          };
        } catch (error) {
          return { error: error instanceof Error ? error.message : "Failed to get file content" };
        }
      },
    }),
  };
}

// Helper to extract text from Google Doc structure
function extractTextFromDoc(doc: Record<string, unknown>): string {
  const body = doc.body as Record<string, unknown> | undefined;
  if (!body || !body.content) return "";

  const content = body.content as Array<Record<string, unknown>>;
  let text = "";

  for (const element of content) {
    if (element.paragraph) {
      const paragraph = element.paragraph as Record<string, unknown>;
      const elements = paragraph.elements as Array<Record<string, unknown>> | undefined;
      if (elements) {
        for (const el of elements) {
          const textRun = el.textRun as Record<string, unknown> | undefined;
          if (textRun?.content) {
            text += textRun.content;
          }
        }
      }
    }
  }

  return text;
}

// Tool call result type
export interface ToolCallResult {
  toolName: string;
  toolCallId: string;
  args: Record<string, unknown>;
  result: unknown;
  timestamp: Date;
}

// Track tool calls for analytics
export function createToolCallTracker() {
  const toolCalls: ToolCallResult[] = [];

  return {
    track(call: ToolCallResult) {
      toolCalls.push(call);
    },
    getCalls() {
      return toolCalls;
    },
    getCount() {
      return toolCalls.length;
    },
    clear() {
      toolCalls.length = 0;
    },
  };
}

// Validate MCP server selection
export function validateMCPServers(servers: string[]): MCPServerType[] {
  const validServers: MCPServerType[] = [];

  for (const server of servers) {
    if (server in MCP_SERVERS) {
      validServers.push(server as MCPServerType);
    }
  }

  return validServers;
}

// Get all required scopes for selected servers
export function getRequiredScopes(servers: MCPServerType[]): string[] {
  const scopes = new Set<string>();

  for (const server of servers) {
    const config = MCP_SERVERS[server];
    if (config) {
      config.scopes.forEach((scope) => scopes.add(scope));
    }
  }

  return Array.from(scopes);
}
