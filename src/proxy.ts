import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

/**
 * Proxy for route protection
 * Uses edge-compatible auth config (no database adapter)
 */

const { auth } = NextAuth(authConfig);

export const proxy = auth((req) => {
  const { nextUrl, auth: session } = req;
  const isLoggedIn = !!session?.user;

  const isOnPlayground = nextUrl.pathname.startsWith("/playground");
  const isOnLoginPage = nextUrl.pathname === "/playground/login";
  const isAuthRoute = nextUrl.pathname.startsWith("/api/auth");

  // Allow auth routes to pass through
  if (isAuthRoute) {
    return;
  }

  // Handle login page
  if (isOnLoginPage) {
    if (isLoggedIn) {
      return Response.redirect(new URL("/playground", nextUrl));
    }
    return;
  }

  // Protect playground routes (uses OAuth)
  if (isOnPlayground && !isLoggedIn) {
    const loginUrl = new URL("/playground/login", nextUrl);
    loginUrl.searchParams.set("callbackUrl", nextUrl.pathname);
    return Response.redirect(loginUrl);
  }

  // Admin routes use their own auth system (email/password)
  // Auth is handled by AdminGuard component and API routes
  // No OAuth middleware needed for admin

  return;
});

export const config = {
  matcher: [
    // Match playground routes (OAuth protected)
    "/playground/:path*",
    // Match API auth routes
    "/api/auth/:path*",
    // Exclude static files and Next.js internals
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
    // Note: Admin routes NOT included - they use their own auth system
  ],
};
