import { closeDb, setupDatabase } from "../src/db";

async function main() {
  const db = await setupDatabase();
  const result = (await db.execute("select current_database() as database")) as unknown;
  const rows = Array.isArray(result)
    ? result
    : ((result as { rows?: unknown[] }).rows ?? []);
  const row = rows[0] as { database?: string } | undefined;

  console.log(`ELEVARO database ready (${row?.database ?? "pglite"}).`);
  await closeDb();
}

main().catch(async (error) => {
  console.error(error);
  await closeDb();
  process.exitCode = 1;
});
