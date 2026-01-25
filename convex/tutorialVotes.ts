import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Get metrics for a single tutorial
 */
export const getMetrics = query({
  args: { slug: v.string() },
  handler: async (ctx, { slug }) => {
    const metrics = await ctx.db
      .query("tutorialMetrics")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .first();

    return metrics ?? { slug, likes: 0, dislikes: 0 };
  },
});

/**
 * Get metrics for multiple tutorials (batch)
 */
export const getBatchMetrics = query({
  args: { slugs: v.array(v.string()) },
  handler: async (ctx, { slugs }) => {
    const allMetrics = await ctx.db.query("tutorialMetrics").collect();

    const metricsMap: Record<string, { likes: number; dislikes: number }> = {};

    for (const slug of slugs) {
      const found = allMetrics.find((m) => m.slug === slug);
      metricsMap[slug] = found
        ? { likes: found.likes, dislikes: found.dislikes }
        : { likes: 0, dislikes: 0 };
    }

    return metricsMap;
  },
});

/**
 * Get visitor's vote for a tutorial
 */
export const getVisitorVote = query({
  args: {
    slug: v.string(),
    visitorId: v.string(),
  },
  handler: async (ctx, { slug, visitorId }) => {
    const vote = await ctx.db
      .query("tutorialVotes")
      .withIndex("by_slug_visitor", (q) =>
        q.eq("slug", slug).eq("visitorId", visitorId)
      )
      .first();

    return vote?.voteType ?? null;
  },
});

/**
 * Get visitor's votes for multiple tutorials (batch)
 */
export const getBatchVisitorVotes = query({
  args: {
    slugs: v.array(v.string()),
    visitorId: v.string(),
  },
  handler: async (ctx, { slugs, visitorId }) => {
    const votes = await ctx.db
      .query("tutorialVotes")
      .withIndex("by_visitor", (q) => q.eq("visitorId", visitorId))
      .collect();

    const votesMap: Record<string, string | null> = {};

    for (const slug of slugs) {
      const found = votes.find((v) => v.slug === slug);
      votesMap[slug] = found?.voteType ?? null;
    }

    return votesMap;
  },
});

/**
 * Cast or update a vote on a tutorial
 */
export const vote = mutation({
  args: {
    slug: v.string(),
    visitorId: v.string(),
    voteType: v.union(v.literal("like"), v.literal("dislike")),
  },
  handler: async (ctx, { slug, visitorId, voteType }) => {
    const now = Date.now();

    // Check for existing vote
    const existingVote = await ctx.db
      .query("tutorialVotes")
      .withIndex("by_slug_visitor", (q) =>
        q.eq("slug", slug).eq("visitorId", visitorId)
      )
      .first();

    // Get or create metrics record
    let metrics = await ctx.db
      .query("tutorialMetrics")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .first();

    if (!metrics) {
      // Create new metrics record
      const metricsId = await ctx.db.insert("tutorialMetrics", {
        slug,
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
          [voteType === "like" ? "likes" : "dislikes"]:
            Math.max(0, voteType === "like" ? metrics.likes - 1 : metrics.dislikes - 1),
        });

        return { action: "removed", voteType: null };
      } else {
        // Different vote type - switch the vote
        await ctx.db.patch(existingVote._id, {
          voteType,
          updatedAt: now,
        });

        // Update counts: decrement old, increment new
        const oldType = existingVote.voteType;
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

        return { action: "switched", voteType, previousVoteType: oldType };
      }
    } else {
      // New vote
      await ctx.db.insert("tutorialVotes", {
        slug,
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

/**
 * Remove a vote (used when toggling off)
 */
export const removeVote = mutation({
  args: {
    slug: v.string(),
    visitorId: v.string(),
  },
  handler: async (ctx, { slug, visitorId }) => {
    const existingVote = await ctx.db
      .query("tutorialVotes")
      .withIndex("by_slug_visitor", (q) =>
        q.eq("slug", slug).eq("visitorId", visitorId)
      )
      .first();

    if (!existingVote) {
      return { success: false, message: "No vote found" };
    }

    // Get metrics
    const metrics = await ctx.db
      .query("tutorialMetrics")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .first();

    if (metrics) {
      // Decrement the appropriate count
      await ctx.db.patch(metrics._id, {
        [existingVote.voteType === "like" ? "likes" : "dislikes"]:
          Math.max(
            0,
            existingVote.voteType === "like"
              ? metrics.likes - 1
              : metrics.dislikes - 1
          ),
      });
    }

    await ctx.db.delete(existingVote._id);

    return { success: true };
  },
});
