import { Pool } from 'pg';

let pool: Pool | undefined;

function getPool(): Pool {
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  }
  return pool;
}

export async function initDb(): Promise<void> {
  const db = getPool();
  await db.query(`
    CREATE TABLE IF NOT EXISTS links (
      id        SERIAL PRIMARY KEY,
      slug      VARCHAR(10) UNIQUE NOT NULL,
      url       TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
}

export function query(text: string, params?: unknown[]) {
  return getPool().query(text, params);
}
