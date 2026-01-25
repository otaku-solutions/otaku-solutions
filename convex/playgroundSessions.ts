/**
 * Playground Session Convex Functions
 *
 * Manages 15-minute demo sessions for the AI Playground.
 * Replaces: src/app/api/playground/session/route.ts
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Session duration: 15 minutes
const SESSION_DURATION_MS = 15 * 60 * 1000;

// ============================================
// Queries
// ============================================

/**
 * Get a session by ID
 */
export const getSession = query({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.sessionId);
  },
});

/**
 * Get a session by ID (as string, for API compatibility)
 */
export const getSessionByStringId = query({
  args: { sessionId: v.string(), userId: v.string() },
  handler: async (ctx, args) => {
    // Query by _id field directly
    const sessions = await ctx.db
      .query("playgroundSessions")
      .collect();

    return sessions.find(
      (s) => s._id.toString() === args.sessionId && s.userId.toString() === args.userId
    );
  },
});

/**
 * Get the user's active session (not ended, not expired)
 */
export const getActiveSession = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const now = Date.now();

    const sessions = await ctx.db
      .query("playgroundSessions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    // Filter for active sessions (not ended, not expired)
    const activeSessions = sessions.filter(
      (s) => s.endedAt === undefined && s.expiresAt > now
    );

    // Return most recent
    return activeSessions.sort((a, b) => b.startedAt - a.startedAt)[0] || null;
  },
});

/**
 * Get session with messages (for chat context)
 */
export const getSessionWithMessages = query({
  args: { sessionId: v.id("playgroundSessions"), limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) return null;

    const messageLimit = args.limit ?? 50;

    const messages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session_created", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .take(messageLimit);

    return { session, messages };
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Create a new playground session
 */
export const createSession = mutation({
  args: {
    userId: v.id("users"),
    provider: v.string(), // OAuth provider (google)
    llmProvider: v.string(), // openai | anthropic | google
    mcpServers: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const expiresAt = now + SESSION_DURATION_MS;

    // Check for and end any existing active session
    const existingSessions = await ctx.db
      .query("playgroundSessions")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    const activeSessions = existingSessions.filter(
      (s) => s.endedAt === undefined && s.expiresAt > now
    );

    // End active sessions
    for (const session of activeSessions) {
      await ctx.db.patch(session._id, { endedAt: now });

      // Log session end analytics
      await ctx.db.insert("playgroundAnalytics", {
        sessionId: session._id.toString(),
        userId: args.userId.toString(),
        event: "session_end",
        metadata: {
          reason: "new_session_started",
          messageCount: session.messageCount,
          toolCallCount: session.toolCallCount,
        },
        createdAt: now,
      });
    }

    // Create new session
    const sessionId = await ctx.db.insert("playgroundSessions", {
      userId: args.userId,
      startedAt: now,
      expiresAt,
      provider: args.provider,
      llmProvider: args.llmProvider,
      mcpServers: args.mcpServers,
      messageCount: 0,
      toolCallCount: 0,
    });

    // Log session start analytics
    await ctx.db.insert("playgroundAnalytics", {
      sessionId: sessionId.toString(),
      userId: args.userId.toString(),
      event: "session_start",
      metadata: {
        llmProvider: args.llmProvider,
        mcpServers: args.mcpServers,
      },
      createdAt: now,
    });

    return {
      sessionId,
      expiresAt,
      timeRemaining: SESSION_DURATION_MS,
    };
  },
});

/**
 * End a playground session
 */
export const endSession = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    reason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    const now = Date.now();

    // Mark as ended
    await ctx.db.patch(args.sessionId, { endedAt: now });

    // Log analytics
    await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId.toString(),
      userId: session.userId.toString(),
      event: args.reason === "expired" ? "session_expired" : "session_end",
      metadata: {
        reason: args.reason ?? "user_ended",
        messageCount: session.messageCount,
        toolCallCount: session.toolCallCount,
        duration: now - session.startedAt,
      },
      createdAt: now,
    });

    return { success: true };
  },
});

/**
 * Update session counters (message count, tool call count)
 */
export const updateSessionCounters = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    incrementMessages: v.optional(v.number()),
    incrementToolCalls: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    const updates: { messageCount?: number; toolCallCount?: number } = {};

    if (args.incrementMessages) {
      updates.messageCount = session.messageCount + args.incrementMessages;
    }
    if (args.incrementToolCalls) {
      updates.toolCallCount = session.toolCallCount + args.incrementToolCalls;
    }

    if (Object.keys(updates).length > 0) {
      await ctx.db.patch(args.sessionId, updates);
    }

    return { success: true };
  },
});

/**
 * Update session LLM provider (for switching models mid-conversation)
 */
export const updateLLMProvider = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    llmProvider: v.string(),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    await ctx.db.patch(args.sessionId, { llmProvider: args.llmProvider });

    return { success: true };
  },
});

/**
 * Check and expire session if needed
 */
export const checkAndExpireSession = mutation({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      return { expired: true, reason: "not_found" };
    }

    const now = Date.now();

    // Already ended
    if (session.endedAt !== undefined) {
      return { expired: true, reason: "already_ended" };
    }

    // Check expiry
    if (session.expiresAt < now) {
      await ctx.db.patch(args.sessionId, { endedAt: now });

      // Log expiry
      await ctx.db.insert("playgroundAnalytics", {
        sessionId: args.sessionId.toString(),
        userId: session.userId.toString(),
        event: "session_expired",
        metadata: {
          messageCount: session.messageCount,
          toolCallCount: session.toolCallCount,
        },
        createdAt: now,
      });

      return { expired: true, reason: "time_expired" };
    }

    return {
      expired: false,
      timeRemaining: session.expiresAt - now,
    };
  },
});
