import { NextResponse } from "next/server";
import { ensureSchema, sql } from "@/lib/db";
import { getSession } from "@/lib/auth";

export const runtime = "nodejs";

async function ownsConversation(userId: number, conversationId: number) {
  const rows = await sql`
    SELECT id FROM conversations
    WHERE id = ${conversationId} AND user_id = ${userId}
  `;
  return rows.length > 0;
}

/** Get all messages for a conversation (only if it belongs to the user). */
export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSchema();

  const { id } = await params;
  const conversationId = Number(id);
  if (!Number.isFinite(conversationId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  if (!(await ownsConversation(session.userId, conversationId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const messages = await sql`
    SELECT id, role, content, created_at
    FROM messages
    WHERE conversation_id = ${conversationId}
    ORDER BY id ASC
  `;

  return NextResponse.json({ messages });
}

/** Delete a conversation and its messages (only if owned by the user). */
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await ensureSchema();

  const { id } = await params;
  const conversationId = Number(id);
  if (!Number.isFinite(conversationId)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  if (!(await ownsConversation(session.userId, conversationId))) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await sql`DELETE FROM conversations WHERE id = ${conversationId}`;
  return NextResponse.json({ ok: true });
}
