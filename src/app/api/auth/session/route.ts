import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getSessionUser();
    return NextResponse.json({ user });
  } catch (error) {
    console.error("GET /api/auth/session failed", error);
    return NextResponse.json({ error: "Unable to read the session." }, { status: 500 });
  }
}
