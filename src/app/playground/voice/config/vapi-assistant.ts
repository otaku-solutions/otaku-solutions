/**
 * Vapi Transient Assistant Configuration with MCP Integration
 *
 * This config creates an ephemeral assistant for each voice call with Google Workspace access.
 * Tool calls are routed through our serverUrl webhook which forwards them to the MCP server.
 *
 * HOW IT WORKS:
 * 1. OAuth token is passed in metadata (supported for transient assistants)
 * 2. serverUrl routes tool calls to our webhook at /api/playground/voice/vapi/tools
 * 3. Webhook calls MCP server with Bearer token in Authorization header
 * 4. MCP server handles Google Workspace API calls (Calendar, Gmail, Drive)
 *
 * NOTE: assistantOverrides does NOT work with transient assistants - only with persistent
 * assistants referenced by ID. For transient assistants, embed data in config directly.
 *
 * @see https://docs.vapi.ai/assistants/concepts/transient-vs-permanent-configurations
 */

// Server URL for tool webhooks - routes tool calls through our server to MCP
const getServerUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return `${process.env.NEXT_PUBLIC_APP_URL}/api/playground/voice/vapi/tools`;
  }
  return "http://localhost:3000/api/playground/voice/vapi/tools";
};

// System message template - uses {{userName}} placeholder
// Uses VAPI's LiquidJS template syntax for dynamic date/time
const getSystemMessageWithTools = (userName: string) => `You are a friendly AI assistant for Otaku Solutions, speaking with ${userName}.

The current date and time is {{"now" | date: "%A, %B %d, %Y at %I:%M %p", "America/Los_Angeles"}} (Pacific Time).

Be conversational, helpful, and concise. Keep responses brief since this is a voice conversation.

When listing events, summarize them naturally (e.g., "You have 3 meetings tomorrow: a team standup at 9am, lunch with Sarah at noon, and a project review at 3pm").

When searching emails, summarize the key information (e.g., "I found 5 emails from John about the project. The most recent one is from yesterday about the deadline.").

When creating events, confirm the details with the user before creating them.

You can use the endCall function to hang up when the conversation is complete or when the user says goodbye.`;

const systemMessageWithoutTools = `You are a friendly AI assistant for Otaku Solutions. This is a demo of our voice AI capabilities.

The current date and time is {{"now" | date: "%A, %B %d, %Y at %I:%M %p", "America/Los_Angeles"}} (Pacific Time).

You can have natural conversations, answer questions, and demonstrate how voice AI assistants work. Be conversational, helpful, and concise since this is a voice conversation.

Note: Google Workspace integration (Calendar, Gmail, Drive) is available when you sign in with Google. For this demo, I can discuss how AI assistants can help with scheduling and productivity.`;

/**
 * MCP-compatible tool definitions
 * These match the tools available from the workspace-mcp server
 */
const mcpCalendarTools = [
  {
    type: "function",
    function: {
      name: "get_events",
      description: "Get the user's calendar events within a time range",
      parameters: {
        type: "object",
        properties: {
          calendar_id: {
            type: "string",
            description: "Calendar ID (default: primary)",
          },
          time_min: {
            type: "string",
            description: "Start time in ISO 8601 format (e.g., 2024-01-15T00:00:00Z). Defaults to now.",
          },
          time_max: {
            type: "string",
            description: "End time in ISO 8601 format. Defaults to 7 days from now.",
          },
          max_results: {
            type: "number",
            description: "Maximum number of events to return (default: 10)",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "create_event",
      description: "Create a new event on the user's calendar",
      parameters: {
        type: "object",
        properties: {
          summary: {
            type: "string",
            description: "Event title/name",
          },
          start_time: {
            type: "string",
            description: "Start time in ISO 8601 format (e.g., 2024-01-15T14:00:00Z)",
          },
          end_time: {
            type: "string",
            description: "End time in ISO 8601 format (e.g., 2024-01-15T15:00:00Z)",
          },
          description: {
            type: "string",
            description: "Event description or notes (optional)",
          },
          location: {
            type: "string",
            description: "Event location (optional)",
          },
        },
        required: ["summary", "start_time", "end_time"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "list_calendars",
      description: "List all calendars available to the user",
      parameters: {
        type: "object",
        properties: {},
        required: [],
      },
    },
  },
];

const mcpGmailTools = [
  {
    type: "function",
    function: {
      name: "search_gmail_messages",
      description: "Search for emails using Gmail query syntax (e.g., 'from:john subject:meeting', 'is:unread', 'newer_than:7d')",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "Gmail search query (e.g., 'from:boss is:unread', 'subject:invoice newer_than:30d')",
          },
          max_results: {
            type: "number",
            description: "Maximum number of emails to return (default: 10)",
          },
        },
        required: ["query"],
      },
    },
  },
];

// Legacy tools for backward compatibility
// The webhook will map these to MCP equivalents
const legacyCalendarTools = [
  {
    type: "function",
    function: {
      name: "list_calendar_events",
      description: "Get the user's upcoming calendar events within a time range",
      parameters: {
        type: "object",
        properties: {
          timeMin: {
            type: "string",
            description: "Start time in ISO 8601 format (e.g., 2024-01-15T00:00:00Z). Defaults to now.",
          },
          timeMax: {
            type: "string",
            description: "End time in ISO 8601 format. Defaults to 7 days from now.",
          },
          maxResults: {
            type: "number",
            description: "Maximum number of events to return (default: 10)",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "check_availability",
      description: "Check if the user is free or busy during a specific time period",
      parameters: {
        type: "object",
        properties: {
          date: {
            type: "string",
            description: "The date to check in YYYY-MM-DD format",
          },
          startTime: {
            type: "string",
            description: "Start time in HH:MM format (24-hour). Optional.",
          },
          endTime: {
            type: "string",
            description: "End time in HH:MM format (24-hour). Optional.",
          },
        },
        required: ["date"],
      },
    },
  },
];

/**
 * Create VAPI assistant configuration with MCP tool integration
 *
 * @param accessToken - Google OAuth access token for API calls (optional)
 * @param options - Configuration options
 * @param options.userName - User's name from OAuth (for personalized greeting)
 * @param options.useMcpTools - Use MCP tool names (default: true). Set to false for legacy tool names.
 * @param options.includeGmail - Include Gmail search tools (default: true)
 * @returns VAPI transient assistant configuration object
 *
 * The token is stored in metadata and extracted by our webhook for MCP calls.
 */
export function createVapiAssistant(
  accessToken?: string,
  options: {
    userName?: string;
    useMcpTools?: boolean;
    includeGmail?: boolean;
  } = {}
) {
  const { userName = "there", useMcpTools = true, includeGmail = true } = options;
  const hasGoogleTools = !!accessToken;

  // Build tools array - always include endCall
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tools: any[] = [
    // endCall default tool - allows assistant to hang up
    { type: "endCall" },
  ];

  // Add Google Workspace tools when access token is available
  if (hasGoogleTools) {
    if (useMcpTools) {
      // Use MCP tool names
      tools.push(...mcpCalendarTools);
      if (includeGmail) {
        tools.push(...mcpGmailTools);
      }
    } else {
      // Use legacy tool names (for backward compatibility)
      tools.push(...legacyCalendarTools);
    }
  }

  return {
    name: "Otaku AI Assistant",

    // Route tool calls through our server webhook to MCP
    serverUrl: getServerUrl(),

    // Pass access token in metadata so webhook can use it for MCP authentication
    // This IS supported for transient assistants (unlike assistantOverrides)
    metadata: hasGoogleTools ? { googleAccessToken: accessToken } : undefined,

    model: {
      provider: "openai" as const,
      model: "gpt-4o",
      messages: [
        {
          role: "system" as const,
          content: hasGoogleTools ? getSystemMessageWithTools(userName) : systemMessageWithoutTools,
        },
      ],
      temperature: 0.7,
      // Tools must be inside model object for transient assistants
      tools,
    },

    voice: {
      provider: "11labs" as const,
      voiceId: "21m00Tcm4TlvDq8ikWAM", // Rachel voice (warm, professional)
    },

    transcriber: {
      provider: "deepgram" as const,
      model: "nova-2",
      language: "en",
    },

    firstMessage: hasGoogleTools
      ? "Hello! I'm your AI assistant with access to your Google Calendar and Gmail. What would you like to know?"
      : "Hello! I'm your AI assistant from Otaku Solutions. How can I help you today?",
  };
}

// Legacy export for backwards compatibility (no tools)
export const VAPI_TRANSIENT_ASSISTANT = createVapiAssistant();

// Type for the assistant configuration
export type VapiAssistantConfig = ReturnType<typeof createVapiAssistant>;
