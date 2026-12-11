import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { users } from "@/db/schema";
import type { AuthUser } from "@/types/auth";
import { isAdminEmail, resolveRoleForEmail } from "./admin-access";
import { hashPassword, verifyPassword } from "./password";

export type AuthErrorCode = "EMAIL_TAKEN" | "INVALID_CREDENTIALS";

export class AuthError extends Error {
  constructor(
    public readonly code: AuthErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

function toAuthUser(row: typeof users.$inferSelect): AuthUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    emailVerifiedAt: row.emailVerifiedAt,
    createdAt: row.createdAt,
  };
}

function isUniqueViolation(error: unknown): boolean {
  if (typeof error !== "object" || error === null) return false;

  const candidate = error as { code?: string; message?: string };

  return (
    candidate.code === "23505" ||
    (typeof candidate.message === "string" && candidate.message.includes("duplicate key"))
  );
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export async function registerUser(input: RegisterInput): Promise<AuthUser> {
  const db = await getDb();
  const email = input.email.trim().toLowerCase();

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    throw new AuthError("EMAIL_TAKEN", "An account with this email already exists.");
  }

  const passwordHash = await hashPassword(input.password);

  try {
    const [row] = await db
      .insert(users)
      .values({
        id: randomUUID(),
        name: input.name.trim(),
        email,
        passwordHash,
        role: resolveRoleForEmail(email),
      })
      .returning();

    return toAuthUser(row);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AuthError("EMAIL_TAKEN", "An account with this email already exists.");
    }

    throw error;
  }
}

export async function authenticateUser(
  email: string,
  password: string,
): Promise<AuthUser | null> {
  const db = await getDb();
  const normalized = email.trim().toLowerCase();

  const [row] = await db.select().from(users).where(eq(users.email, normalized)).limit(1);

  if (!row) return null;

  const valid = await verifyPassword(password, row.passwordHash);

  if (!valid) return null;

  // Accounts listed in ADMIN_EMAILS (or the protected owner) are promoted on
  // sign-in, so existing accounts become admins without a CLI command.
  if (isAdminEmail(row.email) && row.role !== "admin") {
    const [promoted] = await db
      .update(users)
      .set({ role: "admin" })
      .where(eq(users.id, row.id))
      .returning();

    return promoted ? toAuthUser(promoted) : { ...toAuthUser(row), role: "admin" };
  }

  return toAuthUser(row);
}
