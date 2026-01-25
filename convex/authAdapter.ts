/**
 * Auth.js Adapter Endpoints for Convex
 *
 * These mutations and queries implement the Auth.js adapter interface
 * to store users, accounts, sessions, and verification tokens in Convex.
 *
 * Based on: https://github.com/get-convex/convex-nextauth-template
 */

import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============================================
// User Operations
// ============================================

export const createUser = mutation({
  args: {
    email: v.optional(v.string()),
    emailVerified: v.optional(v.number()),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    role: v.optional(v.string()),
    password: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await ctx.db.insert("users", {
      email: args.email,
      emailVerified: args.emailVerified,
      name: args.name,
      image: args.image,
      role: args.role || "user",
      password: args.password,
      createdAt: Date.now(),
    });
    return userId;
  },
});

export const getUser = query({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

export const getUserByEmail = query({
  args: { email: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .first();
  },
});

export const getUserByAccount = query({
  args: {
    provider: v.string(),
    providerAccountId: v.string(),
  },
  handler: async (ctx, args) => {
    const account = await ctx.db
      .query("accounts")
      .withIndex("by_provider_account", (q) =>
        q.eq("provider", args.provider).eq("providerAccountId", args.providerAccountId)
      )
      .first();

    if (!account) return null;

    return await ctx.db.get(account.userId);
  },
});

export const updateUser = mutation({
  args: {
    id: v.id("users"),
    email: v.optional(v.string()),
    emailVerified: v.optional(v.number()),
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    lastLoginAt: v.optional(v.number()),
    role: v.optional(v.string()),
    password: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;
    // Filter out undefined values
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([, value]) => value !== undefined)
    );

    if (Object.keys(cleanUpdates).length > 0) {
      await ctx.db.patch(id, cleanUpdates);
    }

    return await ctx.db.get(id);
  },
});

export const deleteUser = mutation({
  args: { id: v.id("users") },
  handler: async (ctx, args) => {
    // Delete associated accounts
    const accounts = await ctx.db
      .query("accounts")
      .withIndex("by_user", (q) => q.eq("userId", args.id))
      .collect();
    for (const account of accounts) {
      await ctx.db.delete(account._id);
    }

    // Delete associated sessions
    const sessions = await ctx.db
      .query("sessions")
      .withIndex("by_user", (q) => q.eq("userId", args.id))
      .collect();
    for (const session of sessions) {
      await ctx.db.delete(session._id);
    }

    // Delete the user
    await ctx.db.delete(args.id);
  },
});

// ============================================
// Account Operations
// ============================================

export const linkAccount = mutation({
  args: {
    userId: v.id("users"),
    type: v.string(),
    provider: v.string(),
    providerAccountId: v.string(),
    refresh_token: v.optional(v.string()),
    access_token: v.optional(v.string()),
    expires_at: v.optional(v.number()),
    token_type: v.optional(v.string()),
    scope: v.optional(v.string()),
    id_token: v.optional(v.string()),
    session_state: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("accounts", args);
  },
});

export const unlinkAccount = mutation({
  args: {
    provider: v.string(),
    providerAccountId: v.string(),
  },
  handler: async (ctx, args) => {
    const account = await ctx.db
      .query("accounts")
      .withIndex("by_provider_account", (q) =>
        q.eq("provider", args.provider).eq("providerAccountId", args.providerAccountId)
      )
      .first();

    if (account) {
      await ctx.db.delete(account._id);
    }
  },
});

export const getAccount = query({
  args: {
    provider: v.string(),
    providerAccountId: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("accounts")
      .withIndex("by_provider_account", (q) =>
        q.eq("provider", args.provider).eq("providerAccountId", args.providerAccountId)
      )
      .first();
  },
});

// ============================================
// Session Operations
// ============================================

export const createSession = mutation({
  args: {
    sessionToken: v.string(),
    userId: v.id("users"),
    expires: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("sessions", args);
    return {
      sessionToken: args.sessionToken,
      userId: args.userId,
      expires: new Date(args.expires),
    };
  },
});

export const getSessionAndUser = query({
  args: { sessionToken: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_session_token", (q) => q.eq("sessionToken", args.sessionToken))
      .first();

    if (!session) return null;

    const user = await ctx.db.get(session.userId);
    if (!user) return null;

    return {
      session: {
        sessionToken: session.sessionToken,
        userId: session.userId,
        expires: new Date(session.expires),
      },
      user: {
        id: user._id,
        email: user.email,
        emailVerified: user.emailVerified ? new Date(user.emailVerified) : null,
        name: user.name,
        image: user.image,
        role: user.role,
      },
    };
  },
});

export const updateSession = mutation({
  args: {
    sessionToken: v.string(),
    expires: v.optional(v.number()),
    userId: v.optional(v.id("users")),
  },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_session_token", (q) => q.eq("sessionToken", args.sessionToken))
      .first();

    if (!session) return null;

    const updates: { expires?: number; userId?: typeof args.userId } = {};
    if (args.expires !== undefined) updates.expires = args.expires;
    if (args.userId !== undefined) updates.userId = args.userId;

    if (Object.keys(updates).length > 0) {
      await ctx.db.patch(session._id, updates);
    }

    const updated = await ctx.db.get(session._id);
    if (!updated) return null;

    return {
      sessionToken: updated.sessionToken,
      userId: updated.userId,
      expires: new Date(updated.expires),
    };
  },
});

export const deleteSession = mutation({
  args: { sessionToken: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db
      .query("sessions")
      .withIndex("by_session_token", (q) => q.eq("sessionToken", args.sessionToken))
      .first();

    if (session) {
      await ctx.db.delete(session._id);
    }
  },
});

// ============================================
// Verification Token Operations
// ============================================

export const createVerificationToken = mutation({
  args: {
    identifier: v.string(),
    token: v.string(),
    expires: v.number(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("verificationTokens", args);
    return {
      identifier: args.identifier,
      token: args.token,
      expires: new Date(args.expires),
    };
  },
});

export const useVerificationToken = mutation({
  args: {
    identifier: v.string(),
    token: v.string(),
  },
  handler: async (ctx, args) => {
    const verificationToken = await ctx.db
      .query("verificationTokens")
      .withIndex("by_identifier_token", (q) =>
        q.eq("identifier", args.identifier).eq("token", args.token)
      )
      .first();

    if (!verificationToken) return null;

    await ctx.db.delete(verificationToken._id);

    return {
      identifier: verificationToken.identifier,
      token: verificationToken.token,
      expires: new Date(verificationToken.expires),
    };
  },
});
