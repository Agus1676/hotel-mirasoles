import { neon } from '@neondatabase/serverless';

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  return neon(url);
}

let tablesReady = false;

export async function ensureTables() {
  if (tablesReady) return;
  const sql = getSql();

  await sql`
    CREATE TABLE IF NOT EXISTS hotel_cms_state (
      id TEXT PRIMARY KEY,
      content JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS booking_inquiries (
      id BIGSERIAL PRIMARY KEY,
      guest_name TEXT NOT NULL,
      check_in DATE NOT NULL,
      check_out DATE NOT NULL,
      nights INTEGER NOT NULL DEFAULT 1,
      room_name TEXT NOT NULL,
      adults INTEGER NOT NULL DEFAULT 2,
      children INTEGER NOT NULL DEFAULT 0,
      parking BOOLEAN NOT NULL DEFAULT FALSE,
      comments TEXT NOT NULL DEFAULT '',
      source TEXT NOT NULL DEFAULT 'cotizador',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_booking_inquiries_created_at
    ON booking_inquiries (created_at DESC)
  `;

  tablesReady = true;
}

export async function getExpectedAdminPassword(): Promise<string> {
  try {
    await ensureTables();
    const sql = getSql();
    const rows = await sql`
      SELECT content->'security'->>'adminPassword' AS admin_password
      FROM hotel_cms_state
      WHERE id = 'main'
      LIMIT 1
    `;
    const dbPass = rows[0]?.admin_password;
    if (typeof dbPass === 'string' && dbPass.length >= 4) {
      return dbPass;
    }
  } catch {
    // Fallback to env/default
  }
  return process.env.ADMIN_PASSWORD || 'mirasoles2026';
}
