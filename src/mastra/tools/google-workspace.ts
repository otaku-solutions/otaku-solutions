/**
 * Google Workspace Tools for Mastra
 *
 * These tools use the user's OAuth token to interact with Google APIs
 * directly - no MCP server needed.
 */

import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { google } from "googleapis";

/**
 * Create an OAuth2 client with the user's access token
 */
function createOAuth2Client(accessToken: string) {
  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({ access_token: accessToken });
  return oauth2Client;
}

/**
 * Gmail: Search emails
 */
export const searchEmails = createTool({
  id: "gmail_search",
  description: "Search for emails in Gmail using a query string. Returns a list of matching emails with subject, from, date, and snippet.",
  inputSchema: z.object({
    accessToken: z.string().describe("User's OAuth access token"),
    query: z.string().describe("Gmail search query (e.g., 'from:someone@example.com', 'is:unread', 'subject:meeting')"),
    maxResults: z.number().optional().default(10).describe("Maximum number of results to return (default: 10)"),
  }),
  outputSchema: z.object({
    emails: z.array(z.object({
      id: z.string(),
      threadId: z.string(),
      subject: z.string(),
      from: z.string(),
      date: z.string(),
      snippet: z.string(),
    })),
    totalResults: z.number(),
  }),
  execute: async ({ context }) => {
    const { accessToken, query, maxResults } = context;

    const auth = createOAuth2Client(accessToken);
    const gmail = google.gmail({ version: "v1", auth });

    // Search for messages
    const listResponse = await gmail.users.messages.list({
      userId: "me",
      q: query,
      maxResults: maxResults || 10,
    });

    const messages = listResponse.data.messages || [];

    // Get details for each message
    const emails = await Promise.all(
      messages.slice(0, maxResults || 10).map(async (msg) => {
        const detail = await gmail.users.messages.get({
          userId: "me",
          id: msg.id!,
          format: "metadata",
          metadataHeaders: ["Subject", "From", "Date"],
        });

        const headers = detail.data.payload?.headers || [];
        const getHeader = (name: string) =>
          headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value || "";

        return {
          id: msg.id!,
          threadId: msg.threadId!,
          subject: getHeader("Subject"),
          from: getHeader("From"),
          date: getHeader("Date"),
          snippet: detail.data.snippet || "",
        };
      })
    );

    return {
      emails,
      totalResults: listResponse.data.resultSizeEstimate || emails.length,
    };
  },
});

/**
 * Gmail: Get email content
 */
export const getEmail = createTool({
  id: "gmail_get",
  description: "Get the full content of a specific email by ID. Returns the email body, headers, and attachments info.",
  inputSchema: z.object({
    accessToken: z.string().describe("User's OAuth access token"),
    messageId: z.string().describe("The ID of the email message to retrieve"),
  }),
  outputSchema: z.object({
    id: z.string(),
    threadId: z.string(),
    subject: z.string(),
    from: z.string(),
    to: z.string(),
    date: z.string(),
    body: z.string(),
    attachments: z.array(z.object({
      filename: z.string(),
      mimeType: z.string(),
      size: z.number(),
    })),
  }),
  execute: async ({ context }) => {
    const { accessToken, messageId } = context;

    const auth = createOAuth2Client(accessToken);
    const gmail = google.gmail({ version: "v1", auth });

    const response = await gmail.users.messages.get({
      userId: "me",
      id: messageId,
      format: "full",
    });

    const headers = response.data.payload?.headers || [];
    const getHeader = (name: string) =>
      headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value || "";

    // Extract body
    let body = "";
    const payload = response.data.payload;

    if (payload?.body?.data) {
      body = Buffer.from(payload.body.data, "base64").toString("utf-8");
    } else if (payload?.parts) {
      const textPart = payload.parts.find(
        (p) => p.mimeType === "text/plain" || p.mimeType === "text/html"
      );
      if (textPart?.body?.data) {
        body = Buffer.from(textPart.body.data, "base64").toString("utf-8");
      }
    }

    // Extract attachments info
    const attachments = (payload?.parts || [])
      .filter((p) => p.filename && p.body?.attachmentId)
      .map((p) => ({
        filename: p.filename || "",
        mimeType: p.mimeType || "",
        size: p.body?.size || 0,
      }));

    return {
      id: response.data.id!,
      threadId: response.data.threadId!,
      subject: getHeader("Subject"),
      from: getHeader("From"),
      to: getHeader("To"),
      date: getHeader("Date"),
      body,
      attachments,
    };
  },
});

/**
 * Calendar: List events
 */
export const listCalendarEvents = createTool({
  id: "calendar_list_events",
  description: "List upcoming calendar events. Returns events from the user's primary calendar.",
  inputSchema: z.object({
    accessToken: z.string().describe("User's OAuth access token"),
    timeMin: z.string().optional().describe("Start time for event search in ISO format (default: now)"),
    timeMax: z.string().optional().describe("End time for event search in ISO format (default: 1 week from now)"),
    maxResults: z.number().optional().default(10).describe("Maximum number of events to return (default: 10)"),
  }),
  outputSchema: z.object({
    events: z.array(z.object({
      id: z.string(),
      summary: z.string(),
      description: z.string().nullable(),
      start: z.string(),
      end: z.string(),
      location: z.string().nullable(),
      attendees: z.array(z.string()),
      status: z.string(),
    })),
  }),
  execute: async ({ context }) => {
    const { accessToken, timeMin, timeMax, maxResults } = context;

    const auth = createOAuth2Client(accessToken);
    const calendar = google.calendar({ version: "v3", auth });

    const now = new Date();
    const oneWeekLater = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

    const response = await calendar.events.list({
      calendarId: "primary",
      timeMin: timeMin || now.toISOString(),
      timeMax: timeMax || oneWeekLater.toISOString(),
      maxResults: maxResults || 10,
      singleEvents: true,
      orderBy: "startTime",
    });

    const events = (response.data.items || []).map((event) => ({
      id: event.id!,
      summary: event.summary || "(No title)",
      description: event.description || null,
      start: event.start?.dateTime || event.start?.date || "",
      end: event.end?.dateTime || event.end?.date || "",
      location: event.location || null,
      attendees: (event.attendees || []).map((a) => a.email || ""),
      status: event.status || "confirmed",
    }));

    return { events };
  },
});

/**
 * Drive: Search files
 */
export const searchDriveFiles = createTool({
  id: "drive_search",
  description: "Search for files in Google Drive. Returns matching files with name, type, and last modified date.",
  inputSchema: z.object({
    accessToken: z.string().describe("User's OAuth access token"),
    query: z.string().describe("Search query for file name or content"),
    maxResults: z.number().optional().default(10).describe("Maximum number of results (default: 10)"),
  }),
  outputSchema: z.object({
    files: z.array(z.object({
      id: z.string(),
      name: z.string(),
      mimeType: z.string(),
      webViewLink: z.string().nullable(),
      modifiedTime: z.string(),
      size: z.string().nullable(),
    })),
  }),
  execute: async ({ context }) => {
    const { accessToken, query, maxResults } = context;

    const auth = createOAuth2Client(accessToken);
    const drive = google.drive({ version: "v3", auth });

    const response = await drive.files.list({
      q: `name contains '${query.replace(/'/g, "\\'")}'`,
      pageSize: maxResults || 10,
      fields: "files(id, name, mimeType, webViewLink, modifiedTime, size)",
    });

    const files = (response.data.files || []).map((file) => ({
      id: file.id!,
      name: file.name!,
      mimeType: file.mimeType!,
      webViewLink: file.webViewLink || null,
      modifiedTime: file.modifiedTime || "",
      size: file.size || null,
    }));

    return { files };
  },
});

/**
 * Docs: Get document content
 */
export const getDocContent = createTool({
  id: "docs_get_content",
  description: "Get the text content of a Google Doc by ID.",
  inputSchema: z.object({
    accessToken: z.string().describe("User's OAuth access token"),
    documentId: z.string().describe("The ID of the Google Doc"),
  }),
  outputSchema: z.object({
    title: z.string(),
    content: z.string(),
  }),
  execute: async ({ context }) => {
    const { accessToken, documentId } = context;

    const auth = createOAuth2Client(accessToken);
    const docs = google.docs({ version: "v1", auth });

    const response = await docs.documents.get({
      documentId,
    });

    // Extract text content from the document
    let content = "";
    const body = response.data.body?.content || [];

    for (const element of body) {
      if (element.paragraph?.elements) {
        for (const textElement of element.paragraph.elements) {
          if (textElement.textRun?.content) {
            content += textElement.textRun.content;
          }
        }
      }
    }

    return {
      title: response.data.title || "",
      content,
    };
  },
});

/**
 * Export all Google Workspace tools as a collection
 */
export const googleWorkspaceTools = {
  searchEmails,
  getEmail,
  listCalendarEvents,
  searchDriveFiles,
  getDocContent,
};

export type GoogleWorkspaceTools = typeof googleWorkspaceTools;
