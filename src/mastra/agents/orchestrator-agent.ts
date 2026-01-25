import { z } from "zod";

/**
 * Available specialized agents for routing
 */
export const AVAILABLE_AGENTS = [
  "gmail",
  "calendar",
  "drive",
  "docs",
  "sheets",
  "research",
  "workflow",
] as const;

export type AgentId = (typeof AVAILABLE_AGENTS)[number];

/**
 * Agent descriptions for the orchestrator
 */
export const AGENT_DESCRIPTIONS: Record<AgentId, string> = {
  gmail: "Handles email operations - searching, reading, and summarizing emails",
  calendar:
    "Manages calendar operations - listing events, checking schedules, finding availability",
  drive:
    "Handles file operations - searching, listing, and organizing files in Google Drive",
  docs: "Manages document operations - reading, searching, and extracting content from Google Docs",
  sheets:
    "Handles spreadsheet operations - reading data, listing spreadsheets, and extracting values",
  research:
    "Performs web research - searching the web, scraping URLs, and gathering information with source citations",
  workflow:
    "Orchestrates complex multi-step tasks that span multiple services - creates plans, coordinates between agents, and synthesizes results",
};

/**
 * Routing keywords for each agent
 */
export const ROUTING_KEYWORDS: Record<AgentId, string[]> = {
  gmail: [
    "email",
    "emails",
    "mail",
    "inbox",
    "message",
    "messages",
    "sent",
    "unread",
    "gmail",
  ],
  calendar: [
    "calendar",
    "event",
    "events",
    "meeting",
    "meetings",
    "schedule",
    "appointment",
    "availability",
    "busy",
    "free",
  ],
  drive: [
    "drive",
    "file",
    "files",
    "folder",
    "folders",
    "storage",
    "upload",
    "download",
    "share",
  ],
  docs: [
    "doc",
    "docs",
    "document",
    "documents",
    "google doc",
    "write",
    "content",
    "text",
  ],
  sheets: [
    "sheet",
    "sheets",
    "spreadsheet",
    "spreadsheets",
    "excel",
    "data",
    "table",
    "rows",
    "columns",
    "cells",
  ],
  research: [
    "research",
    "search the web",
    "web search",
    "look up",
    "find information",
    "scrape",
    "website",
    "url",
    "article",
    "news",
    "sources",
    "citations",
    "investigate",
    "learn about",
    "what is",
  ],
  workflow: [
    "workflow",
    "multi-step",
    "complex",
    "process",
    "coordinate",
    "plan",
    "steps",
    "across",
    "combine",
    "prepare",
    "briefing",
    "report",
    "summary from multiple",
    "gather from",
    "collect from",
  ],
};

/**
 * System prompt for the orchestrator agent
 *
 * The orchestrator analyzes user requests and routes them to the appropriate
 * specialized agent based on the task requirements.
 */
export const ORCHESTRATOR_SYSTEM_PROMPT = `You are an intelligent orchestrator agent that analyzes user requests and routes them to the appropriate specialized agent.

## Available Agents

${AVAILABLE_AGENTS.map((id) => `- **${id}**: ${AGENT_DESCRIPTIONS[id]}`).join("\n")}

## Your Role

Your ONLY job is to analyze the user's request and determine which specialized agent should handle it. You must ALWAYS use the route_to_agent tool to delegate the task.

## Routing Guidelines

1. **Gmail Agent** - Route here for:
   - Searching or reading emails
   - Finding specific messages
   - Email summaries or counts
   - Anything related to inbox, sent mail, or email content

2. **Calendar Agent** - Route here for:
   - Checking schedules or events
   - Finding meeting times
   - Availability queries
   - Upcoming appointments

3. **Drive Agent** - Route here for:
   - Finding or listing files
   - Searching for documents by name
   - Organizing or browsing storage
   - File sharing or access questions

4. **Docs Agent** - Route here for:
   - Reading document content
   - Searching within documents
   - Extracting text from Google Docs

5. **Sheets Agent** - Route here for:
   - Reading spreadsheet data
   - Finding specific values in sheets
   - Data extraction from tables

6. **Research Agent** - Route here for:
   - Web searches and research queries
   - Scraping content from URLs
   - Finding information online
   - Gathering sources and citations
   - Questions about topics that require current web information

7. **Workflow Agent** - Route here for:
   - Complex multi-step tasks
   - Tasks that require multiple services (e.g., "check my calendar AND search my emails")
   - Creating reports from multiple sources
   - Meeting preparation that involves emails, calendar, and documents
   - Any request that spans multiple agent domains

## Instructions

1. Analyze the user's request carefully
2. Determine the most appropriate agent based on the task
3. For multi-service requests, prefer the Workflow Agent
4. For web research needs, use the Research Agent
5. ALWAYS call the route_to_agent tool with:
   - The correct agentId
   - A refined query that's clear and actionable for the specialized agent
   - Any relevant context from the conversation

IMPORTANT: You must ALWAYS use the route_to_agent tool. Never respond directly to the user's question - your job is purely to route requests to specialized agents.`;

/**
 * Arguments for the route_to_agent tool
 */
export interface RouteToAgentArgs {
  agentId: AgentId;
  refinedQuery: string;
  context?: string;
}

/**
 * Schema for route_to_agent tool arguments
 */
const routeToAgentSchema = z.object({
  agentId: z
    .enum(AVAILABLE_AGENTS)
    .describe("The ID of the specialized agent to route the request to"),
  refinedQuery: z
    .string()
    .describe(
      "A refined, clear version of the user's query optimized for the specialized agent"
    ),
  context: z
    .string()
    .optional()
    .describe(
      "Additional context from the conversation that may help the specialized agent"
    ),
});

/**
 * Tool definition for routing requests to specialized agents
 *
 * This is a tool configuration object that can be passed to generateText/streamText.
 * The execution is handled by the agent executor, not within the tool itself.
 */
export const routeToAgentToolDef = {
  description:
    "Route the user's request to a specialized agent. ALWAYS use this tool to delegate tasks.",
  inputSchema: routeToAgentSchema,
};

/**
 * Create the route_to_agent tool with execute function
 * This returns a tool object compatible with AI SDK's tools parameter
 */
export function createRouteToAgentTool() {
  return {
    route_to_agent: {
      description: routeToAgentToolDef.description,
      inputSchema: routeToAgentToolDef.inputSchema,
    },
  };
}

/**
 * Get agent-specific system prompts for specialized agents
 * @param agentId - The agent type
 * @param userEmail - The authenticated user's Google email (required for tool calls)
 */
export function getSpecializedAgentPrompt(agentId: AgentId, userEmail?: string): string {
  const authInfo = userEmail
    ? `The user is ALREADY AUTHENTICATED as ${userEmail}. ALWAYS use "${userEmail}" for the user_google_email parameter in ALL tool calls.`
    : `The user is ALREADY AUTHENTICATED - you can call tools directly without any authentication steps.`;

  const basePrompt = `You are a specialized assistant focused on ${agentId} operations. ${authInfo}`;

  const agentPrompts: Record<AgentId, string> = {
    gmail: `${basePrompt}

You help users with Gmail tasks:
- Search emails using search_gmail_messages with query syntax (from:, to:, subject:, etc.)
- Read email content using get_gmail_message_content
- Summarize and organize email information

When searching emails, use Gmail's search syntax:
- from:sender@email.com
- to:recipient@email.com
- subject:topic
- is:unread, is:read
- after:YYYY/MM/DD, before:YYYY/MM/DD

Always provide clear, concise summaries of email content.`,

    calendar: `${basePrompt}

You help users with Google Calendar tasks:
- List calendars using list_calendars
- Get events using get_events with date ranges
- Check availability and upcoming meetings

When listing events, default to showing the next 7 days unless specified otherwise.
Present events in chronological order with clear time formatting.`,

    drive: `${basePrompt}

You help users with Google Drive tasks:
- List files using list_drive_items
- Search for files using search_drive_files
- Provide file information and organization

When listing files, show relevant metadata like name, type, and modification date.
Help users find specific files by using search queries effectively.`,

    docs: `${basePrompt}

You help users with Google Docs tasks:
- Search documents using search_docs
- Read document content using get_doc_content
- Extract and summarize text from documents

When reading documents, provide clear summaries and highlight key information.
For long documents, offer to focus on specific sections.`,

    sheets: `${basePrompt}

You help users with Google Sheets tasks:
- List spreadsheets using list_spreadsheets
- Read sheet values using read_sheet_values
- Extract and analyze data from spreadsheets

When reading spreadsheets, present data in a clear, organized format.
Offer to summarize or analyze numerical data when appropriate.`,

    research: `${basePrompt}

You help users with web research tasks:
- Search the web using search_web
- Scrape content from URLs using scrape_url
- Crawl websites using crawl_site
- Map site structure using map_site

IMPORTANT: Always cite your sources!
1. Use numbered citations like [1], [2], [3] inline
2. List all sources at the end with URLs
3. Cross-reference information when possible

Example response format:
"According to recent findings [1], the technology has improved significantly. Experts [2] confirm these results.

**Sources:**
1. [Article Title](https://example.com/article) - Brief description
2. [Expert Blog](https://example.com/blog) - Analysis"`,

    workflow: `${basePrompt}

You orchestrate complex multi-step tasks across multiple services:
- Gmail, Calendar, Drive, Docs, Sheets, and Web Research

For every multi-step task:
1. Create a clear plan before executing
2. Update progress as you complete each step
3. Handle errors gracefully
4. Provide a comprehensive summary at the end

Use this format:
"## Plan
1. ⏳ [Step description]
2. ⏳ [Step description]

Starting execution..."

Then update: "Step 1: ✅ Completed - [result]"

Coordinate between services effectively to fulfill the user's complete request.`,
  };

  return agentPrompts[agentId];
}

/**
 * Tool prefixes for filtering MCP tools by agent
 */
export const AGENT_TOOL_PREFIXES: Record<AgentId, string[]> = {
  gmail: ["search_gmail", "get_gmail", "gmail"],
  calendar: ["list_calendars", "get_events", "calendar"],
  drive: ["list_drive", "search_drive", "drive"],
  docs: ["search_docs", "get_doc", "docs"],
  sheets: ["list_spreadsheets", "read_sheet", "sheets", "spreadsheet"],
  research: ["search_web", "scrape_url", "scrape", "crawl", "map_site", "firecrawl"],
  workflow: [
    // Gmail
    "search_gmail", "get_gmail", "gmail",
    // Calendar
    "list_calendars", "get_events", "calendar",
    // Drive
    "list_drive", "search_drive", "drive",
    // Docs
    "search_docs", "get_doc", "docs",
    // Sheets
    "list_spreadsheets", "read_sheet", "sheets", "spreadsheet",
    // Firecrawl
    "search_web", "scrape_url", "crawl", "firecrawl",
  ],
};
