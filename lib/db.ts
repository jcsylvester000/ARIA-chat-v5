import { neon } from "@neondatabase/serverless";

/**
 * Neon Postgres client.
 * Uses the HTTP driver which works in both Node and Edge runtimes and is
 * ideal for serverless / Netlify functions (no long-lived connections).
 */
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  // Fail loudly at import time in dev so misconfiguration is obvious.
  console.warn(
    "[aria] DATABASE_URL is not set. Copy .env.example to .env.local and fill it in."
  );
}

export const sql = neon(connectionString ?? "");

let schemaReady: Promise<void> | null = null;

/**
 * Creates the tables if they do not exist. Runs once per server process.
 * Each user's conversations and messages are scoped by user_id so data is
 * never shared across accounts.
 */
export async function ensureSchema(): Promise<void> {
  if (schemaReady) return schemaReady;

  schemaReady = (async () => {
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id          BIGSERIAL PRIMARY KEY,
        email       TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS conversations (
        id                   BIGSERIAL PRIMARY KEY,
        user_id              BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        cody_conversation_id TEXT NOT NULL,
        title                TEXT NOT NULL DEFAULT 'New conversation',
        created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
        updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS messages (
        id              BIGSERIAL PRIMARY KEY,
        conversation_id BIGINT NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
        role            TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
        content         TEXT NOT NULL,
        created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
      )
    `;

    await sql`CREATE INDEX IF NOT EXISTS idx_conversations_user ON conversations(user_id)`;
    await sql`CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id)`;
  })();

  return schemaReady;
}
