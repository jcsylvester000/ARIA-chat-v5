import { ensureSchema, sql } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { requestCodyStreamUrl, streamCodyChunks } from "@/lib/cody";

export const runtime = "nodejs";
// Streaming can take a while; give it room on platforms that allow it.
export const maxDuration = 60;

type ConversationRow = {
  id: number;
  cody_conversation_id: string;
  title: string;
};

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  await ensureSchema();

  const { conversationId, content } = (await req.json()) as {
    conversationId?: number;
    content?: string;
  };

  const text = (content ?? "").trim();
  if (!text) {
    return new Response(JSON.stringify({ error: "Message is empty." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const convRows = await sql`
    SELECT id, cody_conversation_id, title
    FROM conversations
    WHERE id = ${conversationId ?? 0} AND user_id = ${session.userId}
  `;
  const conversation = convRows[0] as ConversationRow | undefined;
  if (!conversation) {
    return new Response(JSON.stringify({ error: "Conversation not found." }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Persist the user's message immediately.
  await sql`
    INSERT INTO messages (conversation_id, role, content)
    VALUES (${conversation.id}, 'user', ${text})
  `;

  // If this is the first user message, use it as the conversation title.
  if (conversation.title === "New conversation") {
    const newTitle = text.slice(0, 60);
    await sql`
      UPDATE conversations SET title = ${newTitle} WHERE id = ${conversation.id}
    `;
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let full = "";
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(obj)}\n\n`));

      try {
        const streamUrl = await requestCodyStreamUrl(
          conversation.cody_conversation_id,
          text
        );

        for await (const chunk of streamCodyChunks(streamUrl)) {
          full += chunk;
          send({ chunk });
        }

        // Persist the assistant reply and bump the conversation timestamp.
        const answer = full.trim() || "(no response)";
        await sql`
          INSERT INTO messages (conversation_id, role, content)
          VALUES (${conversation.id}, 'assistant', ${answer})
        `;
        await sql`
          UPDATE conversations SET updated_at = now() WHERE id = ${conversation.id}
        `;

        controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
      } catch (err) {
        console.error("[chat:stream]", err);
        send({ error: "The assistant could not respond. Please try again." });
        controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
