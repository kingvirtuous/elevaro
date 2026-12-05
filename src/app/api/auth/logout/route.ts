import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth/session";
import { clearCartSession } from "@/lib/commerce/cart";

export const dynamic = "force-dynamic";

export async function POST() {
  try {
    await clearCartSession();
    await destroySession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("POST /api/auth/logout failed", error);
    return NextResponse.json({ error: "Unable to sign out." }, { status: 500 });
  }
}
