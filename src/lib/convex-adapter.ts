/**
 * Auth.js Adapter for Convex
 *
 * This adapter bridges Auth.js to Convex by calling
 * the mutations and queries defined in convex/authAdapter.ts
 *
 * Based on: https://github.com/get-convex/convex-nextauth-template
 */

import type { Adapter, AdapterUser, AdapterAccount, AdapterSession } from "@auth/core/adapters";
import { ConvexHttpClient } from "convex/browser";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

/**
 * Create a Convex adapter for Auth.js
 *
 * @param client - ConvexHttpClient instance
 * @returns Auth.js adapter
 */
export function ConvexAdapter(client: ConvexHttpClient): Adapter {
  return {
    async createUser(user) {
      const userId = await client.mutation(api.authAdapter.createUser, {
        email: user.email ?? undefined,
        emailVerified: user.emailVerified?.getTime(),
        name: user.name ?? undefined,
        image: user.image ?? undefined,
      });

      return {
        id: userId,
        email: user.email,
        emailVerified: user.emailVerified,
        name: user.name,
        image: user.image,
      } as AdapterUser;
    },

    async getUser(id) {
      try {
        const user = await client.query(api.authAdapter.getUser, {
          id: id as Id<"users">,
        });

        if (!user) return null;

        return {
          id: user._id,
          email: user.email ?? null,
          emailVerified: user.emailVerified ? new Date(user.emailVerified) : null,
          name: user.name ?? null,
          image: user.image ?? null,
        } as AdapterUser;
      } catch {
        return null;
      }
    },

    async getUserByEmail(email) {
      const user = await client.query(api.authAdapter.getUserByEmail, {
        email,
      });

      if (!user) return null;

      return {
        id: user._id,
        email: user.email ?? null,
        emailVerified: user.emailVerified ? new Date(user.emailVerified) : null,
        name: user.name ?? null,
        image: user.image ?? null,
      } as AdapterUser;
    },

    async getUserByAccount({ provider, providerAccountId }) {
      const user = await client.query(api.authAdapter.getUserByAccount, {
        provider,
        providerAccountId,
      });

      if (!user) return null;

      return {
        id: user._id,
        email: user.email ?? null,
        emailVerified: user.emailVerified ? new Date(user.emailVerified) : null,
        name: user.name ?? null,
        image: user.image ?? null,
      } as AdapterUser;
    },

    async updateUser(user) {
      const updated = await client.mutation(api.authAdapter.updateUser, {
        id: user.id as Id<"users">,
        email: user.email ?? undefined,
        emailVerified: user.emailVerified?.getTime(),
        name: user.name ?? undefined,
        image: user.image ?? undefined,
      });

      if (!updated) {
        throw new Error("User not found");
      }

      return {
        id: updated._id,
        email: updated.email ?? null,
        emailVerified: updated.emailVerified ? new Date(updated.emailVerified) : null,
        name: updated.name ?? null,
        image: updated.image ?? null,
      } as AdapterUser;
    },

    async deleteUser(userId) {
      await client.mutation(api.authAdapter.deleteUser, {
        id: userId as Id<"users">,
      });
    },

    async linkAccount(account) {
      await client.mutation(api.authAdapter.linkAccount, {
        userId: account.userId as Id<"users">,
        type: account.type,
        provider: account.provider,
        providerAccountId: account.providerAccountId,
        refresh_token: account.refresh_token ?? undefined,
        access_token: account.access_token ?? undefined,
        expires_at: account.expires_at ?? undefined,
        token_type: account.token_type ?? undefined,
        scope: account.scope ?? undefined,
        id_token: account.id_token ?? undefined,
        session_state: (account.session_state as string) ?? undefined,
      });

      return account as AdapterAccount;
    },

    async unlinkAccount({ provider, providerAccountId }) {
      await client.mutation(api.authAdapter.unlinkAccount, {
        provider,
        providerAccountId,
      });
    },

    async createSession(session) {
      const result = await client.mutation(api.authAdapter.createSession, {
        sessionToken: session.sessionToken,
        userId: session.userId as Id<"users">,
        expires: session.expires.getTime(),
      });

      return {
        sessionToken: result.sessionToken,
        userId: result.userId,
        expires: result.expires,
      } as AdapterSession;
    },

    async getSessionAndUser(sessionToken) {
      const result = await client.query(api.authAdapter.getSessionAndUser, {
        sessionToken,
      });

      if (!result) return null;

      return {
        session: result.session as AdapterSession,
        user: {
          id: result.user.id,
          email: result.user.email ?? null,
          emailVerified: result.user.emailVerified,
          name: result.user.name ?? null,
          image: result.user.image ?? null,
        } as AdapterUser,
      };
    },

    async updateSession(session) {
      const result = await client.mutation(api.authAdapter.updateSession, {
        sessionToken: session.sessionToken,
        expires: session.expires?.getTime(),
        userId: session.userId as Id<"users"> | undefined,
      });

      if (!result) return null;

      return result as AdapterSession;
    },

    async deleteSession(sessionToken) {
      await client.mutation(api.authAdapter.deleteSession, {
        sessionToken,
      });
    },

    async createVerificationToken(verificationToken) {
      const result = await client.mutation(api.authAdapter.createVerificationToken, {
        identifier: verificationToken.identifier,
        token: verificationToken.token,
        expires: verificationToken.expires.getTime(),
      });

      return result;
    },

    async useVerificationToken({ identifier, token }) {
      const result = await client.mutation(api.authAdapter.useVerificationToken, {
        identifier,
        token,
      });

      return result;
    },
  };
}

/**
 * Create a singleton Convex HTTP client for server-side use
 */
let convexClient: ConvexHttpClient | null = null;

export function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL environment variable is not set");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}
