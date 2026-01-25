import { streamText, generateText, stepCountIs } from "ai";
import { createMCPClient } from "@ai-sdk/mcp";
import {
  getModel,
  type LLMProvider,
} from "../agents/playground-agent";
import {
  ORCHESTRATOR_SYSTEM_PROMPT,
  createRouteToAgentTool,
  getSpecializedAgentPrompt,
  AGENT_TOOL_PREFIXES,
  type AgentId,
  type RouteToAgentArgs,
} from "../agents/orchestrator-agent";

/**
 * Text content part for multimodal messages
 */
export interface TextPart {
  type: "text";
  text: string;
}

/**
 * Image content part for multimodal messages (vision models)
 */
export interface ImagePart {
  type: "image";
  image: string | Uint8Array; // base64 string or binary data
  mimeType?: string;
}

/**
 * Union type for message content parts
 */
export type ContentPart = TextPart | ImagePart;

/**
 * Message type - supports both simple string and multimodal content
 * Uses AI SDK compatible format for multimodal content
 */
export interface Message {
  role: "user" | "assistant" | "system";
  content: string | ContentPart[];
}

/**
 * Configuration for the MultiAgentExecutor
 */
export interface ExecutorConfig {
  /** Google OAuth access token for MCP authentication */
  accessToken: string;
  /** LLM provider to use (anthropic, openai, google) */
  llmProvider: LLMProvider;
  /** URL of the Google Workspace MCP server */
  mcpServerUrl: string;
  /** User's Google email address (for tool calls that require it) */
  userEmail?: string;
}

/**
 * Stream event types emitted during agent execution
 */
export type StreamEventType =
  | "text"
  | "tool_call"
  | "tool_result"
  | "error"
  | "done"
  | "agent_handoff";

/**
 * Base stream event interface
 */
interface BaseStreamEvent {
  type: StreamEventType;
  timestamp: number;
}

/**
 * Text content event
 */
export interface TextEvent extends BaseStreamEvent {
  type: "text";
  content: string;
}

/**
 * Tool call event
 */
export interface ToolCallEvent extends BaseStreamEvent {
  type: "tool_call";
  toolName: string;
  args: Record<string, unknown>;
  toolCallId: string;
}

/**
 * Tool result event
 */
export interface ToolResultEvent extends BaseStreamEvent {
  type: "tool_result";
  toolName: string;
  result: unknown;
  toolCallId: string;
}

/**
 * Error event
 */
export interface ErrorEvent extends BaseStreamEvent {
  type: "error";
  error: string;
  details?: unknown;
}

/**
 * Done event
 */
export interface DoneEvent extends BaseStreamEvent {
  type: "done";
  fullResponse: string;
}

/**
 * Agent handoff event
 */
export interface AgentHandoffEvent extends BaseStreamEvent {
  type: "agent_handoff";
  fromAgent: "orchestrator";
  toAgent: AgentId;
  refinedQuery: string;
  context?: string;
}

/**
 * Union type for all stream events
 */
export type StreamEvent =
  | TextEvent
  | ToolCallEvent
  | ToolResultEvent
  | ErrorEvent
  | DoneEvent
  | AgentHandoffEvent;

/**
 * Callback function for stream events
 */
export type StreamEventCallback = (event: StreamEvent) => void;

/**
 * MultiAgentExecutor orchestrates requests across specialized agents
 *
 * The executor:
 * 1. Uses an orchestrator agent to analyze and route requests
 * 2. Delegates to specialized agents (gmail, calendar, drive, docs, sheets)
 * 3. Streams responses and tool calls back to the caller
 */
export class MultiAgentExecutor {
  private config: ExecutorConfig;
  private mcpClient: Awaited<ReturnType<typeof createMCPClient>> | null = null;
  private allTools: Record<string, unknown> = {};
  private initialized = false;

  constructor(config: ExecutorConfig) {
    this.config = config;
  }

  /**
   * Initialize the executor by connecting to MCP and loading tools
   */
  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    try {
      // Create MCP client using AI SDK's native MCP client
      this.mcpClient = await createMCPClient({
        transport: {
          type: "http",
          url: this.config.mcpServerUrl,
          headers: {
            Authorization: `Bearer ${this.config.accessToken}`,
          },
        },
      });

      // Get tools in AI SDK format
      this.allTools = await this.mcpClient.tools();
      console.log("MultiAgentExecutor loaded tools:", Object.keys(this.allTools));

      this.initialized = true;
    } catch (error) {
      console.error("Failed to initialize MultiAgentExecutor:", error);
      throw error;
    }
  }

  /**
   * Cleanup resources and disconnect from MCP
   */
  async cleanup(): Promise<void> {
    if (this.mcpClient) {
      try {
        await this.mcpClient.close();
      } catch (error) {
        console.error("Error closing MCP client:", error);
      }
      this.mcpClient = null;
    }
    this.allTools = {};
    this.initialized = false;
  }

  /**
   * Filter tools based on agent-specific prefixes
   */
  private filterToolsForAgent(agentId: AgentId): Record<string, unknown> {
    const prefixes = AGENT_TOOL_PREFIXES[agentId];
    const filteredTools: Record<string, unknown> = {};

    for (const [toolName, tool] of Object.entries(this.allTools)) {
      const matches = prefixes.some(
        (prefix) =>
          toolName.toLowerCase().includes(prefix.toLowerCase()) ||
          toolName.toLowerCase().startsWith(prefix.toLowerCase())
      );

      if (matches) {
        filteredTools[toolName] = tool;
      }
    }

    // If no tools matched, include all tools as fallback
    if (Object.keys(filteredTools).length === 0) {
      console.warn(`No tools matched for agent ${agentId}, using all tools`);
      return this.allTools;
    }

    return filteredTools;
  }

  /**
   * Create a timestamp for events
   */
  private timestamp(): number {
    return Date.now();
  }

  /**
   * Execute a request through the multi-agent system
   *
   * @param messages - Conversation messages
   * @param onEvent - Callback for stream events
   * @returns The full response text
   */
  async execute(
    messages: Message[],
    onEvent: StreamEventCallback
  ): Promise<string> {
    if (!this.initialized) {
      await this.initialize();
    }

    try {
      // Step 1: Run orchestrator to determine routing
      const orchestratorResult = await this.runOrchestrator(messages);

      if (!orchestratorResult) {
        const errorMsg = "Orchestrator failed to route request";
        onEvent({
          type: "error",
          error: errorMsg,
          timestamp: this.timestamp(),
        });
        return errorMsg;
      }

      // Step 2: Emit agent handoff event
      onEvent({
        type: "agent_handoff",
        fromAgent: "orchestrator",
        toAgent: orchestratorResult.agentId,
        refinedQuery: orchestratorResult.refinedQuery,
        context: orchestratorResult.context,
        timestamp: this.timestamp(),
      });

      // Step 3: Run specialized agent with filtered tools
      const response = await this.runSpecializedAgent(
        orchestratorResult,
        messages,
        onEvent
      );

      // Step 4: Emit done event
      onEvent({
        type: "done",
        fullResponse: response,
        timestamp: this.timestamp(),
      });

      return response;
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : "Unknown error occurred";
      onEvent({
        type: "error",
        error: errorMsg,
        details: error,
        timestamp: this.timestamp(),
      });
      throw error;
    }
  }

  /**
   * Run the orchestrator agent to determine routing
   */
  private async runOrchestrator(
    messages: Message[]
  ): Promise<RouteToAgentArgs | null> {
    const model = getModel(this.config.llmProvider);
    const routeToAgentTool = createRouteToAgentTool();


    const result = await generateText({
      model,
      system: ORCHESTRATOR_SYSTEM_PROMPT,
      // Cast for AI SDK - supports multimodal content but types are strict
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      messages: messages as any,
      tools: routeToAgentTool,
      stopWhen: stepCountIs(1),
    });

    // Extract routing decision from tool calls
    for (const step of result.steps) {
      for (const toolCall of step.toolCalls) {
        if (toolCall.toolName === "route_to_agent") {
          // Access the args - in AI SDK v6, tool call args are in 'input' property
          const args = ("input" in toolCall ? toolCall.input : toolCall) as RouteToAgentArgs;
          return {
            agentId: args.agentId,
            refinedQuery: args.refinedQuery,
            context: args.context,
          };
        }
      }
    }

    // Fallback: try to infer from the response text
    console.warn("Orchestrator did not use route_to_agent tool, attempting text parsing");
    return this.inferRoutingFromText(result.text, messages);
  }

  /**
   * Extract text content from message content (handles both string and multimodal)
   */
  private extractTextContent(content: string | ContentPart[]): string {
    if (typeof content === "string") {
      return content;
    }
    // For multimodal messages, extract text parts
    return content
      .filter((part): part is TextPart => part.type === "text")
      .map((part) => part.text)
      .join("\n");
  }

  /**
   * Attempt to infer routing from orchestrator's text response
   */
  private inferRoutingFromText(
    text: string,
    messages: Message[]
  ): RouteToAgentArgs | null {
    const lowerText = text.toLowerCase();
    const lastMessage = messages[messages.length - 1];
    const userMessage = lastMessage ? this.extractTextContent(lastMessage.content) : "";

    // Simple keyword matching as fallback
    if (lowerText.includes("gmail") || lowerText.includes("email")) {
      return { agentId: "gmail", refinedQuery: userMessage };
    }
    if (lowerText.includes("calendar") || lowerText.includes("event") || lowerText.includes("meeting")) {
      return { agentId: "calendar", refinedQuery: userMessage };
    }
    if (lowerText.includes("drive") || lowerText.includes("file")) {
      return { agentId: "drive", refinedQuery: userMessage };
    }
    if (lowerText.includes("doc") || lowerText.includes("document")) {
      return { agentId: "docs", refinedQuery: userMessage };
    }
    if (lowerText.includes("sheet") || lowerText.includes("spreadsheet")) {
      return { agentId: "sheets", refinedQuery: userMessage };
    }

    // Default to gmail for general queries
    return { agentId: "gmail", refinedQuery: userMessage };
  }

  /**
   * Run a specialized agent with the appropriate tools
   */
  private async runSpecializedAgent(
    routingArgs: RouteToAgentArgs,
    originalMessages: Message[],
    onEvent: StreamEventCallback
  ): Promise<string> {
    const { agentId, refinedQuery, context } = routingArgs;
    const model = getModel(this.config.llmProvider);
    const systemPrompt = getSpecializedAgentPrompt(agentId, this.config.userEmail);
    const agentTools = this.filterToolsForAgent(agentId);

    console.log(`Running ${agentId} agent with tools:`, Object.keys(agentTools));

    // Build messages for the specialized agent
    const agentMessages: Message[] = [
      ...originalMessages.slice(0, -1), // Previous conversation context
      {
        role: "user",
        content: context
          ? `${refinedQuery}\n\nAdditional context: ${context}`
          : refinedQuery,
      },
    ];

    let fullResponse = "";

    // Stream the response

    const result = streamText({
      model,
      system: systemPrompt,
      // Cast for AI SDK - supports multimodal content but types are strict
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      messages: agentMessages as any,
      tools: agentTools as Parameters<typeof streamText>[0]["tools"],
      stopWhen: stepCountIs(5),
      onStepFinish: async ({ toolCalls, toolResults }) => {
        // Emit tool calls
        if (toolCalls) {
          for (const toolCall of toolCalls) {
            onEvent({
              type: "tool_call",
              toolName: toolCall.toolName,
              args: ("input" in toolCall ? toolCall.input : {}) as Record<string, unknown>,
              toolCallId: toolCall.toolCallId,
              timestamp: this.timestamp(),
            });
          }
        }

        // Emit tool results
        if (toolResults) {
          for (const toolResult of toolResults) {
            onEvent({
              type: "tool_result",
              toolName: toolResult.toolName,
              result: "output" in toolResult ? toolResult.output : null,
              toolCallId: toolResult.toolCallId,
              timestamp: this.timestamp(),
            });
          }
        }
      },
    });

    // Stream text content
    for await (const textPart of result.textStream) {
      fullResponse += textPart;
      onEvent({
        type: "text",
        content: textPart,
        timestamp: this.timestamp(),
      });
    }

    return fullResponse;
  }
}

/**
 * Factory function to create and initialize a MultiAgentExecutor
 *
 * @param config - Executor configuration
 * @returns Initialized MultiAgentExecutor instance
 */
export async function createMultiAgentExecutor(
  config: ExecutorConfig
): Promise<MultiAgentExecutor> {
  const executor = new MultiAgentExecutor(config);
  await executor.initialize();
  return executor;
}

/**
 * Export utility types for consumers
 */
export type { AgentId, RouteToAgentArgs };
