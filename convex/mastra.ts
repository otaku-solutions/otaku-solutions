/**
 * Mastra Integration Convex Functions
 *
 * Provides storage backend for Mastra Memory:
 * - Thread management (conversations)
 * - Message storage with embeddings
 * - Resource storage
 * - Vector search for semantic recall
 *
 * Replaces: @mastra/pg PostgresStore and PgVector
 */

import { mutation, query, action } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Thread Operations
// ============================================

/**
 * Create a new thread
 */
export const createThread = mutation({
  args: {
    resourceId: v.optional(v.string()),
    title: v.optional(v.string()),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const threadId = await ctx.db.insert("mastraThreads", {
      resourceId: args.resourceId,
      title: args.title,
      metadata: args.metadata,
      createdAt: now,
      updatedAt: now,
    });

    return threadId;
  },
});

/**
 * Get a thread by ID
 */
export const getThread = query({
  args: { threadId: v.id("mastraThreads") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.threadId);
  },
});

/**
 * Get threads by resource ID
 */
export const getThreadsByResource = query({
  args: { resourceId: v.string() },
  handler: async (ctx, args) => {
    const threads = await ctx.db
      .query("mastraThreads")
      .withIndex("by_resource", (q) => q.eq("resourceId", args.resourceId))
      .collect();

    return threads;
  },
});

/**
 * Update a thread
 */
export const updateThread = mutation({
  args: {
    threadId: v.id("mastraThreads"),
    title: v.optional(v.string()),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const { threadId, ...updates } = args;

    await ctx.db.patch(threadId, {
      ...updates,
      updatedAt: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Delete a thread and its messages
 */
export const deleteThread = mutation({
  args: { threadId: v.id("mastraThreads") },
  handler: async (ctx, args) => {
    // Delete all messages in the thread
    const messages = await ctx.db
      .query("mastraMessages")
      .withIndex("by_thread", (q) => q.eq("threadId", args.threadId))
      .collect();

    for (const message of messages) {
      await ctx.db.delete(message._id);
    }

    // Delete the thread
    await ctx.db.delete(args.threadId);

    return { deletedMessages: messages.length };
  },
});

// ============================================
// Message Operations
// ============================================

/**
 * Add a message to a thread
 */
export const addMessage = mutation({
  args: {
    threadId: v.id("mastraThreads"),
    role: v.string(),
    content: v.string(),
    embedding: v.optional(v.array(v.float64())),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const messageId = await ctx.db.insert("mastraMessages", {
      threadId: args.threadId,
      role: args.role,
      content: args.content,
      embedding: args.embedding,
      metadata: args.metadata,
      createdAt: now,
    });

    // Update thread's updatedAt
    await ctx.db.patch(args.threadId, { updatedAt: now });

    return messageId;
  },
});

/**
 * Get messages for a thread
 */
export const getMessages = query({
  args: {
    threadId: v.id("mastraThreads"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 100;

    const messages = await ctx.db
      .query("mastraMessages")
      .withIndex("by_thread_created", (q) => q.eq("threadId", args.threadId))
      .order("asc")
      .take(limit);

    return messages;
  },
});

/**
 * Get last N messages for a thread
 */
export const getLastMessages = query({
  args: {
    threadId: v.id("mastraThreads"),
    count: v.number(),
  },
  handler: async (ctx, args) => {
    const messages = await ctx.db
      .query("mastraMessages")
      .withIndex("by_thread_created", (q) => q.eq("threadId", args.threadId))
      .order("desc")
      .take(args.count);

    // Return in ascending order
    return messages.reverse();
  },
});

/**
 * Add message with embedding (for semantic search)
 */
export const addMessageWithEmbedding = mutation({
  args: {
    threadId: v.id("mastraThreads"),
    role: v.string(),
    content: v.string(),
    embedding: v.array(v.float64()),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const messageId = await ctx.db.insert("mastraMessages", {
      threadId: args.threadId,
      role: args.role,
      content: args.content,
      embedding: args.embedding,
      metadata: args.metadata,
      createdAt: now,
    });

    await ctx.db.patch(args.threadId, { updatedAt: now });

    return messageId;
  },
});

/**
 * Update message embedding
 */
export const updateMessageEmbedding = mutation({
  args: {
    messageId: v.id("mastraMessages"),
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.messageId, { embedding: args.embedding });
    return { success: true };
  },
});

// ============================================
// Resource Operations
// ============================================

/**
 * Create or update a resource
 */
export const upsertResource = mutation({
  args: {
    type: v.string(),
    data: v.any(),
    metadata: v.optional(v.any()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Check for existing resource of this type
    const existing = await ctx.db
      .query("mastraResources")
      .withIndex("by_type", (q) => q.eq("type", args.type))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        data: args.data,
        metadata: args.metadata,
        updatedAt: now,
      });
      return { id: existing._id, updated: true };
    }

    const resourceId = await ctx.db.insert("mastraResources", {
      type: args.type,
      data: args.data,
      metadata: args.metadata,
      createdAt: now,
      updatedAt: now,
    });

    return { id: resourceId, updated: false };
  },
});

/**
 * Get a resource by type
 */
export const getResource = query({
  args: { type: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("mastraResources")
      .withIndex("by_type", (q) => q.eq("type", args.type))
      .first();
  },
});

/**
 * Delete a resource
 */
export const deleteResource = mutation({
  args: { resourceId: v.id("mastraResources") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.resourceId);
    return { success: true };
  },
});

// ============================================
// Vector Search (Semantic Recall)
// ============================================

/**
 * Search messages by vector similarity
 * Note: Requires vector index on mastraMessages table
 *
 * For now, this uses a simple cosine similarity calculation.
 * Once Convex vector search is enabled, this can be replaced with native vector search.
 */
export const searchByEmbedding = query({
  args: {
    embedding: v.array(v.float64()),
    threadId: v.optional(v.id("mastraThreads")),
    topK: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const topK = args.topK ?? 5;

    // Get all messages (or filter by thread)
    let messages;
    if (args.threadId) {
      const threadId = args.threadId; // TypeScript narrowing
      messages = await ctx.db
        .query("mastraMessages")
        .withIndex("by_thread", (q) => q.eq("threadId", threadId))
        .collect();
    } else {
      messages = await ctx.db.query("mastraMessages").collect();
    }

    // Filter messages with embeddings and calculate similarity
    const withSimilarity = messages
      .filter((m) => m.embedding && m.embedding.length > 0)
      .map((m) => ({
        ...m,
        similarity: cosineSimilarity(args.embedding, m.embedding!),
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, topK);

    return withSimilarity;
  },
});

/**
 * Get messages with context around semantic matches
 */
export const getMessagesWithContext = query({
  args: {
    threadId: v.id("mastraThreads"),
    messageIds: v.array(v.id("mastraMessages")),
    beforeCount: v.number(),
    afterCount: v.number(),
  },
  handler: async (ctx, args) => {
    const allMessages = await ctx.db
      .query("mastraMessages")
      .withIndex("by_thread_created", (q) => q.eq("threadId", args.threadId))
      .order("asc")
      .collect();

    const results: Array<{
      match: (typeof allMessages)[0];
      before: typeof allMessages;
      after: typeof allMessages;
    }> = [];

    for (const targetId of args.messageIds) {
      const index = allMessages.findIndex((m) => m._id === targetId);
      if (index === -1) continue;

      const match = allMessages[index];
      const before = allMessages.slice(
        Math.max(0, index - args.beforeCount),
        index
      );
      const after = allMessages.slice(index + 1, index + 1 + args.afterCount);

      results.push({ match, before, after });
    }

    return results;
  },
});

// ============================================
// Utility Functions
// ============================================

/**
 * Calculate cosine similarity between two vectors
 */
function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) return 0;

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dotProduct += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  return denominator === 0 ? 0 : dotProduct / denominator;
}

// ============================================
// Working Memory Operations
// ============================================

/**
 * Get working memory for a thread
 */
export const getWorkingMemory = query({
  args: { threadId: v.id("mastraThreads") },
  handler: async (ctx, args) => {
    const resource = await ctx.db
      .query("mastraResources")
      .withIndex("by_type", (q) => q.eq("type", `working_memory:${args.threadId}`))
      .first();

    return resource?.data ?? null;
  },
});

/**
 * Update working memory for a thread
 */
export const updateWorkingMemory = mutation({
  args: {
    threadId: v.id("mastraThreads"),
    data: v.any(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const type = `working_memory:${args.threadId}`;

    const existing = await ctx.db
      .query("mastraResources")
      .withIndex("by_type", (q) => q.eq("type", type))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        data: args.data,
        updatedAt: now,
      });
      return { id: existing._id };
    }

    const id = await ctx.db.insert("mastraResources", {
      type,
      data: args.data,
      createdAt: now,
      updatedAt: now,
    });

    return { id };
  },
});
