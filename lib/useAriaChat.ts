"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Conversation, Message } from "./types";

/**
 * Shared chat state used by both the fullscreen window and the floating widget.
 * Handles conversation list, active conversation, message history and the
 * streaming send flow (SSE proxied from getCody).
 */
export function useAriaChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const activeIdRef = useRef<number | null>(null);
  activeIdRef.current = activeId;

  const refreshConversations = useCallback(async () => {
    try {
      const res = await fetch("/api/conversations");
      if (!res.ok) return;
      const data = await res.json();
      setConversations(data.conversations ?? []);
      return data.conversations as Conversation[];
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    refreshConversations();
  }, [refreshConversations]);

  const loadMessages = useCallback(async (conversationId: number) => {
    setLoadingMessages(true);
    setError(null);
    try {
      const res = await fetch(`/api/conversations/${conversationId}`);
      if (!res.ok) {
        setMessages([]);
        return;
      }
      const data = await res.json();
      setMessages(data.messages ?? []);
    } finally {
      setLoadingMessages(false);
    }
  }, []);

  const selectConversation = useCallback(
    (conversationId: number) => {
      setActiveId(conversationId);
      loadMessages(conversationId);
    },
    [loadMessages]
  );

  const newConversation = useCallback(async (): Promise<number | null> => {
    setError(null);
    const res = await fetch("/api/conversations", { method: "POST" });
    if (!res.ok) {
      setError("Could not start a new conversation.");
      return null;
    }
    const data = await res.json();
    const conv = data.conversation as Conversation;
    setConversations((prev) => [conv, ...prev]);
    setActiveId(conv.id);
    setMessages([]);
    return conv.id;
  }, []);

  const deleteConversation = useCallback(
    async (conversationId: number) => {
      await fetch(`/api/conversations/${conversationId}`, { method: "DELETE" });
      setConversations((prev) => prev.filter((c) => c.id !== conversationId));
      if (activeIdRef.current === conversationId) {
        setActiveId(null);
        setMessages([]);
      }
    },
    []
  );

  const sendMessage = useCallback(
    async (text: string) => {
      const content = text.trim();
      if (!content || sending) return;
      setError(null);

      // Make sure there is an active conversation.
      let convId = activeIdRef.current;
      if (convId === null) {
        convId = await newConversation();
        if (convId === null) return;
      }

      setSending(true);
      const userMsg: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content,
      };
      const botMsgId = `a-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: botMsgId, role: "assistant", content: "" },
      ]);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId: convId, content }),
        });

        if (!res.ok || !res.body) {
          throw new Error("Request failed");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let done = false;

        while (!done) {
          const { value, done: streamDone } = await reader.read();
          if (streamDone) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split("\n\n");
          buffer = events.pop() ?? "";

          for (const event of events) {
            const line = event
              .split("\n")
              .find((l) => l.startsWith("data:"));
            if (!line) continue;
            const payload = line.slice(5).trim();
            if (payload === "[DONE]") {
              done = true;
              break;
            }
            try {
              const parsed = JSON.parse(payload) as {
                chunk?: string;
                error?: string;
              };
              if (parsed.error) {
                setError(parsed.error);
              }
              if (parsed.chunk) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === botMsgId
                      ? { ...m, content: m.content + parsed.chunk }
                      : m
                  )
                );
              }
            } catch {
              // ignore
            }
          }
        }

        // Refresh titles / ordering after the exchange.
        refreshConversations();
      } catch {
        setError("The assistant could not respond. Please try again.");
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botMsgId && m.content === ""
              ? { ...m, content: "⚠️ Something went wrong. Please try again." }
              : m
          )
        );
      } finally {
        setSending(false);
      }
    },
    [sending, newConversation, refreshConversations]
  );

  return {
    conversations,
    activeId,
    messages,
    loadingList,
    loadingMessages,
    sending,
    error,
    setError,
    refreshConversations,
    selectConversation,
    newConversation,
    deleteConversation,
    sendMessage,
  };
}

export type AriaChat = ReturnType<typeof useAriaChat>;
