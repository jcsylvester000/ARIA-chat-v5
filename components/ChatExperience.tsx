"use client";

import { useState } from "react";
import { useAriaChat } from "@/lib/useAriaChat";
import { ChatApp } from "./ChatApp";
import { WidgetPanel } from "./WidgetPanel";
import { ThemeToggle } from "./ThemeToggle";
import { AriaMark, AriaWordmark } from "./Brand";
import { ChatIcon, CloseIcon, ExpandIcon } from "./icons";

type Mode = "fullscreen" | "widget";

/**
 * Owns the chat state and the fullscreen ⇄ widget toggle. Both views read from
 * the same useAriaChat instance, so switching modes preserves the active
 * conversation and messages.
 */
export function ChatExperience({ userEmail }: { userEmail: string }) {
  const chat = useAriaChat();
  const [mode, setMode] = useState<Mode>("fullscreen");
  const [widgetOpen, setWidgetOpen] = useState(true);

  if (mode === "fullscreen") {
    return (
      <ChatApp
        userEmail={userEmail}
        chat={chat}
        onSwitchToWidget={() => {
          setMode("widget");
          setWidgetOpen(true);
        }}
      />
    );
  }

  // Widget mode: the floating widget over a branded backdrop, previewing how
  // the embeddable widget looks on a host page — same conversation as fullscreen.
  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background">
      <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-3">
        <AriaWordmark />
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMode("fullscreen")}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent px-3 text-sm font-medium text-[color:var(--accent-contrast)] transition hover:bg-accent-hover"
          >
            <ExpandIcon />
            <span>Fullscreen</span>
          </button>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-6 text-center">
        <div className="max-w-md">
          <div className="mb-5 flex justify-center">
            <AriaMark size={56} />
          </div>
          <h2 className="font-heading text-2xl">Widget view</h2>
          <p className="mt-2 text-sm text-muted">
            This is how Aria appears as a floating widget embedded on a page.
            Your conversation is shared with the fullscreen view — switch back
            anytime with the Fullscreen button or the expand icon in the widget.
          </p>
        </div>
      </div>

      {/* Floating widget */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
        {widgetOpen && (
          <div className="mb-3">
            <WidgetPanel
              chat={chat}
              onClose={() => setWidgetOpen(false)}
              onExpand={() => setMode("fullscreen")}
            />
          </div>
        )}
        <button
          onClick={() => setWidgetOpen((o) => !o)}
          aria-label={widgetOpen ? "Close Aria chat" : "Open Aria chat"}
          className="flex h-14 w-14 items-center justify-center rounded-full text-[color:var(--accent-contrast)] shadow-lg transition hover:scale-105"
          style={{
            background:
              "linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)",
          }}
        >
          {widgetOpen ? <CloseIcon /> : <ChatIcon />}
        </button>
      </div>
    </div>
  );
}
