/**
 * Thin wrapper around the getCody (meetcody.ai) REST API.
 * Docs: https://developers.meetcody.ai
 *
 * The API key and bot id are read from server-side env vars and are never
 * exposed to the browser.
 */
const CODY_BASE = "https://getcody.ai/api/v1";

function apiKey(): string {
  const key = process.env.CODY_API_KEY;
  if (!key) throw new Error("CODY_API_KEY is not set");
  return key;
}

function botId(): string {
  const id = process.env.CODY_BOT_ID;
  if (!id) throw new Error("CODY_BOT_ID is not set");
  return id;
}

/** Creates a new getCody conversation and returns its id (used for bot memory). */
export async function createCodyConversation(name: string): Promise<string> {
  const res = await fetch(`${CODY_BASE}/conversations`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: name.slice(0, 120), bot_id: botId() }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`getCody create conversation failed (${res.status}): ${text}`);
  }

  const json = (await res.json()) as { data: { id: string } };
  return json.data.id;
}

/**
 * Requests a streamed reply for a message. Returns the SSE stream URL that the
 * server then reads and forwards to the client.
 */
export async function requestCodyStreamUrl(
  conversationId: string,
  content: string
): Promise<string> {
  const res = await fetch(`${CODY_BASE}/messages/stream`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey()}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content: content.slice(0, 2000),
      conversation_id: conversationId,
      redirect: false,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`getCody stream request failed (${res.status}): ${text}`);
  }

  const json = (await res.json()) as { data: { stream_url: string } };
  return json.data.stream_url;
}

/**
 * Opens the SSE stream and yields plain text chunks as they arrive.
 * The getCody stream sends lines like:
 *   data: [START]
 *   data: {"chunk":"Hello"}
 *   data: [END]
 */
export async function* streamCodyChunks(
  streamUrl: string
): AsyncGenerator<string, void, unknown> {
  const res = await fetch(streamUrl);
  if (!res.ok || !res.body) {
    throw new Error(`getCody stream connection failed (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    // SSE events are separated by a blank line.
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";

    for (const event of events) {
      const line = event
        .split("\n")
        .find((l) => l.startsWith("data:"));
      if (!line) continue;
      const payload = line.slice(5).trim();

      if (payload === "[START]") continue;
      if (payload === "[END]") return;

      try {
        const parsed = JSON.parse(payload) as { chunk?: string };
        if (parsed.chunk) yield parsed.chunk;
      } catch {
        // Ignore non-JSON keep-alive lines.
      }
    }
  }
}
