/**
 * Tool Filter Utilities for Multi-Agent Playground
 *
 * This module provides utilities for filtering OAuth-related tools
 * and grouping tools by domain for the multi-agent playground.
 */

/**
 * Regex patterns to filter out OAuth-related tools that should not be exposed
 * to the AI agents in the playground.
 */
export const FILTERED_TOOL_PATTERNS: RegExp[] = [
  /^start_.*_auth$/i, // e.g., start_google_auth
  /^authenticate/i, // e.g., authenticate, authenticate_user
  /^oauth/i, // e.g., oauth_callback, oauth_init
  /^init_auth/i, // e.g., init_auth, init_auth_flow
  /^get_auth_url/i, // e.g., get_auth_url, get_auth_url_google
  /^refresh_token/i, // e.g., refresh_token, refresh_token_google
];

/**
 * Tool groups mapped by domain with their associated tool name patterns.
 * Patterns are case-insensitive and match tool names containing these strings.
 */
export const TOOL_GROUPS = {
  gmail: [
    "search_gmail_messages",
    "get_gmail_message_content",
    "list_gmail_labels",
    "searchEmails",
    "getEmail",
    "gmail_search",
    "gmail_get",
  ],
  calendar: [
    "list_calendars",
    "get_events",
    "get_calendar_event",
    "listCalendarEvents",
    "calendar_list_events",
  ],
  drive: [
    "list_drive_items",
    "search_drive_files",
    "get_file_metadata",
    "searchDriveFiles",
    "drive_search",
  ],
  docs: [
    "search_docs",
    "get_doc_content",
    "getDocContent",
    "docs_get_content",
  ],
  sheets: [
    "list_spreadsheets",
    "read_sheet_values",
    "get_sheet_metadata",
  ],
} as const;

/**
 * Type representing the available tool groups (domains).
 */
export type ToolGroup = keyof typeof TOOL_GROUPS;

/**
 * Check if a tool name matches any of the filtered patterns.
 *
 * @param toolName - The name of the tool to check
 * @param additionalFilters - Optional additional tool names to filter
 * @returns True if the tool should be filtered out
 */
function shouldFilterTool(
  toolName: string,
  additionalFilters?: string[]
): boolean {
  // Check against regex patterns
  for (const pattern of FILTERED_TOOL_PATTERNS) {
    if (pattern.test(toolName)) {
      return true;
    }
  }

  // Check against additional filters (case-insensitive)
  if (additionalFilters) {
    const lowerToolName = toolName.toLowerCase();
    for (const filter of additionalFilters) {
      if (lowerToolName === filter.toLowerCase()) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Check if a tool name matches any pattern in a group.
 *
 * @param toolName - The name of the tool to check
 * @param patterns - Array of pattern strings to match against
 * @returns True if the tool matches any pattern
 */
function toolMatchesGroup(toolName: string, patterns: readonly string[]): boolean {
  const lowerToolName = toolName.toLowerCase();

  for (const pattern of patterns) {
    if (lowerToolName === pattern.toLowerCase()) {
      return true;
    }
  }

  return false;
}

/**
 * Filter out OAuth-related and other unwanted tools from a tools object.
 *
 * @param tools - The tools object to filter
 * @param additionalFilters - Optional additional tool names to filter out
 * @returns A new object containing only the allowed tools
 *
 * @example
 * ```ts
 * const allTools = { searchEmails: ..., start_google_auth: ..., getEmail: ... };
 * const filteredTools = filterTools(allTools);
 * // Result: { searchEmails: ..., getEmail: ... }
 * ```
 */
export function filterTools<T extends Record<string, unknown>>(
  tools: T,
  additionalFilters?: string[]
): Partial<T> {
  const result: Partial<T> = {};

  for (const [toolName, toolValue] of Object.entries(tools)) {
    if (!shouldFilterTool(toolName, additionalFilters)) {
      (result as Record<string, unknown>)[toolName] = toolValue;
    }
  }

  return result;
}

/**
 * Get only the tools that belong to a specific domain group.
 *
 * @param tools - The tools object to filter
 * @param group - The tool group (domain) to get tools for
 * @returns A new object containing only tools matching the group
 *
 * @example
 * ```ts
 * const allTools = { searchEmails: ..., listCalendarEvents: ..., searchDriveFiles: ... };
 * const gmailTools = getToolsForGroup(allTools, 'gmail');
 * // Result: { searchEmails: ... }
 * ```
 */
export function getToolsForGroup<T extends Record<string, unknown>>(
  tools: T,
  group: ToolGroup
): Partial<T> {
  const patterns = TOOL_GROUPS[group];
  const result: Partial<T> = {};

  for (const [toolName, toolValue] of Object.entries(tools)) {
    if (toolMatchesGroup(toolName, patterns)) {
      (result as Record<string, unknown>)[toolName] = toolValue;
    }
  }

  return result;
}

/**
 * Get all available tool group names.
 *
 * @returns Array of tool group names
 */
export function getToolGroupNames(): ToolGroup[] {
  return Object.keys(TOOL_GROUPS) as ToolGroup[];
}

/**
 * Get the patterns for a specific tool group.
 *
 * @param group - The tool group to get patterns for
 * @returns Array of tool name patterns for the group
 */
export function getToolGroupPatterns(group: ToolGroup): readonly string[] {
  return TOOL_GROUPS[group];
}
