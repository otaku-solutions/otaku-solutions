/**
 * Auth.js v5 configuration with Convex adapter
 *
 * This replaces the Prisma-based auth.ts
 * Rename this file to auth.ts once Convex migration is complete
 */

import NextAuth from "next-auth";
import { ConvexAdapter, getConvexClient } from "@/lib/convex-adapter";
import { authConfig } from "./auth.config";
import { api } from "../convex/_generated/api";
import type { Id } from "../convex/_generated/dataModel";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    refreshToken?: string;
    error?: "RefreshAccessTokenError";
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }
}

// Extended JWT type for token handling
interface _ExtendedJWT {
  accessToken?: string;
  refreshToken?: string;
  accessTokenExpires?: number;
  error?: "RefreshAccessTokenError";
  userId?: string;
  role?: string;
}

// Get Convex client for auth operations
const convexClient = getConvexClient();

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  adapter: ConvexAdapter(convexClient),
  trustHost: true,
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, account, user }) {
      // Initial sign in
      if (account && user) {
        // Fetch user role from Convex
        const dbUser = await convexClient.query(api.authAdapter.getUser, {
          id: user.id as Id<"users">,
        });

        return {
          ...token,
          accessToken: account.access_token,
          refreshToken: account.refresh_token,
          accessTokenExpires: account.expires_at
            ? account.expires_at * 1000
            : Date.now() + 3600 * 1000,
          userId: user.id,
          role: dbUser?.role ?? "user",
        };
      }

      // Return previous token if the access token has not expired yet
      if (
        token.accessTokenExpires &&
        Date.now() < (token.accessTokenExpires as number)
      ) {
        return token;
      }

      // Access token has expired, try to refresh it
      return refreshAccessToken(token);
    },
    async session({ session, token }) {
      if (token) {
        session.accessToken = token.accessToken as string | undefined;
        session.refreshToken = token.refreshToken as string | undefined;
        session.error = token.error as "RefreshAccessTokenError" | undefined;
        if (token.userId) {
          session.user.id = token.userId as string;
        }
        session.user.role = (token.role as string) ?? "user";
      }
      return session;
    },
    async signIn() {
      // Allow sign-in - the adapter handles user/account creation
      return true;
    },
  },
  events: {
    async signIn({ user }) {
      console.log(`User signed in: ${user.email}`);
      // Update last login timestamp after successful sign-in
      if (user.id) {
        try {
          await convexClient.mutation(api.authAdapter.updateUser, {
            id: user.id as Id<"users">,
            lastLoginAt: Date.now(),
          });
        } catch {
          // Ignore if user doesn't exist yet (first login)
        }
      }
    },
    async signOut() {
      console.log("User signed out");
    },
  },
  debug: process.env.NODE_ENV === "development",
});

/**
 * Refresh the access token using the refresh token
 */
async function refreshAccessToken(token: Record<string, unknown>) {
  try {
    const response = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: process.env.GOOGLE_CLIENT_ID!,
        client_secret: process.env.GOOGLE_CLIENT_SECRET!,
        grant_type: "refresh_token",
        refresh_token: token.refreshToken as string,
      }),
    });

    const refreshedTokens = await response.json();

    if (!response.ok) {
      throw refreshedTokens;
    }

    return {
      ...token,
      accessToken: refreshedTokens.access_token,
      accessTokenExpires: Date.now() + refreshedTokens.expires_in * 1000,
      // Fall back to old refresh token if a new one isn't returned
      refreshToken: refreshedTokens.refresh_token ?? token.refreshToken,
    };
  } catch (error) {
    console.error("Error refreshing access token:", error);
    return {
      ...token,
      error: "RefreshAccessTokenError" as const,
    };
  }
}
