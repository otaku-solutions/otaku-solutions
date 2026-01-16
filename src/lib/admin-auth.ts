import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { cookies } from "next/headers";

const ADMIN_TOKEN_NAME = "admin-token";
const TOKEN_EXPIRY = "24h";

/**
 * Get the secret key for JWT signing
 */
function getSecretKey() {
  const secret = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET;
  if (!secret) {
    throw new Error("AUTH_SECRET or NEXTAUTH_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
}

export interface AdminTokenPayload {
  userId: string;
  email: string;
  role: string;
}

/**
 * Create a signed JWT token for admin session
 */
export async function createAdminToken(
  payload: AdminTokenPayload
): Promise<string> {
  const token = await new SignJWT(payload as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(TOKEN_EXPIRY)
    .sign(getSecretKey());

  return token;
}

/**
 * Verify and decode an admin JWT token
 */
export async function verifyAdminToken(
  token: string
): Promise<AdminTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as unknown as AdminTokenPayload;
  } catch {
    return null;
  }
}

/**
 * Set the admin token cookie
 */
export async function setAdminCookie(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_TOKEN_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24 hours
    path: "/",
  });
}

/**
 * Get the admin token from cookies
 */
export async function getAdminCookie(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_TOKEN_NAME)?.value ?? null;
}

/**
 * Clear the admin token cookie
 */
export async function clearAdminCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_TOKEN_NAME);
}

/**
 * Get current admin session from cookie
 */
export async function getAdminSession(): Promise<AdminTokenPayload | null> {
  const token = await getAdminCookie();
  if (!token) return null;
  return verifyAdminToken(token);
}
