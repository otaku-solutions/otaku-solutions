import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Get an invite by its unique token
 */
export const getByToken = query({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const invite = await ctx.db
      .query("testimonialInvites")
      .withIndex("by_token", (q) => q.eq("token", token))
      .first();

    if (!invite) return null;

    // Check if expired (return computed status, don't persist in query)
    const now = Date.now();
    if (invite.expiresAt < now && invite.status === "pending") {
      return { ...invite, status: "expired" as const };
    }

    return invite;
  },
});

/**
 * List all invites (admin)
 */
export const listAll = query({
  args: {
    status: v.optional(v.string()),
  },
  handler: async (ctx, { status }) => {
    let invites;

    if (status) {
      invites = await ctx.db
        .query("testimonialInvites")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .collect();
    } else {
      invites = await ctx.db
        .query("testimonialInvites")
        .order("desc")
        .collect();
    }

    return invites;
  },
});

/**
 * Create a new invite
 */
export const create = mutation({
  args: {
    email: v.string(),
    name: v.optional(v.string()),
    token: v.string(),
    sentBy: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, { email, name, token, sentBy, notes }) => {
    const now = Date.now();
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;

    const inviteId = await ctx.db.insert("testimonialInvites", {
      email,
      name,
      token,
      status: "pending",
      sentAt: now,
      expiresAt: now + thirtyDays,
      sentBy,
      notes,
    });

    return inviteId;
  },
});

/**
 * Mark invite as opened (when user clicks link)
 */
export const markOpened = mutation({
  args: { token: v.string() },
  handler: async (ctx, { token }) => {
    const invite = await ctx.db
      .query("testimonialInvites")
      .withIndex("by_token", (q) => q.eq("token", token))
      .first();

    if (!invite) return null;

    // Only update if status is pending
    if (invite.status === "pending") {
      await ctx.db.patch(invite._id, {
        status: "opened",
        openedAt: Date.now(),
      });
    }

    return invite._id;
  },
});

/**
 * Mark invite as completed (when testimonial is submitted)
 */
export const markCompleted = mutation({
  args: { inviteId: v.id("testimonialInvites") },
  handler: async (ctx, { inviteId }) => {
    await ctx.db.patch(inviteId, {
      status: "completed",
      completedAt: Date.now(),
    });
  },
});

/**
 * Delete an invite
 */
export const deleteInvite = mutation({
  args: { inviteId: v.id("testimonialInvites") },
  handler: async (ctx, { inviteId }) => {
    await ctx.db.delete(inviteId);
  },
});

/**
 * Get invite stats for admin dashboard
 */
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("testimonialInvites").collect();

    const now = Date.now();
    const stats = {
      total: all.length,
      pending: 0,
      opened: 0,
      completed: 0,
      expired: 0,
    };

    for (const invite of all) {
      if (invite.status === "completed") {
        stats.completed++;
      } else if (invite.status === "opened") {
        stats.opened++;
      } else if (invite.expiresAt < now || invite.status === "expired") {
        stats.expired++;
      } else {
        stats.pending++;
      }
    }

    return stats;
  },
});
