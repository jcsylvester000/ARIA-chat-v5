"use client";

import type { AriaChat } from "@/lib/useAriaChat";
import { ChatMessages } from "./ChatMessages";
import { Composer } from "./Composer";
import { AriaGreeting } from "./AriaAvatar";
import { GridLogo } from "./GridLogo";
import { AskAriaTitle } from "./AskAriaTitle";
import { TopicPicker } from "./TopicPicker";
import { CloseIcon, ExpandIcon, PlusIcon } from "./icons";

const EXAMPLES = [
  "What is the zonal valuation in Valenzuela City?",
  "Ano ang magandang gawing negosyo sa Valenzuela?",
];

/**
 * Compact chat panel used inside the floating widget (demo page and in-app
 * widget mode). Assumes the user is authenticated.
 */
export function WidgetPanel({
  chat,
  onExpand,
  onClose,
}: {
  chat: AriaChat;
  onExpand?: () => void;
  onClose: () => void;
}) {
  return (
    <div className="aria-pop flex h-[600px] max-h-[82vh] w-[390px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
      {/* Header — Nile Blue with GRID mark + ARIA */}
      <div
        className="flex items-center justify-between px-4 py-3 text-white"
        style={{ background: "#1C335E" }}
      >
        <div className="flex items-center gap-2.5">
          <GridLogo size={34} />
          <span className="font-heading text-[20px] tracking-wide">ARIA</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={chat.newConversation}
            aria-label="New conversation"
            className="rounded-md p-1.5 transition hover:bg-white/15"
          >
            <PlusIcon />
          </button>
          {onExpand && (
            <button
              onClick={onExpand}
              aria-label="Expand to fullscreen"
              title="Expand to fullscreen"
              className="rounded-md p-1.5 transition hover:bg-white/15"
            >
              <ExpandIcon />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close chat"
            className="rounded-md p-1.5 transition hover:bg-white/15"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="aria-scroll flex-1 overflow-y-auto px-3.5 py-4">
        {chat.messages.length === 0 ? (
          <div className="flex flex-col items-center">
            <AriaGreeting height={132} />
            <AskAriaTitle className="mt-2 px-1 text-center text-[15px]" />
            <div className="mt-3 flex w-full flex-col items-center gap-1.5">
              {EXAMPLES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => chat.sendMessage(ex)}
                  className="text-center text-[13px] text-[color:var(--secondary)] transition hover:underline"
                >
                  {ex}
                </button>
              ))}
              <p className="mt-0.5 text-center text-[12px] text-muted">
                You may ask ARIA anything about real estate in the Philippines.
              </p>
            </div>
            <div className="mt-4 w-full">
              <TopicPicker onSend={chat.sendMessage} compact />
            </div>
          </div>
        ) : (
          <ChatMessages messages={chat.messages} sending={chat.sending} />
        )}
      </div>

      {/* Composer */}
      <div className="border-t border-border bg-surface px-3 py-3">
        {chat.error && (
          <p className="mb-1.5 text-[11px] text-[color:var(--danger)]">
            {chat.error}
          </p>
        )}
        <Composer
          onSend={chat.sendMessage}
          disabled={chat.sending}
          placeholder="Type your message…"
          tone="secondary"
        />
      </div>
    </div>
  );
}
