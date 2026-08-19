"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAriaChat } from "@/lib/useAriaChat";
import { WidgetPanel } from "./WidgetPanel";
import { AriaMark } from "./Brand";
import { ChatIcon, CloseIcon } from "./icons";

/**
 * Floating chat-bubble widget for the public demo/host page. Sits bottom-right
 * and expands into the compact chat panel. Requires the visitor to be signed
 * in; otherwise it invites them to sign in. "Expand" jumps to /chat.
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
        <div className="mb-3">
          {authState === "out" ? (
            <div className="aria-pop flex h-[420px] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-background px-6 text-center shadow-2xl">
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
            <WidgetPanel
              chat={chat}
              onClose={() => setOpen(false)}
              onExpand={() => {
                window.location.href = "/chat";
              }}
            />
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
