/**
 * Email Summary Workflow
 *
 * A Mastra workflow that searches emails and generates an AI summary.
 * Uses MCP tools to search Gmail and an AI agent to summarize results.
 */

import { createWorkflow, createStep } from "@mastra/core/workflows";
import { z } from "zod";
import { generateText } from "ai";
import { getModel, type LLMProvider } from "../agents/playground-agent";

// Runtime context type for this workflow
export interface EmailWorkflowContext {
  toolsets: Record<
    string,
    Record<string, { execute: (args: Record<string, unknown>) => Promise<unknown> }>
  >;
  llmProvider: LLMProvider;
  userId: string;
}

// Email schema for workflow
const emailSchema = z.object({
  id: z.string(),
  subject: z.string(),
  from: z.string(),
  snippet: z.string(),
  date: z.string(),
});

// Step 1: Search emails using MCP tools
const searchEmailsStep = createStep({
  id: "search-emails",
  description: "Search Gmail for emails matching the query using MCP tools",
  inputSchema: z.object({
    query: z.string().describe("Email search query"),
    maxResults: z.number().optional().default(5),
  }),
  outputSchema: z.object({
    emails: z.array(emailSchema),
    totalCount: z.number(),
    searchQuery: z.string(),
  }),
  execute: async ({ inputData, requestContext }) => {
    const { query, maxResults = 5 } = inputData;

    // Get MCP toolsets from request context
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ctx = requestContext as any;
    const toolsets = ctx?.get?.("toolsets") as Record<
      string,
      Record<string, { execute: (args: Record<string, unknown>) => Promise<unknown> }>
    > | undefined;

    if (!toolsets) {
      // Return empty results if no MCP tools available
      console.warn("No MCP toolsets available in runtime context");
      return {
        emails: [],
        totalCount: 0,
        searchQuery: query,
      };
    }

    try {
      // Find the Gmail search tool in toolsets
      let searchTool: { execute: (args: Record<string, unknown>) => Promise<unknown> } | null = null;

      for (const serverTools of Object.values(toolsets)) {
        // Look for Gmail search tool (common names: search_emails, gmail_search, searchEmails)
        const toolNames = Object.keys(serverTools);
        const searchToolName = toolNames.find(
          (name) =>
            name.toLowerCase().includes("search") &&
            (name.toLowerCase().includes("email") ||
              name.toLowerCase().includes("gmail") ||
              name.toLowerCase().includes("mail"))
        );

        if (searchToolName) {
          searchTool = serverTools[searchToolName];
          break;
        }
      }

      if (!searchTool) {
        console.warn("Gmail search tool not found in MCP toolsets");
        return {
          emails: [],
          totalCount: 0,
          searchQuery: query,
        };
      }

      // Execute the search tool
      const searchResult = (await searchTool.execute({
        query,
        maxResults,
      })) as {
        messages?: Array<{
          id: string;
          subject?: string;
          from?: string;
          snippet?: string;
          date?: string;
          internalDate?: string;
        }>;
      };

      // Parse and format the results
      const emails = (searchResult?.messages || []).map((msg) => ({
        id: msg.id || "",
        subject: msg.subject || "(No Subject)",
        from: msg.from || "Unknown",
        snippet: msg.snippet || "",
        date: msg.date || msg.internalDate || new Date().toISOString(),
      }));

      return {
        emails,
        totalCount: emails.length,
        searchQuery: query,
      };
    } catch (error) {
      console.error("Error searching emails:", error);
      return {
        emails: [],
        totalCount: 0,
        searchQuery: query,
      };
    }
  },
});

// Step 2: Summarize emails with AI
const summarizeEmailsStep = createStep({
  id: "summarize-emails",
  description: "Generate an AI summary of the found emails",
  inputSchema: z.object({
    emails: z.array(emailSchema),
    totalCount: z.number(),
    searchQuery: z.string(),
  }),
  outputSchema: z.object({
    summary: z.string(),
    keyPoints: z.array(z.string()),
    actionItems: z.array(z.string()),
    emailCount: z.number(),
  }),
  execute: async ({ inputData, requestContext }) => {
    const { emails, totalCount, searchQuery } = inputData;

    // If no emails found, return early
    if (emails.length === 0) {
      return {
        summary: `No emails found matching your search: "${searchQuery}"`,
        keyPoints: [],
        actionItems: [],
        emailCount: 0,
      };
    }

    // Get LLM provider from request context or default to OpenAI
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ctx = requestContext as any;
    const llmProvider =
      (ctx?.get?.("llmProvider") as LLMProvider) || "openai";
    const model = getModel(llmProvider);

    // Format emails for the prompt
    const emailsFormatted = emails
      .map(
        (email, i) =>
          `${i + 1}. From: ${email.from}\n   Subject: ${email.subject}\n   Preview: ${email.snippet}\n   Date: ${email.date}`
      )
      .join("\n\n");

    const prompt = `You are analyzing ${totalCount} emails found for the search query: "${searchQuery}"

Here are the emails:

${emailsFormatted}

Please provide:
1. A brief summary (2-3 sentences) of what these emails are about
2. Key points (3-5 bullet points) highlighting the most important information
3. Any action items or tasks that should be addressed

Format your response as JSON:
{
  "summary": "Your summary here",
  "keyPoints": ["Point 1", "Point 2", "Point 3"],
  "actionItems": ["Action 1", "Action 2"]
}

Only return the JSON, no other text.`;

    try {
      const result = await generateText({
        model,
        prompt,
      });

      // Parse the JSON response
      const responseText = result.text.trim();
      // Handle potential markdown code blocks
      const jsonText = responseText
        .replace(/^```json\n?/, "")
        .replace(/\n?```$/, "");

      const parsed = JSON.parse(jsonText) as {
        summary: string;
        keyPoints: string[];
        actionItems: string[];
      };

      return {
        summary: parsed.summary || "Unable to generate summary",
        keyPoints: parsed.keyPoints || [],
        actionItems: parsed.actionItems || [],
        emailCount: totalCount,
      };
    } catch (error) {
      console.error("Error summarizing emails:", error);

      // Fallback to a basic summary
      return {
        summary: `Found ${totalCount} email(s) matching "${searchQuery}". Topics include: ${emails
          .slice(0, 3)
          .map((e) => e.subject)
          .join(", ")}`,
        keyPoints: emails.slice(0, 5).map((e) => e.subject),
        actionItems: [],
        emailCount: totalCount,
      };
    }
  },
});

// Create the email summary workflow
export const emailSummaryWorkflow = createWorkflow({
  id: "email-summary",
  inputSchema: z.object({
    query: z.string().describe("Email search query"),
    maxResults: z.number().optional().default(5),
  }),
  outputSchema: z.object({
    summary: z.string(),
    keyPoints: z.array(z.string()),
    actionItems: z.array(z.string()),
    emailCount: z.number(),
  }),
})
  .then(searchEmailsStep)
  .then(summarizeEmailsStep)
  .commit();

// Export step types for testing
export type SearchEmailsInput = z.infer<typeof searchEmailsStep.inputSchema>;
export type SummarizeEmailsInput = z.infer<
  typeof summarizeEmailsStep.inputSchema
>;
