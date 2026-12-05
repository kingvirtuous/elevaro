import { NextResponse } from "next/server";
import { collectFieldErrors } from "@/lib/auth/action-state";
import { AuthError, registerUser } from "@/lib/auth/service";
import { createSession } from "@/lib/auth/session";
import { registerSchema } from "@/lib/auth/validation";
import { mergeCartForUser } from "@/lib/commerce/cart";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);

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
    const user = await registerUser(parsed.data);
    await createSession(user.id);
    await mergeCartForUser(user.id);

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    if (error instanceof AuthError) {
      return NextResponse.json({ error: error.message }, { status: 409 });
    }

    console.error("POST /api/auth/register failed", error);
    return NextResponse.json({ error: "Unable to create the account." }, { status: 500 });
  }
}
