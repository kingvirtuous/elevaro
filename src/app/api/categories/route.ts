import { NextResponse } from "next/server";
import { listCategoriesFromDb } from "@/lib/db/catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await listCategoriesFromDb();
    return NextResponse.json({ data });
  } catch (error) {
    console.error("GET /api/categories failed", error);
    return NextResponse.json({ error: "Unable to load categories." }, { status: 500 });
  }
}
