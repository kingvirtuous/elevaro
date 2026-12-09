import { NextResponse } from "next/server";
import { collectFieldErrors } from "@/lib/auth/action-state";
import { authenticateUser } from "@/lib/auth/service";
import { createSession } from "@/lib/auth/session";
import { loginSchema } from "@/lib/auth/validation";
import { mergeCartForUser } from "@/lib/commerce/cart";
import {
  checkRateLimit,
  rateLimits,
  requestIp,
  retryAfterMessage,
} from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const limit = checkRateLimit(`login:${requestIp(request)}`, rateLimits.login);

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

  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the submitted fields.",
        fieldErrors: collectFieldErrors(parsed.error.issues),
      },
      { status: 400 },
    );
  }

  try {
    const user = await authenticateUser(parsed.data.email, parsed.data.password);

    if (!user) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await createSession(user.id);
    await mergeCartForUser(user.id);

    return NextResponse.json({ user });
  } catch (error) {
    console.error("POST /api/auth/login failed", error);
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}
