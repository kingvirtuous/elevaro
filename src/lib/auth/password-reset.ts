import { and, eq, gt } from "drizzle-orm";
import { getDb } from "@/db";
import {
  emailVerificationTokens,
  passwordResetTokens,
  sessions,
  users,
} from "@/db/schema";
import { absoluteUrl, sendTransactionalEmail } from "@/lib/email";
import { hashPassword } from "./password";
import { createOpaqueToken, hashOpaqueToken } from "./tokens";

const RESET_TTL_MS = 60 * 60 * 1000;

export interface PasswordResetRequest {
  delivered: boolean;
  url: string;
}

/**
 * Issues a password reset link for a known email address. Callers must return
 * the same response when the address is unknown to avoid account enumeration.
 */
export async function requestPasswordReset(email: string): Promise<PasswordResetRequest | null> {
  const db = await getDb();
  const normalized = email.trim().toLowerCase();
  const [user] = await db
    .select({ id: users.id, name: users.name, email: users.email })
    .from(users)
    .where(eq(users.email, normalized))
    .limit(1);

  if (!user) return null;

  const { token, hash } = createOpaqueToken();
  const expiresAt = new Date(Date.now() + RESET_TTL_MS);
  const url = absoluteUrl(`/reset-password?token=${encodeURIComponent(token)}`);

  await db.delete(passwordResetTokens).where(eq(passwordResetTokens.userId, user.id));
  await db.insert(passwordResetTokens).values({
    id: hash,
    userId: user.id,
    expiresAt,
  });

  const { delivered } = await sendTransactionalEmail({
    to: user.email,
    subject: "Reset your ELEVARO password",
    text: [
      `Hi ${user.name},`,
      "",
      "Use the link below to choose a new password:",
      url,
      "",
      "This link expires in 1 hour. If you did not request a reset, you can ignore this email.",
    ].join("\n"),
  });

  return { delivered, url };
}

export async function validatePasswordResetToken(token: string): Promise<boolean> {
  if (!token) return false;

  const db = await getDb();
  const [row] = await db
    .select({ id: passwordResetTokens.id })
    .from(passwordResetTokens)
    .where(
      and(
        eq(passwordResetTokens.id, hashOpaqueToken(token)),
        gt(passwordResetTokens.expiresAt, new Date()),
      ),
    )
    .limit(1);

  return Boolean(row);
}

/**
 * Consumes a reset token, updates the password, and invalidates every active
 * session and outstanding verification/reset token for the account.
 */
export async function resetPasswordWithToken(
  token: string,
  newPassword: string,
): Promise<boolean> {
  if (!token) return false;

  const db = await getDb();
  const hash = hashOpaqueToken(token);
  const [row] = await db
    .select({
      userId: passwordResetTokens.userId,
      emailVerifiedAt: users.emailVerifiedAt,
    })
    .from(passwordResetTokens)
    .innerJoin(users, eq(passwordResetTokens.userId, users.id))
    .where(
      and(
        eq(passwordResetTokens.id, hash),
        gt(passwordResetTokens.expiresAt, new Date()),
      ),
    )
    .limit(1);

  if (!row) return false;

  const passwordHash = await hashPassword(newPassword);

  await db.transaction(async (tx) => {
    await tx
      .update(users)
      .set({
        passwordHash,
        emailVerifiedAt: row.emailVerifiedAt ?? new Date(),
      })
      .where(eq(users.id, row.userId));
    await tx.delete(passwordResetTokens).where(eq(passwordResetTokens.userId, row.userId));
    await tx
      .delete(emailVerificationTokens)
      .where(eq(emailVerificationTokens.userId, row.userId));
    await tx.delete(sessions).where(eq(sessions.userId, row.userId));
  });

  return true;
}
