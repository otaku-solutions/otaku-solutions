/**
 * Playground Message Convex Functions
 *
 * Manages chat messages within playground sessions.
 * Replaces Prisma operations in: src/app/api/playground/chat/route.ts
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Queries
// ============================================

/**
 * Get all messages for a session
 */
export const getMessages = query({
  args: {
    sessionId: v.id("playgroundSessions"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 100;

    const messages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session_created", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .take(limit);

    return messages;
  },
});

/**
 * Get messages after a specific index (for checkpoint restore)
 */
export const getMessagesAfterIndex = query({
  args: {
    sessionId: v.id("playgroundSessions"),
    afterIndex: v.number(),
  },
  handler: async (ctx, args) => {
    const allMessages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session_created", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .collect();

    return allMessages.slice(args.afterIndex);
  },
});

/**
 * Get message count for a session
 */
export const getMessageCount = query({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const messages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    return messages.length;
  },
});

/**
 * Get a single message by ID
 */
export const getMessage = query({
  args: { messageId: v.id("playgroundMessages") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.messageId);
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Create a user message
 */
export const createUserMessage = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Verify session exists and is active
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }
    if (session.endedAt !== undefined || session.expiresAt < now) {
      throw new Error("Session has expired");
    }

    // Create message
    const messageId = await ctx.db.insert("playgroundMessages", {
      sessionId: args.sessionId,
      role: "user",
      content: args.content,
      createdAt: now,
    });

    // Increment message count
    await ctx.db.patch(args.sessionId, {
      messageCount: session.messageCount + 1,
    });

    return messageId;
  },
});

/**
 * Create an assistant message
 */
export const createAssistantMessage = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    content: v.string(),
    toolsUsed: v.optional(v.any()), // Array of tool call objects
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Verify session exists
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    // Create message
    const messageId = await ctx.db.insert("playgroundMessages", {
      sessionId: args.sessionId,
      role: "assistant",
      content: args.content,
      toolsUsed: args.toolsUsed,
      createdAt: now,
    });

    // Increment message count and optionally tool call count
    const toolCallCount = args.toolsUsed
      ? Array.isArray(args.toolsUsed)
        ? args.toolsUsed.length
        : 1
      : 0;

    await ctx.db.patch(args.sessionId, {
      messageCount: session.messageCount + 1,
      toolCallCount: session.toolCallCount + toolCallCount,
    });

    // Log analytics for tool calls
    if (toolCallCount > 0) {
      await ctx.db.insert("playgroundAnalytics", {
        sessionId: args.sessionId.toString(),
        userId: session.userId.toString(),
        event: "tool_call",
        metadata: {
          toolsUsed: args.toolsUsed,
          count: toolCallCount,
        },
        createdAt: now,
      });
    }

    return messageId;
  },
});

/**
 * Create a system message
 */
export const createSystemMessage = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const messageId = await ctx.db.insert("playgroundMessages", {
      sessionId: args.sessionId,
      role: "system",
      content: args.content,
      createdAt: now,
    });

    return messageId;
  },
});

/**
 * Update message content (for streaming)
 */
export const updateMessageContent = mutation({
  args: {
    messageId: v.id("playgroundMessages"),
    content: v.string(),
    toolsUsed: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const message = await ctx.db.get(args.messageId);
    if (!message) {
      throw new Error("Message not found");
    }

    const updates: { content: string; toolsUsed?: unknown } = {
      content: args.content,
    };

    if (args.toolsUsed !== undefined) {
      updates.toolsUsed = args.toolsUsed;
    }

    await ctx.db.patch(args.messageId, updates);

    return { success: true };
  },
});

/**
 * Delete messages after a specific point (for checkpoint restore)
 */
export const deleteMessagesAfterIndex = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    afterIndex: v.number(),
  },
  handler: async (ctx, args) => {
    const allMessages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session_created", (q) => q.eq("sessionId", args.sessionId))
      .order("asc")
      .collect();

    // Delete messages after the index
    const messagesToDelete = allMessages.slice(args.afterIndex);
    for (const message of messagesToDelete) {
      await ctx.db.delete(message._id);
    }

    // Update session message count
    const session = await ctx.db.get(args.sessionId);
    if (session) {
      await ctx.db.patch(args.sessionId, {
        messageCount: args.afterIndex,
      });
    }

    return { deletedCount: messagesToDelete.length };
  },
});

/**
 * Bulk create messages (for importing conversations)
 */
export const bulkCreateMessages = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    messages: v.array(
      v.object({
        role: v.string(),
        content: v.string(),
        toolsUsed: v.optional(v.any()),
        createdAt: v.optional(v.number()),
      })
    ),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const messageIds: string[] = [];

    for (let i = 0; i < args.messages.length; i++) {
      const msg = args.messages[i];
      const messageId = await ctx.db.insert("playgroundMessages", {
        sessionId: args.sessionId,
        role: msg.role,
        content: msg.content,
        toolsUsed: msg.toolsUsed,
        createdAt: msg.createdAt ?? now + i, // Preserve order
      });
      messageIds.push(messageId);
    }

    // Update session message count
    const session = await ctx.db.get(args.sessionId);
    if (session) {
      await ctx.db.patch(args.sessionId, {
        messageCount: session.messageCount + args.messages.length,
      });
    }

    return { messageIds };
  },
});
