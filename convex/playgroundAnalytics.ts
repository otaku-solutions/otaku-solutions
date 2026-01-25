/**
 * Playground Analytics Convex Functions
 *
 * Tracks events and usage metrics for the playground.
 * Replaces: PlaygroundAnalytics Prisma operations
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Queries
// ============================================

/**
 * Get all events for a user
 */
export const getUserEvents = query({
  args: {
    userId: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 100;

    const events = await ctx.db
      .query("playgroundAnalytics")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .order("desc")
      .take(limit);

    return events;
  },
});

/**
 * Get events for a session
 */
export const getSessionEvents = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const events = await ctx.db
      .query("playgroundAnalytics")
      .filter((q) => q.eq(q.field("sessionId"), args.sessionId))
      .order("desc")
      .collect();

    return events;
  },
});

/**
 * Get events by type
 */
export const getEventsByType = query({
  args: {
    event: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 100;

    const events = await ctx.db
      .query("playgroundAnalytics")
      .withIndex("by_event", (q) => q.eq("event", args.event))
      .order("desc")
      .take(limit);

    return events;
  },
});

/**
 * Get recent events
 */
export const getRecentEvents = query({
  args: {
    limit: v.optional(v.number()),
    afterTimestamp: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;

    let query = ctx.db
      .query("playgroundAnalytics")
      .withIndex("by_created")
      .order("desc");

    const events = await query.take(limit);

    if (args.afterTimestamp) {
      return events.filter((e) => e.createdAt > args.afterTimestamp!);
    }

    return events;
  },
});

/**
 * Get user session statistics
 */
export const getUserStats = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const events = await ctx.db
      .query("playgroundAnalytics")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    const sessionStarts = events.filter((e) => e.event === "session_start");
    const sessionEnds = events.filter(
      (e) => e.event === "session_end" || e.event === "session_expired"
    );
    const messages = events.filter((e) => e.event === "message");
    const toolCalls = events.filter((e) => e.event === "tool_call");

    return {
      totalSessions: sessionStarts.length,
      completedSessions: sessionEnds.filter(
        (e) => (e.metadata as Record<string, unknown>)?.reason === "user_ended"
      ).length,
      expiredSessions: events.filter((e) => e.event === "session_expired").length,
      totalMessages: messages.length,
      totalToolCalls: toolCalls.reduce((sum, e) => {
        const count = (e.metadata as Record<string, unknown>)?.count;
        return sum + (typeof count === "number" ? count : 1);
      }, 0),
    };
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Log a generic event
 */
export const logEvent = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    event: v.string(),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const eventId = await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId,
      userId: args.userId,
      event: args.event,
      metadata: args.metadata,
      createdAt: Date.now(),
    });

    return eventId;
  },
});

/**
 * Log session start event
 */
export const logSessionStart = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    llmProvider: v.string(),
    mcpServers: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId,
      userId: args.userId,
      event: "session_start",
      metadata: {
        llmProvider: args.llmProvider,
        mcpServers: args.mcpServers,
      },
      createdAt: Date.now(),
    });
  },
});

/**
 * Log session end event
 */
export const logSessionEnd = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    reason: v.string(),
    messageCount: v.number(),
    toolCallCount: v.number(),
    duration: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId,
      userId: args.userId,
      event: "session_end",
      metadata: {
        reason: args.reason,
        messageCount: args.messageCount,
        toolCallCount: args.toolCallCount,
        duration: args.duration,
      },
      createdAt: Date.now(),
    });
  },
});

/**
 * Log message event
 */
export const logMessage = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    role: v.string(),
    contentLength: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId,
      userId: args.userId,
      event: "message",
      metadata: {
        role: args.role,
        contentLength: args.contentLength,
      },
      createdAt: Date.now(),
    });
  },
});

/**
 * Log tool call event
 */
export const logToolCall = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    toolName: v.string(),
    success: v.boolean(),
    duration: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("playgroundAnalytics", {
      sessionId: args.sessionId,
      userId: args.userId,
      event: "tool_call",
      metadata: {
        toolName: args.toolName,
        success: args.success,
        duration: args.duration,
      },
      createdAt: Date.now(),
    });
  },
});

/**
 * Delete old analytics (cleanup)
 */
export const deleteOldEvents = mutation({
  args: {
    olderThanDays: v.number(),
  },
  handler: async (ctx, args) => {
    const cutoff = Date.now() - args.olderThanDays * 24 * 60 * 60 * 1000;

    const oldEvents = await ctx.db
      .query("playgroundAnalytics")
      .withIndex("by_created")
      .filter((q) => q.lt(q.field("createdAt"), cutoff))
      .collect();

    for (const event of oldEvents) {
      await ctx.db.delete(event._id);
    }

    return { deletedCount: oldEvents.length };
  },
});
