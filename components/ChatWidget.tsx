"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAriaChat } from "@/lib/useAriaChat";
import { ChatMessages } from "./ChatMessages";
import { Composer } from "./Composer";
import { AriaMark } from "./Brand";
import { ChatIcon, CloseIcon, ExpandIcon, PlusIcon } from "./icons";

/**
 * Floating chat-bubble widget. Sits bottom-right and expands into a compact
 * chat panel. "Expand" jumps to the fullscreen /chat experience.
 * Requires the visitor to be signed in; otherwise it invites them to sign in.
 */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [authState, setAuthState] = useState<"loading" | "in" | "out">(
    "loading"
  );
  const chat = useAriaChat();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => setAuthState(d.user ? "in" : "out"))
      .catch(() => setAuthState("out"));
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="aria-pop mb-3 flex h-[560px] max-h-[80vh] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 text-[color:var(--accent-contrast)]"
            style={{
              background:
                "linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)",
            }}
          >
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 text-sm font-semibold">
                A
              </span>
              <div className="leading-tight">
                <div className="font-heading text-[15px]">Aria V5</div>
                <div className="font-secondary text-[12px] opacity-85">
                  Grid assistant
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {authState === "in" && (
                <>
                  <button
                    onClick={chat.newConversation}
                    aria-label="New conversation"
                    className="rounded-md p-1.5 transition hover:bg-white/20"
                  >
                    <PlusIcon />
                  </button>
                  <Link
                    href="/chat"
                    aria-label="Open fullscreen"
                    className="rounded-md p-1.5 transition hover:bg-white/20"
                  >
                    <ExpandIcon />
                  </Link>
                </>
              )}
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="rounded-md p-1.5 transition hover:bg-white/20"
              >
                <CloseIcon />
              </button>
            </div>
          </div>

          {/* Body */}
          {authState === "out" ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <AriaMark size={44} />
              <p className="text-sm text-muted">
                Sign in to chat with Aria and save your conversations.
              </p>
              <Link
                href="/login"
                className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-[color:var(--accent-contrast)] transition hover:bg-accent-hover"
              >
                Sign in
              </Link>
            </div>
          ) : (
            <>
              <div className="aria-scroll flex-1 overflow-y-auto px-3.5 py-4">
                <ChatMessages
                  messages={chat.messages}
                  sending={chat.sending}
                  emptyHint={
                    <div className="max-w-[260px]">
                      <div className="mb-3 flex justify-center">
                        <AriaMark size={40} />
                      </div>
                      <p className="text-sm font-medium">
                        How can Aria help today?
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Ask about Philippine retail, real estate, leasing, or
                        workforce intelligence.
                      </p>
                    </div>
                  }
                />
              </div>
              <div className="border-t border-border bg-surface px-3 py-3">
                {chat.error && (
                  <p className="mb-1.5 text-[11px] text-[color:var(--danger)]">
                    {chat.error}
                  </p>
                )}
                <Composer
                  onSend={chat.sendMessage}
                  disabled={chat.sending || authState === "loading"}
                  placeholder="Write to Aria…"
                />
              </div>
            </>
          )}
        </div>
      )}

      {/* Launcher bubble */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close Aria chat" : "Open Aria chat"}
        className="flex h-14 w-14 items-center justify-center rounded-full text-[color:var(--accent-contrast)] shadow-lg transition hover:scale-105"
        style={{
          background:
            "linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)",
        }}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
      </button>
    </div>
  );
}
