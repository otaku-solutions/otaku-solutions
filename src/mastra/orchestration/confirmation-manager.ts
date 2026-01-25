import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../convex/_generated/api";
import type {
  ConfirmationDecision,
  ConfirmationRequiredEvent,
  ToolRiskLevel,
} from "../types/stream-events";

// Convex client singleton
let convexClient: ConvexHttpClient | null = null;

function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}

/**
 * Tool confirmation configuration
 */
export interface ToolConfirmationConfig {
  /** Tool name */
  toolName: string;
  /** Tool category (e.g., "firecrawl", "gmail") */
  category: string;
  /** Risk level for UI display */
  riskLevel: ToolRiskLevel;
  /** Human-readable description */
  description?: string;
  /** Timeout in milliseconds */
  timeoutMs?: number;
}

/**
 * Tools that require confirmation before execution
 */
export const TOOLS_REQUIRING_CONFIRMATION: Record<string, ToolConfirmationConfig> = {
  // Firecrawl tools
  scrape_url: {
    toolName: "scrape_url",
    category: "firecrawl",
    riskLevel: "medium",
    description: "Scrape content from a webpage",
    timeoutMs: 60000,
  },
  crawl_site: {
    toolName: "crawl_site",
    category: "firecrawl",
    riskLevel: "medium",
    description: "Crawl multiple pages from a website",
    timeoutMs: 60000,
  },
  search_web: {
    toolName: "search_web",
    category: "firecrawl",
    riskLevel: "low",
    description: "Search the web for information",
    timeoutMs: 30000,
  },
  map_site: {
    toolName: "map_site",
    category: "firecrawl",
    riskLevel: "low",
    description: "Map a website's structure",
    timeoutMs: 30000,
  },
};

/**
 * Default timeout for confirmations
 */
export const DEFAULT_CONFIRMATION_TIMEOUT_MS =
  parseInt(process.env.TOOL_CONFIRMATION_TIMEOUT_MS || "60000", 10);

/**
 * Pending confirmation state
 */
export interface PendingConfirmation {
  id: string;
  toolName: string;
  toolDescription?: string;
  args: Record<string, unknown>;
  category: string;
  riskLevel: ToolRiskLevel;
  timeoutMs: number;
  createdAt: Date;
  resolve: (decision: ConfirmationDecision) => void;
  reject: (error: Error) => void;
}

/**
 * ConfirmationManager - Handles tool confirmation workflows
 *
 * This class:
 * 1. Checks if tools require confirmation based on user preferences
 * 2. Manages pending confirmation requests
 * 3. Stores user preferences for "Always Approve" / "Always Deny"
 * 4. Tracks confirmation events for analytics
 */
export class ConfirmationManager {
  private pendingConfirmations: Map<string, PendingConfirmation> = new Map();
  private userId: string;
  private sessionId: string;

  constructor(userId: string, sessionId: string) {
    this.userId = userId;
    this.sessionId = sessionId;
  }

  /**
   * Check if a tool requires confirmation
   * Returns null if no confirmation needed, otherwise returns the config
   */
  async checkConfirmationRequired(
    toolName: string,
    args: Record<string, unknown>
  ): Promise<ToolConfirmationConfig | null> {
    // Check if tool is in the confirmation-required list
    const config = TOOLS_REQUIRING_CONFIRMATION[toolName];
    if (!config) {
      return null;
    }

    // Check if user has an "always_approve" preference for this tool
    const preference = await this.getUserPreference(toolName, config.category);

    if (preference?.decision === "always_approve") {
      // User has auto-approved this tool
      await this.logConfirmationEvent(toolName, args, "always_approve", 0);
      return null;
    }

    if (preference?.decision === "always_deny") {
      // User has auto-denied this tool
      throw new ToolDeniedError(
        toolName,
        "Tool is blocked by user preference (Always Deny)"
      );
    }

    // Confirmation is required
    return config;
  }

  /**
   * Request confirmation from the user
   * Returns a promise that resolves when user responds
   */
  requestConfirmation(
    toolName: string,
    args: Record<string, unknown>,
    config: ToolConfirmationConfig,
    onEvent: (event: ConfirmationRequiredEvent) => void
  ): Promise<ConfirmationDecision> {
    const confirmationId = `confirm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const startTime = Date.now();

    return new Promise((resolve, reject) => {
      // Set up timeout
      const timeoutId = setTimeout(() => {
        this.pendingConfirmations.delete(confirmationId);
        reject(new ConfirmationTimeoutError(toolName, config.timeoutMs || DEFAULT_CONFIRMATION_TIMEOUT_MS));
      }, config.timeoutMs || DEFAULT_CONFIRMATION_TIMEOUT_MS);

      // Store pending confirmation
      const pending: PendingConfirmation = {
        id: confirmationId,
        toolName,
        toolDescription: config.description,
        args,
        category: config.category,
        riskLevel: config.riskLevel,
        timeoutMs: config.timeoutMs || DEFAULT_CONFIRMATION_TIMEOUT_MS,
        createdAt: new Date(),
        resolve: async (decision) => {
          clearTimeout(timeoutId);
          this.pendingConfirmations.delete(confirmationId);

          const responseTime = Date.now() - startTime;
          await this.logConfirmationEvent(toolName, args, decision, responseTime);

          // Handle "always" decisions
          if (decision === "always_approve" || decision === "always_deny") {
            await this.saveUserPreference(toolName, config.category, decision);
          }

          resolve(decision);
        },
        reject: (error) => {
          clearTimeout(timeoutId);
          this.pendingConfirmations.delete(confirmationId);
          reject(error);
        },
      };

      this.pendingConfirmations.set(confirmationId, pending);

      // Emit confirmation required event
      onEvent({
        type: "confirmation_required",
        confirmationId,
        toolName,
        toolDescription: config.description,
        args,
        category: config.category,
        riskLevel: config.riskLevel,
        timeoutMs: config.timeoutMs || DEFAULT_CONFIRMATION_TIMEOUT_MS,
        timestamp: Date.now(),
      });
    });
  }

  /**
   * Handle user's confirmation decision
   */
  handleDecision(confirmationId: string, decision: ConfirmationDecision): void {
    const pending = this.pendingConfirmations.get(confirmationId);
    if (!pending) {
      throw new Error(`No pending confirmation found for ID: ${confirmationId}`);
    }

    pending.resolve(decision);
  }

  /**
   * Check if a confirmation decision allows execution
   */
  isApproved(decision: ConfirmationDecision): boolean {
    return decision === "approve" || decision === "always_approve";
  }

  /**
   * Get user's saved preference for a tool
   */
  private async getUserPreference(
    toolName: string,
    category: string
  ): Promise<{ decision: string } | null> {
    try {
      const client = getConvexClient();

      // Use the shouldAutoApprove query which checks both tool and category preferences
      const result = await client.query(api.toolConfirmation.shouldAutoApprove, {
        userId: this.userId,
        toolName,
        category,
      });

      if (result.autoAction === "approve") {
        return { decision: "always_approve" };
      } else if (result.autoAction === "deny") {
        return { decision: "always_deny" };
      }

      return null;
    } catch (error) {
      console.error("Error getting user preference:", error);
      return null;
    }
  }

  /**
   * Save user's preference for a tool
   */
  private async saveUserPreference(
    toolName: string,
    category: string,
    decision: ConfirmationDecision
  ): Promise<void> {
    try {
      const client = getConvexClient();

      await client.mutation(api.toolConfirmation.savePreference, {
        userId: this.userId,
        toolName,
        category,
        decision,
      });
    } catch (error) {
      console.error("Error saving user preference:", error);
    }
  }

  /**
   * Log confirmation event for analytics
   */
  private async logConfirmationEvent(
    toolName: string,
    args: Record<string, unknown>,
    decision: string,
    responseTime: number
  ): Promise<void> {
    try {
      const client = getConvexClient();

      await client.mutation(api.toolConfirmation.logConfirmationEvent, {
        sessionId: this.sessionId,
        userId: this.userId,
        toolName,
        args,
        decision,
        responseTime,
      });
    } catch (error) {
      console.error("Error logging confirmation event:", error);
    }
  }

  /**
   * Get all user's confirmation preferences
   */
  async getUserPreferences(): Promise<
    Array<{
      toolName: string | null;
      category: string | null;
      decision: string;
    }>
  > {
    try {
      const client = getConvexClient();

      const preferences = await client.query(api.toolConfirmation.getUserPreferences, {
        userId: this.userId,
      });

      return preferences.map((p) => ({
        toolName: p.toolName ?? null,
        category: p.category ?? null,
        decision: p.decision,
      }));
    } catch (error) {
      console.error("Error getting user preferences:", error);
      return [];
    }
  }

  /**
   * Delete a user's preference for a tool
   */
  async deletePreference(toolName: string): Promise<void> {
    try {
      const client = getConvexClient();

      await client.mutation(api.toolConfirmation.deletePreferenceByTool, {
        userId: this.userId,
        toolName,
      });
    } catch (error) {
      console.error("Error deleting preference:", error);
    }
  }

  /**
   * Get pending confirmation by ID
   */
  getPendingConfirmation(confirmationId: string): PendingConfirmation | undefined {
    return this.pendingConfirmations.get(confirmationId);
  }

  /**
   * Cancel all pending confirmations
   */
  cancelAllPending(): void {
    for (const pending of this.pendingConfirmations.values()) {
      pending.reject(new Error("Confirmation cancelled"));
    }
    this.pendingConfirmations.clear();
  }
}

/**
 * Error thrown when a tool is denied
 */
export class ToolDeniedError extends Error {
  constructor(
    public toolName: string,
    message: string
  ) {
    super(message);
    this.name = "ToolDeniedError";
  }
}

/**
 * Error thrown when confirmation times out
 */
export class ConfirmationTimeoutError extends Error {
  constructor(
    public toolName: string,
    public timeoutMs: number
  ) {
    super(`Confirmation timed out after ${timeoutMs}ms for tool: ${toolName}`);
    this.name = "ConfirmationTimeoutError";
  }
}

/**
 * Factory function to create a ConfirmationManager
 */
export function createConfirmationManager(
  userId: string,
  sessionId: string
): ConfirmationManager {
  return new ConfirmationManager(userId, sessionId);
}
