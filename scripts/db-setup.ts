import { closeDb, getDb } from "../src/db";

async function main() {
  const db = await getDb();
  const result = await db.execute("select current_database() as database");
  const row = result.rows[0] as { database?: string } | undefined;

  console.log(`ELEVARO database ready (${row?.database ?? "pglite"}).`);
  await closeDb();
}

main().catch(async (error) => {
  console.error(error);
  await closeDb();
  process.exitCode = 1;
});
