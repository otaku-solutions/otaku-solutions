/**
 * Playground Attachment Convex Functions
 *
 * Manages file attachments using Convex file storage.
 * Replaces: src/app/api/playground/upload/route.ts
 *
 * Key difference from Prisma:
 * - Files stored in Convex storage (not BYTEA)
 * - References stored as v.id("_storage")
 * - URLs generated on demand
 */

import { mutation, query, action } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Queries
// ============================================

/**
 * Get all attachments for a session
 */
export const getSessionAttachments = query({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const attachments = await ctx.db
      .query("playgroundAttachments")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    // Generate URLs for each attachment
    const attachmentsWithUrls = await Promise.all(
      attachments.map(async (attachment) => {
        const url = await ctx.storage.getUrl(attachment.storageId);
        return { ...attachment, url };
      })
    );

    return attachmentsWithUrls;
  },
});

/**
 * Get attachments for a specific message
 */
export const getMessageAttachments = query({
  args: { messageId: v.id("playgroundMessages") },
  handler: async (ctx, args) => {
    const attachments = await ctx.db
      .query("playgroundAttachments")
      .withIndex("by_message", (q) => q.eq("messageId", args.messageId))
      .collect();

    const attachmentsWithUrls = await Promise.all(
      attachments.map(async (attachment) => {
        const url = await ctx.storage.getUrl(attachment.storageId);
        return { ...attachment, url };
      })
    );

    return attachmentsWithUrls;
  },
});

/**
 * Get a single attachment by ID
 */
export const getAttachment = query({
  args: { attachmentId: v.id("playgroundAttachments") },
  handler: async (ctx, args) => {
    const attachment = await ctx.db.get(args.attachmentId);
    if (!attachment) return null;

    const url = await ctx.storage.getUrl(attachment.storageId);
    return { ...attachment, url };
  },
});

/**
 * Get attachments marked for AI context
 */
export const getAIAttachments = query({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const attachments = await ctx.db
      .query("playgroundAttachments")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    // Filter for sendToAI = true
    const aiAttachments = attachments.filter((a) => a.sendToAI);

    const attachmentsWithUrls = await Promise.all(
      aiAttachments.map(async (attachment) => {
        const url = await ctx.storage.getUrl(attachment.storageId);
        return { ...attachment, url };
      })
    );

    return attachmentsWithUrls;
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Generate an upload URL for file upload
 * Client uses this URL to POST the file directly to Convex storage
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Save attachment metadata after file upload
 */
export const saveAttachment = mutation({
  args: {
    sessionId: v.id("playgroundSessions"),
    messageId: v.optional(v.id("playgroundMessages")),
    storageId: v.id("_storage"),
    filename: v.string(),
    mimeType: v.string(),
    size: v.number(),
    sendToAI: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Verify session exists
    const session = await ctx.db.get(args.sessionId);
    if (!session) {
      throw new Error("Session not found");
    }

    const attachmentId = await ctx.db.insert("playgroundAttachments", {
      sessionId: args.sessionId,
      messageId: args.messageId,
      storageId: args.storageId,
      filename: args.filename,
      mimeType: args.mimeType,
      size: args.size,
      sendToAI: args.sendToAI ?? false,
      createdAt: now,
    });

    // Get the URL for the uploaded file
    const url = await ctx.storage.getUrl(args.storageId);

    return { attachmentId, url };
  },
});

/**
 * Update attachment sendToAI flag
 */
export const toggleSendToAI = mutation({
  args: {
    attachmentId: v.id("playgroundAttachments"),
    sendToAI: v.boolean(),
  },
  handler: async (ctx, args) => {
    const attachment = await ctx.db.get(args.attachmentId);
    if (!attachment) {
      throw new Error("Attachment not found");
    }

    await ctx.db.patch(args.attachmentId, { sendToAI: args.sendToAI });

    return { success: true };
  },
});

/**
 * Link attachment to a message
 */
export const linkToMessage = mutation({
  args: {
    attachmentId: v.id("playgroundAttachments"),
    messageId: v.id("playgroundMessages"),
  },
  handler: async (ctx, args) => {
    const attachment = await ctx.db.get(args.attachmentId);
    if (!attachment) {
      throw new Error("Attachment not found");
    }

    await ctx.db.patch(args.attachmentId, { messageId: args.messageId });

    return { success: true };
  },
});

/**
 * Delete an attachment
 */
export const deleteAttachment = mutation({
  args: {
    attachmentId: v.id("playgroundAttachments"),
    userId: v.string(), // For ownership verification
  },
  handler: async (ctx, args) => {
    const attachment = await ctx.db.get(args.attachmentId);
    if (!attachment) {
      throw new Error("Attachment not found");
    }

    // Verify ownership via session
    const session = await ctx.db.get(attachment.sessionId);
    if (!session || session.userId.toString() !== args.userId) {
      throw new Error("Not authorized to delete this attachment");
    }

    // Delete from storage
    await ctx.storage.delete(attachment.storageId);

    // Delete metadata
    await ctx.db.delete(args.attachmentId);

    return { success: true };
  },
});

/**
 * Delete all attachments for a session
 */
export const deleteSessionAttachments = mutation({
  args: { sessionId: v.id("playgroundSessions") },
  handler: async (ctx, args) => {
    const attachments = await ctx.db
      .query("playgroundAttachments")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    for (const attachment of attachments) {
      await ctx.storage.delete(attachment.storageId);
      await ctx.db.delete(attachment._id);
    }

    return { deletedCount: attachments.length };
  },
});

// ============================================
// Actions (for file processing)
// ============================================

/**
 * Get file content as base64 (for AI processing)
 */
export const getFileAsBase64 = action({
  args: { storageId: v.id("_storage") },
  handler: async (ctx, args) => {
    const blob = await ctx.storage.get(args.storageId);
    if (!blob) {
      throw new Error("File not found");
    }

    const arrayBuffer = await blob.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    return {
      base64,
      mimeType: blob.type,
      size: blob.size,
    };
  },
});
