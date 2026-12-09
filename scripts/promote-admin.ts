import { eq } from "drizzle-orm";
import { closeDb, getDb } from "../src/db";
import { users } from "../src/db/schema";

/**
 * Promotes an existing account to the admin role.
 * Usage: npm run db:admin -- you@example.com
 */
async function main() {
  const email = process.argv[2]?.trim().toLowerCase();

  if (!email) {
    console.error("Usage: npm run db:admin -- <email>");
    process.exitCode = 1;
    return;
  }

  const db = await getDb();
  const [row] = await db
    .update(users)
    .set({ role: "admin" })
    .where(eq(users.email, email))
    .returning({ id: users.id, email: users.email });

  if (!row) {
    console.error(`No account found for ${email}. Register the account first.`);
    process.exitCode = 1;
  } else {
    console.log(`Promoted ${row.email} to administrator.`);
  }

  await closeDb();
}

main().catch(async (error) => {
  console.error(error);
  await closeDb();
  process.exitCode = 1;
});
