import { handlers } from "@/auth";

/**
 * Auth.js v5 API route handlers
 * Handles all /api/auth/* routes including:
 * - /api/auth/signin
 * - /api/auth/signout
 * - /api/auth/callback/google
 * - /api/auth/session
 */

export const { GET, POST } = handlers;
