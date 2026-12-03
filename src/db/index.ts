import { mkdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { drizzle, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import * as schema from "./schema";
import { seedDatabase } from "./seed";

export type Database = PgliteDatabase<typeof schema>;

interface DatabaseState {
  client?: PGlite;
  db?: Database;
  ready?: Promise<Database>;
}

const globalForDatabase = globalThis as unknown as {
  __elevaroDatabase?: DatabaseState;
};

const state: DatabaseState = (globalForDatabase.__elevaroDatabase ??= {});

function createDatabase(): Database {
  const dataDirectory = path.resolve(
    /* turbopackIgnore: true */
    process.env.PGLITE_DATA_DIR ?? path.join(process.cwd(), ".data", "elevaro"),
  );

  mkdirSync(dataDirectory, { recursive: true });

  const client = new PGlite(dataDirectory);
  const db = drizzle(client, { schema });

  state.client = client;
  state.db = db;

  return db;
}

async function initializeDatabase(): Promise<Database> {
  const db = state.db ?? createDatabase();

  await migrate(db, {
    migrationsFolder: path.join(process.cwd(), "drizzle"),
  });
  await seedDatabase(db);

  return db;
}

/**
 * Returns the shared embedded PostgreSQL connection.
 *
 * The first call applies pending migrations and seeds the demonstration
 * catalogue. The promise is cached for the lifetime of the server process so
 * migrations and seeding only run once.
 */
export function getDb(): Promise<Database> {
  if (!state.ready) {
    state.ready = initializeDatabase().catch((error: unknown) => {
      state.ready = undefined;
      throw error;
    });
  }

  return state.ready;
}

export async function closeDb(): Promise<void> {
  if (state.client) {
    await state.client.close();
  }
  state.client = undefined;
  state.db = undefined;
  state.ready = undefined;
}
