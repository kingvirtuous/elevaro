import type { UserRole } from "@/types/auth";

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function parseEmails(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map(normalizeEmail)
    .filter(Boolean);
}

/**
 * The primary administrator. This account is always treated as an admin and
 * cannot be demoted from the admin console, even by another administrator.
 */
export function getAdminOwnerEmail(): string | null {
  return parseEmails(process.env.ADMIN_OWNER_EMAIL)[0] ?? null;
}

/**
 * Emails that are always administrators. The owner is included automatically.
 * Matching accounts are promoted at registration and sign-in, so no CLI step
 * is required to create an admin.
 */
export function getAdminAllowlist(): Set<string> {
  const emails = new Set(parseEmails(process.env.ADMIN_EMAILS));
  const owner = getAdminOwnerEmail();

  if (owner) emails.add(owner);

  return emails;
}

export function isAdminEmail(email: string): boolean {
  return getAdminAllowlist().has(normalizeEmail(email));
}

export function isProtectedAdminEmail(email: string): boolean {
  const owner = getAdminOwnerEmail();

  return owner !== null && normalizeEmail(email) === owner;
}

export function resolveRoleForEmail(email: string): UserRole {
  return isAdminEmail(email) ? "admin" : "customer";
}
