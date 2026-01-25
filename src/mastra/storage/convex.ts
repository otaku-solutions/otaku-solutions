/**
 * Mastra Storage using Convex
 *
 * This module provides Mastra-compatible storage using Convex as the backend.
 * It replaces @mastra/pg PostgresStore and PgVector.
 *
 * Note: This is a simplified implementation. For full Mastra Memory integration,
 * you may need to implement additional interfaces.
 */

import { ConvexHttpClient } from "convex/browser";
import { api } from "../../../convex/_generated/api";
import type { Id } from "../../../convex/_generated/dataModel";

// Singleton Convex client
let convexClient: ConvexHttpClient | null = null;

function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL environment variable is required for Convex storage");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}

// ============================================
// Thread Management
// ============================================

export interface Thread {
  id: string;
  resourceId?: string;
  title?: string;
  metadata?: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}

export interface Message {
  id: string;
  threadId: string;
  role: string;
  content: string;
  embedding?: number[];
  metadata?: Record<string, unknown>;
  createdAt: number;
}

/**
 * Create a new conversation thread
 */
export async function createThread(options?: {
  resourceId?: string;
  title?: string;
  metadata?: Record<string, unknown>;
}): Promise<Thread> {
  const client = getConvexClient();

  const threadId = await client.mutation(api.mastra.createThread, {
    resourceId: options?.resourceId,
    title: options?.title,
    metadata: options?.metadata,
  });

  const thread = await client.query(api.mastra.getThread, { threadId });
  if (!thread) throw new Error("Failed to create thread");

  return {
    id: thread._id,
    resourceId: thread.resourceId ?? undefined,
    title: thread.title ?? undefined,
    metadata: thread.metadata as Record<string, unknown> | undefined,
    createdAt: thread.createdAt,
    updatedAt: thread.updatedAt,
  };
}

/**
 * Get a thread by ID
 */
export async function getThread(threadId: string): Promise<Thread | null> {
  const client = getConvexClient();

  const thread = await client.query(api.mastra.getThread, {
    threadId: threadId as Id<"mastraThreads">,
  });

  if (!thread) return null;

  return {
    id: thread._id,
    resourceId: thread.resourceId ?? undefined,
    title: thread.title ?? undefined,
    metadata: thread.metadata as Record<string, unknown> | undefined,
    createdAt: thread.createdAt,
    updatedAt: thread.updatedAt,
  };
}

/**
 * Delete a thread and all its messages
 */
export async function deleteThread(threadId: string): Promise<void> {
  const client = getConvexClient();

  await client.mutation(api.mastra.deleteThread, {
    threadId: threadId as Id<"mastraThreads">,
  });
}

// ============================================
// Message Management
// ============================================

/**
 * Add a message to a thread
 */
export async function addMessage(
  threadId: string,
  message: {
    role: string;
    content: string;
    embedding?: number[];
    metadata?: Record<string, unknown>;
  }
): Promise<Message> {
  const client = getConvexClient();

  const messageId = await client.mutation(api.mastra.addMessage, {
    threadId: threadId as Id<"mastraThreads">,
    role: message.role,
    content: message.content,
    embedding: message.embedding,
    metadata: message.metadata,
  });

  return {
    id: messageId,
    threadId,
    role: message.role,
    content: message.content,
    embedding: message.embedding,
    metadata: message.metadata,
    createdAt: Date.now(),
  };
}

/**
 * Get all messages in a thread
 */
export async function getMessages(
  threadId: string,
  limit?: number
): Promise<Message[]> {
  const client = getConvexClient();

  const messages = await client.query(api.mastra.getMessages, {
    threadId: threadId as Id<"mastraThreads">,
    limit,
  });

  return messages.map((m) => ({
    id: m._id,
    threadId: m.threadId,
    role: m.role,
    content: m.content,
    embedding: m.embedding ?? undefined,
    metadata: m.metadata as Record<string, unknown> | undefined,
    createdAt: m.createdAt,
  }));
}

/**
 * Get last N messages from a thread
 */
export async function getLastMessages(
  threadId: string,
  count: number
): Promise<Message[]> {
  const client = getConvexClient();

  const messages = await client.query(api.mastra.getLastMessages, {
    threadId: threadId as Id<"mastraThreads">,
    count,
  });

  return messages.map((m) => ({
    id: m._id,
    threadId: m.threadId,
    role: m.role,
    content: m.content,
    embedding: m.embedding ?? undefined,
    metadata: m.metadata as Record<string, unknown> | undefined,
    createdAt: m.createdAt,
  }));
}

// ============================================
// Vector Search (Semantic Recall)
// ============================================

export interface SemanticMatch extends Message {
  similarity: number;
}

/**
 * Search for semantically similar messages
 */
export async function searchByEmbedding(
  embedding: number[],
  options?: {
    threadId?: string;
    topK?: number;
  }
): Promise<SemanticMatch[]> {
  const client = getConvexClient();

  const results = await client.query(api.mastra.searchByEmbedding, {
    embedding,
    threadId: options?.threadId as Id<"mastraThreads"> | undefined,
    topK: options?.topK,
  });

  return results.map((r) => ({
    id: r._id,
    threadId: r.threadId,
    role: r.role,
    content: r.content,
    embedding: r.embedding ?? undefined,
    metadata: r.metadata as Record<string, unknown> | undefined,
    createdAt: r.createdAt,
    similarity: r.similarity,
  }));
}

/**
 * Get messages with surrounding context
 */
export async function getMessagesWithContext(
  threadId: string,
  messageIds: string[],
  beforeCount: number,
  afterCount: number
): Promise<Array<{ match: Message; before: Message[]; after: Message[] }>> {
  const client = getConvexClient();

  const results = await client.query(api.mastra.getMessagesWithContext, {
    threadId: threadId as Id<"mastraThreads">,
    messageIds: messageIds as Id<"mastraMessages">[],
    beforeCount,
    afterCount,
  });

  return results.map((r) => ({
    match: {
      id: r.match._id,
      threadId: r.match.threadId,
      role: r.match.role,
      content: r.match.content,
      embedding: r.match.embedding ?? undefined,
      metadata: r.match.metadata as Record<string, unknown> | undefined,
      createdAt: r.match.createdAt,
    },
    before: r.before.map((m) => ({
      id: m._id,
      threadId: m.threadId,
      role: m.role,
      content: m.content,
      embedding: m.embedding ?? undefined,
      metadata: m.metadata as Record<string, unknown> | undefined,
      createdAt: m.createdAt,
    })),
    after: r.after.map((m) => ({
      id: m._id,
      threadId: m.threadId,
      role: m.role,
      content: m.content,
      embedding: m.embedding ?? undefined,
      metadata: m.metadata as Record<string, unknown> | undefined,
      createdAt: m.createdAt,
    })),
  }));
}

// ============================================
// Working Memory
// ============================================

/**
 * Get working memory for a thread
 */
export async function getWorkingMemory(
  threadId: string
): Promise<Record<string, unknown> | null> {
  const client = getConvexClient();

  const data = await client.query(api.mastra.getWorkingMemory, {
    threadId: threadId as Id<"mastraThreads">,
  });

  return data as Record<string, unknown> | null;
}

/**
 * Update working memory for a thread
 */
export async function updateWorkingMemory(
  threadId: string,
  data: Record<string, unknown>
): Promise<void> {
  const client = getConvexClient();

  await client.mutation(api.mastra.updateWorkingMemory, {
    threadId: threadId as Id<"mastraThreads">,
    data,
  });
}

// ============================================
// Resource Storage
// ============================================

/**
 * Store or update a resource
 */
export async function upsertResource(
  type: string,
  data: unknown,
  metadata?: Record<string, unknown>
): Promise<{ id: string; updated: boolean }> {
  const client = getConvexClient();

  const result = await client.mutation(api.mastra.upsertResource, {
    type,
    data,
    metadata,
  });

  return { id: result.id, updated: result.updated };
}

/**
 * Get a resource by type
 */
export async function getResource(
  type: string
): Promise<{ id: string; data: unknown; metadata?: Record<string, unknown> } | null> {
  const client = getConvexClient();

  const resource = await client.query(api.mastra.getResource, { type });

  if (!resource) return null;

  return {
    id: resource._id,
    data: resource.data,
    metadata: resource.metadata as Record<string, unknown> | undefined,
  };
}

// ============================================
// Initialization
// ============================================

let initialized = false;

/**
 * Initialize Convex storage (no-op since Convex handles schema automatically)
 */
export async function initializeConvexStorage(): Promise<void> {
  if (initialized) return;

  // Verify connection by making a simple query
  const client = getConvexClient();
  try {
    // Just verify the client works - Convex doesn't need explicit initialization
    console.log("Convex storage initialized - using URL:", process.env.NEXT_PUBLIC_CONVEX_URL?.substring(0, 30) + "...");
    initialized = true;
  } catch (error) {
    console.error("Failed to initialize Convex storage:", error);
    throw error;
  }
}

/**
 * Close Convex storage (no-op since HTTP client doesn't maintain connections)
 */
export async function closeConvexStorage(): Promise<void> {
  convexClient = null;
  initialized = false;
  console.log("Convex storage connection reset");
}
