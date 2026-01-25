import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Get approved testimonials for homepage
 * Filters by mode if provided
 */
export const getApproved = query({
  args: {
    mode: v.optional(v.string()),
    featuredOnly: v.optional(v.boolean()),
  },
  handler: async (ctx, { mode, featuredOnly }) => {
    let testimonials;

    if (featuredOnly) {
      testimonials = await ctx.db
        .query("testimonials")
        .withIndex("by_featured", (q) => q.eq("featured", true))
        .collect();
      // Filter to approved only
      testimonials = testimonials.filter((t) => t.status === "approved");
    } else {
      testimonials = await ctx.db
        .query("testimonials")
        .withIndex("by_status", (q) => q.eq("status", "approved"))
        .collect();
    }

    // Filter by mode if provided
    if (mode) {
      testimonials = testimonials.filter((t) => t.modes.includes(mode));
    }

    // Get video URLs for testimonials with videos
    const withUrls = await Promise.all(
      testimonials.map(async (t) => {
        let videoUrl: string | null = null;
        if (t.videoStorageId) {
          videoUrl = await ctx.storage.getUrl(t.videoStorageId);
        }
        return { ...t, videoUrl };
      })
    );

    return withUrls;
  },
});

/**
 * Get a single testimonial by ID
 */
export const getById = query({
  args: { id: v.id("testimonials") },
  handler: async (ctx, { id }) => {
    const testimonial = await ctx.db.get(id);
    if (!testimonial) return null;

    let videoUrl: string | null = null;
    if (testimonial.videoStorageId) {
      videoUrl = await ctx.storage.getUrl(testimonial.videoStorageId);
    }

    return { ...testimonial, videoUrl };
  },
});

/**
 * List all testimonials (admin)
 */
export const listAll = query({
  args: {
    status: v.optional(v.string()),
    mode: v.optional(v.string()),
  },
  handler: async (ctx, { status, mode }) => {
    let testimonials;

    if (status) {
      testimonials = await ctx.db
        .query("testimonials")
        .withIndex("by_status", (q) => q.eq("status", status))
        .order("desc")
        .collect();
    } else {
      testimonials = await ctx.db.query("testimonials").order("desc").collect();
    }

    // Filter by mode if provided
    if (mode) {
      testimonials = testimonials.filter((t) => t.modes.includes(mode));
    }

    // Get video URLs
    const withUrls = await Promise.all(
      testimonials.map(async (t) => {
        let videoUrl: string | null = null;
        if (t.videoStorageId) {
          videoUrl = await ctx.storage.getUrl(t.videoStorageId);
        }
        return { ...t, videoUrl };
      })
    );

    return withUrls;
  },
});

/**
 * Create a new testimonial
 */
export const create = mutation({
  args: {
    inviteId: v.optional(v.id("testimonialInvites")),
    name: v.string(),
    email: v.string(),
    role: v.string(),
    quote: v.optional(v.string()),
    rating: v.number(),
    modes: v.array(v.string()),
    videoStorageId: v.optional(v.id("_storage")),
    videoMimeType: v.optional(v.string()),
    videoDuration: v.optional(v.number()),
  },
  handler: async (
    ctx,
    {
      inviteId,
      name,
      email,
      role,
      quote,
      rating,
      modes,
      videoStorageId,
      videoMimeType,
      videoDuration,
    }
  ) => {
    const testimonialId = await ctx.db.insert("testimonials", {
      inviteId,
      name,
      email,
      role,
      quote,
      rating,
      modes,
      videoStorageId,
      videoMimeType,
      videoDuration,
      status: "pending",
      featured: false,
      submittedAt: Date.now(),
    });

    return testimonialId;
  },
});

/**
 * Update testimonial status (approve/reject)
 */
export const updateStatus = mutation({
  args: {
    id: v.id("testimonials"),
    status: v.string(),
    reviewedBy: v.string(),
  },
  handler: async (ctx, { id, status, reviewedBy }) => {
    await ctx.db.patch(id, {
      status,
      reviewedBy,
      reviewedAt: Date.now(),
    });
  },
});

/**
 * Toggle featured status
 */
export const toggleFeatured = mutation({
  args: { id: v.id("testimonials") },
  handler: async (ctx, { id }) => {
    const testimonial = await ctx.db.get(id);
    if (!testimonial) return;

    await ctx.db.patch(id, {
      featured: !testimonial.featured,
    });
  },
});

/**
 * Delete a testimonial
 */
export const deleteTestimonial = mutation({
  args: { id: v.id("testimonials") },
  handler: async (ctx, { id }) => {
    const testimonial = await ctx.db.get(id);
    if (!testimonial) return;

    // Delete video from storage if exists
    if (testimonial.videoStorageId) {
      await ctx.storage.delete(testimonial.videoStorageId);
    }

    await ctx.db.delete(id);
  },
});

/**
 * Generate upload URL for video
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Create testimonial from admin (skip invite flow)
 */
export const createFromAdmin = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    role: v.string(),
    quote: v.optional(v.string()),
    rating: v.number(),
    modes: v.array(v.string()),
    videoStorageId: v.optional(v.id("_storage")),
    videoMimeType: v.optional(v.string()),
    videoDuration: v.optional(v.number()),
    status: v.union(v.literal("pending"), v.literal("approved")),
    featured: v.boolean(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("testimonials", {
      ...args,
      submittedAt: Date.now(),
    });
  },
});

/**
 * Get stats for admin dashboard
 */
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const all = await ctx.db.query("testimonials").collect();

    const stats = {
      total: all.length,
      pending: 0,
      approved: 0,
      rejected: 0,
      featured: 0,
      withVideo: 0,
    };

    for (const t of all) {
      if (t.status === "pending") stats.pending++;
      else if (t.status === "approved") stats.approved++;
      else if (t.status === "rejected") stats.rejected++;

      if (t.featured) stats.featured++;
      if (t.videoStorageId) stats.withVideo++;
    }

    return stats;
  },
});
