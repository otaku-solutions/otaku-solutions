import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Return VAPI configuration (non-sensitive)
  return NextResponse.json({
    provider: "vapi",
    configured: !!process.env.VAPI_API_KEY,
    features: {
      webWidget: true,
      phoneCall: !!process.env.VAPI_PHONE_NUMBER_ID,
    },
  });
}
