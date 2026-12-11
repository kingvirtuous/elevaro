import { mkdirSync } from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import { drizzle as drizzlePglite, type PgliteDatabase } from "drizzle-orm/pglite";
import { migrate as migratePglite } from "drizzle-orm/pglite/migrator";
import {
  drizzle as drizzlePostgres,
  type PostgresJsDatabase,
} from "drizzle-orm/postgres-js";
import { migrate as migratePostgres } from "drizzle-orm/postgres-js/migrator";
import postgres, { type Sql } from "postgres";
import * as schema from "./schema";
import { seedDatabase } from "./seed";

export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

interface DatabaseState {
  client?: PGlite | Sql;
  db?: Database;
  ready?: Promise<Database>;
  hosted?: boolean;
}

const globalForDatabase = globalThis as unknown as {
  __elevaroDatabase?: DatabaseState;
};

const state: DatabaseState = (globalForDatabase.__elevaroDatabase ??= {});

function hostedConnectionString(): string | null {
  const url = process.env.DATABASE_URL?.trim();
  return url ? url : null;
}

/**
 * Uses a hosted PostgreSQL database when DATABASE_URL is configured (for
 * example Neon or Supabase on Vercel). Otherwise falls back to an embedded
 * PGlite database on the local filesystem for development.
 */
function createDatabase(): Database {
  const connectionString = hostedConnectionString();

  if (connectionString) {
    // Serverless functions should keep one connection per instance. Disabling
    // prepared statements keeps compatibility with pooled connection strings.
    const client = postgres(connectionString, { max: 1, prepare: false });
    const db = drizzlePostgres(client, { schema });

    state.client = client;
    state.db = db;
    state.hosted = true;

    return db;
  }

  const dataDirectory = path.resolve(
    /* turbopackIgnore: true */
    process.env.PGLITE_DATA_DIR ?? path.join(process.cwd(), ".data", "elevaro"),
  );

  mkdirSync(dataDirectory, { recursive: true });

  const client = new PGlite(dataDirectory);
  const db = drizzlePglite(client, { schema });

  state.client = client;
  state.db = db;
  state.hosted = false;

  return db;
}

async function initializeDatabase(): Promise<Database> {
  const db = state.db ?? createDatabase();

  // The embedded database owns its local files, so it can migrate and seed
  // itself on first use. Hosted databases are prepared with `npm run db:setup`.
  if (!state.hosted) {
    await migratePglite(db as PgliteDatabase<typeof schema>, {
      migrationsFolder: path.join(process.cwd(), "drizzle"),
    });
    await seedDatabase(db);
  }

  return db;
}

/**
 * Returns the shared PostgreSQL connection.
 *
 * Locally this applies pending migrations and seeds the demonstration
 * catalogue on first use. When DATABASE_URL is set, the connection is returned
 * directly so serverless instances do not race to run migrations.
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

/**
 * Applies migrations and seeds the catalogue on whatever database is
 * configured. Used by `npm run db:setup` and intended to run once before a
 * production deployment.
 */
export async function setupDatabase(): Promise<Database> {
  const db = await getDb();

  if (state.hosted) {
    await migratePostgres(db as PostgresJsDatabase<typeof schema>, {
      migrationsFolder: path.join(process.cwd(), "drizzle"),
    });
  }

  await seedDatabase(db);

  return db;
}

export async function closeDb(): Promise<void> {
  if (state.client instanceof PGlite) {
    await state.client.close();
  } else if (state.client) {
    await state.client.end({ timeout: 5 });
  }

  state.client = undefined;
  state.db = undefined;
  state.ready = undefined;
  state.hosted = undefined;
}
