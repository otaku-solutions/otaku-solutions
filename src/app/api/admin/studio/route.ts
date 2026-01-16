import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, RATE_LIMITS } from "@/lib/rate-limit";
import { getAdminSession } from "@/lib/admin-auth";
import { createPrismaPostgresHttpClient } from "@prisma/studio-core/data/ppg";
import { serializeError } from "@prisma/studio-core/data/bff";

/**
 * Admin-only Prisma Studio API endpoint
 * Executes SQL queries against the database for the embedded Studio UI
 * Uses admin session (email/password auth), not OAuth
 */
export async function POST(request: NextRequest) {
  try {
    // 1. Admin auth check
    const session = await getAdminSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Verify admin role
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 3. Rate limiting
    const rateLimitResult = checkRateLimit(
      `studio:${session.userId}`,
      RATE_LIMITS.api
    );
    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimitResult.resetAt.toString(),
          },
        }
      );
    }

    // 4. Extract query from request (handle empty body gracefully)
    let body;
    try {
      const text = await request.text();
      if (!text) {
        return NextResponse.json([null, []]);
      }
      body = JSON.parse(text);
    } catch {
      return NextResponse.json([null, []]);
    }

    const query = body?.query;
    if (!query) {
      return NextResponse.json([null, []]);
    }

    // 5. Get Accelerate URL (required for createPrismaPostgresHttpClient)
    const url = process.env.PRISMA_ACCELERATE_URL;
    if (!url) {
      console.error("PRISMA_ACCELERATE_URL is not configured");
      return NextResponse.json(
        { error: "Database configuration error" },
        { status: 500 }
      );
    }

    // 6. Execute query using Prisma Postgres HTTP client
    const [error, results] = await createPrismaPostgresHttpClient({
      url,
    }).execute(query);

    // 7. Return results or errors
    if (error) {
      console.error("Studio query error:", error);
      return NextResponse.json([serializeError(error)]);
    }

    return NextResponse.json([null, results]);
  } catch (error) {
    console.error("Studio API error:", error);
    return NextResponse.json([serializeError(error)]);
  }
}
