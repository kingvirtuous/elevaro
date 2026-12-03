import { NextResponse } from "next/server";
import { getDb } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = await getDb();
    await db.execute("select 1");

    return NextResponse.json({ status: "ok", database: "up" });
  } catch (error) {
    console.error("GET /api/health failed", error);
    return NextResponse.json({ status: "error", database: "down" }, { status: 503 });
  }
}
