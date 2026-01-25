import { NextRequest, NextResponse } from "next/server";
import { ConvexHttpClient } from "convex/browser";
import bcrypt from "bcrypt";
import { api } from "../../../../../convex/_generated/api";
import {
  createAdminToken,
  setAdminCookie,
  clearAdminCookie,
  getAdminSession,
} from "@/lib/admin-auth";

// Convex client singleton
let convexClient: ConvexHttpClient | null = null;

function getConvexClient(): ConvexHttpClient {
  if (!convexClient) {
    const url = process.env.NEXT_PUBLIC_CONVEX_URL;
    if (!url) {
      throw new Error("NEXT_PUBLIC_CONVEX_URL is not set");
    }
    convexClient = new ConvexHttpClient(url);
  }
  return convexClient;
}

interface LoginRequest {
  email: string;
  password: string;
}

/**
 * POST /api/admin/auth - Login as admin
 */
export async function POST(request: NextRequest) {
  try {
    const { email, password }: LoginRequest = await request.json();

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email and password are required" },
        { status: 400 }
      );
    }

    const client = getConvexClient();

    // Find user by email
    const user = await client.query(api.authAdapter.getUserByEmail, {
      email: email.toLowerCase(),
    });

    // Check if user exists and is admin
    if (!user || user.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Check if user has a password set
    if (!user.password) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { success: false, error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Create token and set cookie
    const token = await createAdminToken({
      userId: user._id,
      email: user.email!,
      role: user.role,
    });

    await setAdminCookie(token);

    // Update last login
    await client.mutation(api.authAdapter.updateUser, {
      id: user._id,
      lastLoginAt: Date.now(),
    });

    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { success: false, error: "Login failed" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/admin/auth - Get current admin session
 */
export async function GET() {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: "Not authenticated" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      user: {
        userId: session.userId,
        email: session.email,
        role: session.role,
      },
    });
  } catch (error) {
    console.error("Admin session check error:", error);
    return NextResponse.json(
      { success: false, error: "Session check failed" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/auth - Logout admin
 */
export async function DELETE() {
  try {
    await clearAdminCookie();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Admin logout error:", error);
    return NextResponse.json(
      { success: false, error: "Logout failed" },
      { status: 500 }
    );
  }
}
