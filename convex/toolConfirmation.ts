/**
 * Tool Confirmation Convex Functions
 *
 * Manages tool auto-approval preferences and confirmation events.
 * Replaces: src/app/api/playground/confirmation/route.ts
 * And: src/mastra/orchestration/confirmation-manager.ts
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// Queries
// ============================================

/**
 * Get all preferences for a user
 */
export const getUserPreferences = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const preferences = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    return preferences;
  },
});

/**
 * Get preference for a specific tool
 */
export const getToolPreference = query({
  args: {
    userId: v.string(),
    toolName: v.string(),
  },
  handler: async (ctx, args) => {
    const preferences = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user_tool", (q) =>
        q.eq("userId", args.userId).eq("toolName", args.toolName)
      )
      .first();

    return preferences;
  },
});

/**
 * Get preference for a tool category
 */
export const getCategoryPreference = query({
  args: {
    userId: v.string(),
    category: v.string(),
  },
  handler: async (ctx, args) => {
    const preferences = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    // Find by category
    return preferences.find((p) => p.category === args.category && !p.toolName);
  },
});

/**
 * Check if a tool should be auto-approved
 */
export const shouldAutoApprove = query({
  args: {
    userId: v.string(),
    toolName: v.string(),
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    // Check specific tool preference first
    const toolPref = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user_tool", (q) =>
        q.eq("userId", args.userId).eq("toolName", args.toolName)
      )
      .first();

    if (toolPref) {
      return {
        autoAction: toolPref.decision === "always_approve" ? "approve" : "deny",
        source: "tool",
      };
    }

    // Check category preference
    if (args.category) {
      const categoryPrefs = await ctx.db
        .query("toolConfirmationPreferences")
        .withIndex("by_user", (q) => q.eq("userId", args.userId))
        .collect();

      const categoryPref = categoryPrefs.find(
        (p) => p.category === args.category && !p.toolName
      );

      if (categoryPref) {
        return {
          autoAction: categoryPref.decision === "always_approve" ? "approve" : "deny",
          source: "category",
        };
      }
    }

    // No auto-action, requires confirmation
    return { autoAction: null, source: null };
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Save or update a tool preference
 */
export const savePreference = mutation({
  args: {
    userId: v.string(),
    toolName: v.optional(v.string()),
    category: v.optional(v.string()),
    decision: v.string(), // "always_approve" | "always_deny"
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Check for existing preference
    let existing;
    if (args.toolName) {
      existing = await ctx.db
        .query("toolConfirmationPreferences")
        .withIndex("by_user_tool", (q) =>
          q.eq("userId", args.userId).eq("toolName", args.toolName)
        )
        .first();
    } else if (args.category) {
      const allPrefs = await ctx.db
        .query("toolConfirmationPreferences")
        .withIndex("by_user", (q) => q.eq("userId", args.userId))
        .collect();
      existing = allPrefs.find((p) => p.category === args.category && !p.toolName);
    }

    if (existing) {
      // Update existing
      await ctx.db.patch(existing._id, {
        decision: args.decision,
        updatedAt: now,
      });
      return { id: existing._id, updated: true };
    } else {
      // Create new
      const id = await ctx.db.insert("toolConfirmationPreferences", {
        userId: args.userId,
        toolName: args.toolName,
        category: args.category,
        decision: args.decision,
        createdAt: now,
        updatedAt: now,
      });
      return { id, updated: false };
    }
  },
});

/**
 * Delete a preference
 */
export const deletePreference = mutation({
  args: { preferenceId: v.id("toolConfirmationPreferences") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.preferenceId);
    return { success: true };
  },
});

/**
 * Delete preference by tool name
 */
export const deletePreferenceByTool = mutation({
  args: {
    userId: v.string(),
    toolName: v.string(),
  },
  handler: async (ctx, args) => {
    const preference = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user_tool", (q) =>
        q.eq("userId", args.userId).eq("toolName", args.toolName)
      )
      .first();

    if (preference) {
      await ctx.db.delete(preference._id);
      return { success: true, deleted: true };
    }

    return { success: true, deleted: false };
  },
});

/**
 * Clear all preferences for a user
 */
export const clearUserPreferences = mutation({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const preferences = await ctx.db
      .query("toolConfirmationPreferences")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();

    for (const pref of preferences) {
      await ctx.db.delete(pref._id);
    }

    return { deletedCount: preferences.length };
  },
});

/**
 * Log a confirmation event
 */
export const logConfirmationEvent = mutation({
  args: {
    sessionId: v.string(),
    userId: v.string(),
    toolName: v.string(),
    args: v.optional(v.any()),
    decision: v.string(), // "approved" | "denied" | "always_approve" | "always_deny"
    responseTime: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const eventId = await ctx.db.insert("toolConfirmationEvents", {
      sessionId: args.sessionId,
      userId: args.userId,
      toolName: args.toolName,
      args: args.args,
      decision: args.decision,
      responseTime: args.responseTime,
      createdAt: now,
    });

    return eventId;
  },
});

/**
 * Get confirmation events for a session
 */
export const getSessionEvents = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const events = await ctx.db
      .query("toolConfirmationEvents")
      .withIndex("by_session", (q) => q.eq("sessionId", args.sessionId))
      .collect();

    return events;
  },
});
