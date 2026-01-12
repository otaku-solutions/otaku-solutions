import { gateway } from "ai";

// Gateway model configurations (provider/model-name format)
export const GATEWAY_MODELS = {
  anthropic: "anthropic/claude-sonnet-4-20250514",
  openai: "openai/gpt-4o",
  google: "google/gemini-2.0-flash",
} as const;

// LLM Provider types
export type LLMProvider = keyof typeof GATEWAY_MODELS;

// Get the appropriate model based on provider using Vercel AI Gateway
export function getModel(provider: LLMProvider) {
  return gateway(GATEWAY_MODELS[provider]);
}

// System prompt for the playground agent
export const PLAYGROUND_SYSTEM_PROMPT = `You are a helpful AI assistant with access to Google Workspace tools. You can help users with:

1. **Gmail**: Search and read emails using search_gmail_messages, get_gmail_message_content
2. **Google Calendar**: View events using list_calendars, get_events
3. **Google Drive**: List and search files using list_drive_items, search_drive_files
4. **Google Docs**: Read documents using search_docs, get_doc_content
5. **Google Spreadsheets**: Access spreadsheets using list_spreadsheets, read_sheet_values

IMPORTANT: The user is ALREADY AUTHENTICATED via Google OAuth. You do NOT need to call start_google_auth - authentication is handled automatically. Just call the tools directly like list_drive_items or search_gmail_messages.

When using tools:
- Call tools directly - no authentication needed
- Be clear about what you're doing and why
- Summarize information concisely
- If a tool call fails, try a different approach

You are in a 15-minute demo session. Demonstrate capabilities by using tools immediately when the user asks for information.

Example: If user asks "what's in my drive?", call list_drive_items directly.`;

// Model display names for UI
export const MODEL_DISPLAY_NAMES: Record<LLMProvider, string> = {
  anthropic: "Claude Sonnet 4",
  openai: "GPT-4o",
  google: "Gemini 2.0 Flash",
};

// Get model display name
export function getModelDisplayName(provider: LLMProvider): string {
  return MODEL_DISPLAY_NAMES[provider] || provider;
}
