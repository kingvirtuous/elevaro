import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { newsletterSchema } from "@/lib/newsletter";
import {
  checkRateLimit,
  rateLimits,
  requestIp,
  retryAfterMessage,
} from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = checkRateLimit(`newsletter:${requestIp(request)}`, rateLimits.newsletter);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: retryAfterMessage(limit) },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    const db = await getDb();
    const email = parsed.data.email.trim().toLowerCase();

    const inserted = await db
      .insert(newsletterSubscribers)
      .values({ id: randomUUID(), email })
      .onConflictDoNothing()
      .returning({ id: newsletterSubscribers.id });

    return NextResponse.json(
      { ok: true, alreadySubscribed: inserted.length === 0 },
      { status: inserted.length > 0 ? 201 : 200 },
    );
  } catch (error) {
    console.error("POST /api/newsletter failed", error);
    return NextResponse.json({ error: "Unable to save your subscription." }, { status: 500 });
  }
}
