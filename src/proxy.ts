import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

/**
 * Proxy for route protection
 * Uses edge-compatible auth config (no database adapter)
 *
 * The `authorized` callback in auth.config.ts handles all redirect logic:
 * - Unauthenticated /playground/* → redirect to /playground/login
 * - Authenticated /playground/login → redirect to /playground
 */

const { auth } = NextAuth(authConfig);

// Export auth as proxy - the authorized callback handles all redirects
export const proxy = auth;

export const config = {
  matcher: [
    // Match playground routes (OAuth protected)
    "/playground/:path*",
  ],
};
