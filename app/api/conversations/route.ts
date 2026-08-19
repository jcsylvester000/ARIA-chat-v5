import { NextResponse } from "next/server";
import { ensureSchema, sql } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { createCodyConversation } from "@/lib/cody";

export const runtime = "nodejs";

/** List the current user's conversations (most recently updated first). */
export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSchema();

  const rows = await sql`
    SELECT id, title, created_at, updated_at
    FROM conversations
    WHERE user_id = ${session.userId}
    ORDER BY updated_at DESC
  `;

  return NextResponse.json({ conversations: rows });
}

/** Create a new conversation (also creates a fresh getCody conversation for memory). */
export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSchema();

  let title = "New conversation";
  try {
    const body = (await req.json()) as { title?: string };
    if (body.title && body.title.trim()) title = body.title.trim().slice(0, 120);
  } catch {
    // no body is fine
  }

  try {
    const codyId = await createCodyConversation(
      `aria-user-${session.userId}-${title}`
    );

    const rows = await sql`
      INSERT INTO conversations (user_id, cody_conversation_id, title)
      VALUES (${session.userId}, ${codyId}, ${title})
      RETURNING id, title, created_at, updated_at
    `;

    return NextResponse.json({ conversation: rows[0] });
  } catch (err) {
    console.error("[conversations:create]", err);
    return NextResponse.json(
      { error: "Could not start a new conversation." },
      { status: 502 }
    );
  }
}
