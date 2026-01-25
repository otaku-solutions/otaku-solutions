import type { NextAuthConfig } from "next-auth";
import Google from "next-auth/providers/google";

/**
 * Edge-compatible Auth.js configuration
 * This config is used by middleware and doesn't include database adapters
 */

// Extended Google OAuth scopes for MCP integration
const GOOGLE_SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/drive.readonly",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/documents.readonly",
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/youtube.readonly",
].join(" ");

export const authConfig: NextAuthConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: GOOGLE_SCOPES,
          access_type: "offline",
          prompt: "consent",
        },
      },
    }),
  ],
  pages: {
    signIn: "/playground/login",
    error: "/playground/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnPlayground = nextUrl.pathname.startsWith("/playground");
      const isOnLoginPage = nextUrl.pathname === "/playground/login";

      // Allow access to login page always
      if (isOnLoginPage) {
        // Redirect to playground if already logged in
        if (isLoggedIn) {
          return Response.redirect(new URL("/playground", nextUrl));
        }
        return true;
      }

      // Protect playground routes
      if (isOnPlayground) {
        if (isLoggedIn) return true;
        return false; // Redirect to login page
      }

      // Allow all other routes
      return true;
    },
  },
  session: {
    strategy: "jwt",
    maxAge: 15 * 60, // 15 minutes
  },
};
