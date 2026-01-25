import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// ============================================
// Public Queries
// ============================================

/**
 * List approved ideas for public display
 */
export const listApproved = query({
  args: {
    category: v.optional(v.string()),
  },
  handler: async (ctx, { category }) => {
    let ideas = await ctx.db
      .query("ideas")
      .withIndex("by_status", (q) => q.eq("status", "approved"))
      .order("desc")
      .collect();

    // Filter by category if provided
    if (category && category !== "all") {
      ideas = ideas.filter((idea) => idea.category === category);
    }

    // Get metrics for each idea
    const withMetrics = await Promise.all(
      ideas.map(async (idea) => {
        const metrics = await ctx.db
          .query("ideaMetrics")
          .withIndex("by_idea", (q) => q.eq("ideaId", idea._id))
          .first();

        return {
          ...idea,
          likes: metrics?.likes ?? 0,
          dislikes: metrics?.dislikes ?? 0,
        };
      })
    );

    return withMetrics;
  },
});

/**
 * Get a single idea by ID with metrics
 */
export const getById = query({
  args: { id: v.id("ideas") },
  handler: async (ctx, { id }) => {
    const idea = await ctx.db.get(id);
    if (!idea) return null;

    const metrics = await ctx.db
      .query("ideaMetrics")
      .withIndex("by_idea", (q) => q.eq("ideaId", id))
      .first();

    return {
      ...idea,
      likes: metrics?.likes ?? 0,
      dislikes: metrics?.dislikes ?? 0,
    };
  },
});

/**
 * Get visitor's vote for an idea
 */
export const getVisitorVote = query({
  args: {
    ideaId: v.id("ideas"),
    visitorId: v.string(),
  },
  handler: async (ctx, { ideaId, visitorId }) => {
    const vote = await ctx.db
      .query("ideaVotes")
      .withIndex("by_idea_visitor", (q) =>
        q.eq("ideaId", ideaId).eq("visitorId", visitorId)
      )
      .first();

    return vote?.voteType ?? null;
  },
});

// ============================================
// Admin Queries
// ============================================

/**
 * List all ideas with optional filters (admin)
 */
export const listAll = query({
  args: {
    status: v.optional(v.string()),
    category: v.optional(v.string()),
  },
  handler: async (ctx, { status, category }) => {
    let ideas;

    if (status && status !== "all") {
      ideas = await ctx.db
        .query("ideas")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .collect();
    } else {
      ideas = await ctx.db.query("ideas").order("desc").collect();
    }

    // Filter by category if provided
    if (category && category !== "all") {
      ideas = ideas.filter((idea) => idea.category === category);
    }

    // Get metrics for each idea
    const withMetrics = await Promise.all(
      ideas.map(async (idea) => {
        const metrics = await ctx.db
          .query("ideaMetrics")
          .withIndex("by_idea", (q) => q.eq("ideaId", idea._id))
          .first();

        return {
          ...idea,
          likes: metrics?.likes ?? 0,
          dislikes: metrics?.dislikes ?? 0,
        };
      })
    );

    return withMetrics;
  },
});

/**
 * Get stats for admin dashboard
 */
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("ideas").collect();

    const stats = {
      total: all.length,
      pending: 0,
      approved: 0,
      rejected: 0,
      implemented: 0,
    };

    for (const idea of all) {
      if (idea.status === "pending") stats.pending++;
      else if (idea.status === "approved") stats.approved++;
      else if (idea.status === "rejected") stats.rejected++;
      else if (idea.status === "implemented") stats.implemented++;
    }

    return stats;
  },
});

// ============================================
// Mutations
// ============================================

/**
 * Create a new idea (public submission)
 */
export const create = mutation({
  args: {
    title: v.string(),
    description: v.string(),
    category: v.string(),
    email: v.string(),
    visitorId: v.string(),
  },
  handler: async (ctx, { title, description, category, email, visitorId }) => {
    const ideaId = await ctx.db.insert("ideas", {
      title,
      description,
      category,
      email,
      visitorId,
      status: "pending",
      createdAt: Date.now(),
    });

    // Initialize metrics
    await ctx.db.insert("ideaMetrics", {
      ideaId,
      likes: 0,
      dislikes: 0,
    });

    return ideaId;
  },
});

/**
 * Update idea status (admin)
 */
export const updateStatus = mutation({
  args: {
    id: v.id("ideas"),
    status: v.string(),
  },
  handler: async (ctx, { id, status }) => {
    const idea = await ctx.db.get(id);
    if (!idea) throw new Error("Idea not found");

    await ctx.db.patch(id, { status });
  },
});

/**
 * Delete an idea (admin)
 */
export const deleteIdea = mutation({
  args: { id: v.id("ideas") },
  handler: async (ctx, { id }) => {
    // Delete associated votes
    const votes = await ctx.db
      .query("ideaVotes")
      .withIndex("by_idea", (q) => q.eq("ideaId", id))
      .collect();

    for (const vote of votes) {
      await ctx.db.delete(vote._id);
    }

    // Delete metrics
    const metrics = await ctx.db
      .query("ideaMetrics")
      .withIndex("by_idea", (q) => q.eq("ideaId", id))
      .first();

    if (metrics) {
      await ctx.db.delete(metrics._id);
    }

    // Delete the idea
    await ctx.db.delete(id);
  },
});

/**
 * Vote on an idea (public)
 */
export const vote = mutation({
  args: {
    ideaId: v.id("ideas"),
    visitorId: v.string(),
    voteType: v.union(v.literal("like"), v.literal("dislike")),
  },
  handler: async (ctx, { ideaId, visitorId, voteType }) => {
    const now = Date.now();

    // Check for existing vote
    const existingVote = await ctx.db
      .query("ideaVotes")
      .withIndex("by_idea_visitor", (q) =>
        q.eq("ideaId", ideaId).eq("visitorId", visitorId)
      )
      .first();

    // Get or create metrics record
    let metrics = await ctx.db
      .query("ideaMetrics")
      .withIndex("by_idea", (q) => q.eq("ideaId", ideaId))
      .first();

    if (!metrics) {
      const metricsId = await ctx.db.insert("ideaMetrics", {
        ideaId,
        likes: 0,
        dislikes: 0,
      });
      metrics = (await ctx.db.get(metricsId))!;
    }

    if (existingVote) {
      if (existingVote.voteType === voteType) {
        // Same vote type - remove the vote (toggle off)
        await ctx.db.delete(existingVote._id);

        // Decrement the count
        await ctx.db.patch(metrics._id, {
          [voteType === "like" ? "likes" : "dislikes"]: Math.max(
            0,
            voteType === "like" ? metrics.likes - 1 : metrics.dislikes - 1
          ),
        });

        return { action: "removed", voteType: null };
      } else {
        // Different vote type - switch the vote
        await ctx.db.patch(existingVote._id, {
          voteType,
          updatedAt: now,
        });

        // Update counts: decrement old, increment new
        await ctx.db.patch(metrics._id, {
          likes:
            voteType === "like"
              ? metrics.likes + 1
              : Math.max(0, metrics.likes - 1),
          dislikes:
            voteType === "dislike"
              ? metrics.dislikes + 1
              : Math.max(0, metrics.dislikes - 1),
        });

        return { action: "switched", voteType };
      }
    } else {
      // New vote
      await ctx.db.insert("ideaVotes", {
        ideaId,
        visitorId,
        voteType,
        createdAt: now,
        updatedAt: now,
      });

      // Increment the count
      await ctx.db.patch(metrics._id, {
        [voteType === "like" ? "likes" : "dislikes"]:
          voteType === "like" ? metrics.likes + 1 : metrics.dislikes + 1,
      });

      return { action: "created", voteType };
    }
  },
});
