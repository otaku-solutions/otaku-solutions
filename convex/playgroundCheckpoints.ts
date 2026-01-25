/**
 * Playground Checkpoint Convex Functions
 *
 * Manages conversation checkpoints for restore functionality.
 * Replaces: src/app/api/playground/checkpoints/route.ts
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Queries
// ============================================

/**
 * Get all checkpoints for a session
 */
export const getCheckpoints = query({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const checkpoints = await ctx.db
      .query("playgroundCheckpoints")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .order("desc")
      .collect();

    return checkpoints;
  },
});

/**
 * Get a single checkpoint by ID
 */
export const getCheckpoint = query({
  args: { checkpointId: v.id("playgroundCheckpoints") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.checkpointId);
  },
});

/**
 * Get checkpoint with session info (for verification)
 */
export const getCheckpointWithSession = query({
  args: { checkpointId: v.id("playgroundCheckpoints") },
  handler: async (ctx, args) => {
    const checkpoint = await ctx.db.get(args.checkpointId);
    if (!checkpoint) return null;

    const session = await ctx.db.get(checkpoint.sessionId);
    return { checkpoint, session };
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Create a new checkpoint
 */
export const createCheckpoint = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    title: v.string(),
    messageIndex: v.number(),
    messageCount: v.number(),
    provider: v.string(),
    isAutoSaved: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Verify session exists
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    const checkpointId = await ctx.db.insert("playgroundCheckpoints", {
      sessionId: args.sessionId,
      title: args.title,
      messageIndex: args.messageIndex,
      messageCount: args.messageCount,
      provider: args.provider,
      isAutoSaved: args.isAutoSaved ?? false,
      createdAt: now,
    });

    return checkpointId;
  },
});

/**
 * Auto-save checkpoint (every N messages)
 */
export const autoSaveCheckpoint = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    messageCount: v.number(),
    provider: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Get existing auto-saved checkpoints
    const existingCheckpoints = await ctx.db
      .query("playgroundCheckpoints")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    const autoSavedCount = existingCheckpoints.filter((c) => c.isAutoSaved).length;

    // Limit auto-saved checkpoints to 10
    if (autoSavedCount >= 10) {
      // Delete oldest auto-saved checkpoint
      const oldest = existingCheckpoints
        .filter((c) => c.isAutoSaved)
        .sort((a, b) => a.createdAt - b.createdAt)[0];

      if (oldest) {
        await ctx.db.delete(oldest._id);
      }
    }

    // Create new auto-saved checkpoint
    const checkpointId = await ctx.db.insert("playgroundCheckpoints", {
      sessionId: args.sessionId,
      title: `Auto-save at ${args.messageCount} messages`,
      messageIndex: args.messageCount,
      messageCount: args.messageCount,
      provider: args.provider,
      isAutoSaved: true,
      createdAt: now,
    });

    return checkpointId;
  },
});

/**
 * Delete a checkpoint
 */
export const deleteCheckpoint = mutation({
  args: {
    checkpointId: v.id("playgroundCheckpoints"),
    userId: v.string(), // For ownership verification
  },
  handler: async (ctx, args) => {
    const checkpoint = await ctx.db.get(args.checkpointId);
    if (!checkpoint) {
      throw new Error("Checkpoint not found");
    }

    // Verify ownership via session
    const session = await ctx.db.get(checkpoint.sessionId);
    if (!session || session.userId.toString() !== args.userId) {
      throw new Error("Not authorized to delete this checkpoint");
    }

    await ctx.db.delete(args.checkpointId);

    return { success: true };
  },
});

/**
 * Update checkpoint title
 */
export const updateCheckpointTitle = mutation({
  args: {
    checkpointId: v.id("playgroundCheckpoints"),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const checkpoint = await ctx.db.get(args.checkpointId);
    if (!checkpoint) {
      throw new Error("Checkpoint not found");
    }

    await ctx.db.patch(args.checkpointId, { title: args.title });

    return { success: true };
  },
});

/**
 * Restore to a checkpoint (deletes messages after checkpoint)
 */
export const restoreToCheckpoint = mutation({
  args: {
    checkpointId: v.id("playgroundCheckpoints"),
  },
  handler: async (ctx, args) => {
    const checkpoint = await ctx.db.get(args.checkpointId);
    if (!checkpoint) {
      throw new Error("Checkpoint not found");
    }

    // Get all messages for the session
    const allMessages = await ctx.db
      .query("playgroundMessages")
      .withIndex("by_session_created", (q) => q.eq("sessionId", checkpoint.sessionId))
      .order("asc")
      .collect();

    // Delete messages after the checkpoint index
    const messagesToDelete = allMessages.slice(checkpoint.messageIndex);
    for (const message of messagesToDelete) {
      // Also delete any attachments for this message
      const attachments = await ctx.db
        .query("playgroundAttachments")
        .withIndex("by_message", (q) => q.eq("messageId", message._id))
        .collect();

      for (const attachment of attachments) {
        await ctx.db.delete(attachment._id);
      }

      await ctx.db.delete(message._id);
    }

    // Update session message count
    const session = await ctx.db.get(checkpoint.sessionId);
    if (session) {
      await ctx.db.patch(checkpoint.sessionId, {
        messageCount: checkpoint.messageIndex,
        llmProvider: checkpoint.provider,
      });
    }

    // Delete checkpoints created after this one
    const laterCheckpoints = await ctx.db
      .query("playgroundCheckpoints")
      .withIndex("by_session", (q) => q.eq("sessionId", checkpoint.sessionId))
      .collect();

    for (const cp of laterCheckpoints) {
      if (cp.createdAt > checkpoint.createdAt && cp._id !== args.checkpointId) {
        await ctx.db.delete(cp._id);
      }
    }

    return {
      success: true,
      deletedMessages: messagesToDelete.length,
    };
  },
});
