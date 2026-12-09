import { and, eq, gt } from "drizzle-orm";
import { getDb } from "@/db";
import { emailVerificationTokens, users } from "@/db/schema";
import { absoluteUrl, sendTransactionalEmail } from "@/lib/email";
import { createOpaqueToken, hashOpaqueToken } from "./tokens";

const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;

interface VerificationUser {
  id: string;
  name: string;
  email: string;
}

/**
 * Creates a single-use verification token and emails the confirmation link.
 * Existing tokens are replaced so only the newest link works.
 */
export async function sendVerificationEmail(
  user: VerificationUser,
): Promise<{ delivered: boolean; url: string }> {
  const db = await getDb();
  const { token, hash } = createOpaqueToken();
  const expiresAt = new Date(Date.now() + VERIFICATION_TTL_MS);
  const url = absoluteUrl(`/verify-email?token=${encodeURIComponent(token)}`);

  await db.delete(emailVerificationTokens).where(eq(emailVerificationTokens.userId, user.id));
  await db.insert(emailVerificationTokens).values({
    id: hash,
    userId: user.id,
    expiresAt,
  });

  const { delivered } = await sendTransactionalEmail({
    to: user.email,
    subject: "Confirm your ELEVARO email address",
    text: [
      `Hi ${user.name},`,
      "",
      "Confirm your email address to finish setting up your ELEVARO account:",
      url,
      "",
      "This link expires in 24 hours. If you did not create an account, you can ignore this email.",
    ].join("\n"),
  });

  return { delivered, url };
}

export async function verifyEmailToken(
  token: string,
): Promise<{ userId: string; email: string } | null> {
  if (!token) return null;

  const db = await getDb();
  const hash = hashOpaqueToken(token);
  const [row] = await db
    .select({
      userId: emailVerificationTokens.userId,
      email: users.email,
    })
    .from(emailVerificationTokens)
    .innerJoin(users, eq(emailVerificationTokens.userId, users.id))
    .where(
      and(
        eq(emailVerificationTokens.id, hash),
        gt(emailVerificationTokens.expiresAt, new Date()),
      ),
    )
    .limit(1);

  if (!row) return null;

  await db.transaction(async (tx) => {
    await tx
      .update(users)
      .set({ emailVerifiedAt: new Date() })
      .where(eq(users.id, row.userId));
    await tx
      .delete(emailVerificationTokens)
      .where(eq(emailVerificationTokens.userId, row.userId));
  });

  return row;
}
