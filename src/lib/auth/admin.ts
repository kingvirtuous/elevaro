import { notFound, redirect } from "next/navigation";
import { getSessionUser } from "./session";

/**
 * Guards admin pages. Unauthenticated visitors are sent to sign in with a
 * return path, while signed-in non-admins get a 404 so the console stays
 * undiscoverable.
 */
export async function requireAdminPage() {
  const user = await getSessionUser();

  if (!user) redirect("/login?next=/admin");
  if (user.role !== "admin") notFound();

  return user;
}

/** Every admin server action must call this; proxy/middleware is not enough. */
export async function requireAdminAction() {
  const user = await getSessionUser();

  if (!user || user.role !== "admin") {
    throw new Error("Administrator access is required.");
  }

  return user;
}
