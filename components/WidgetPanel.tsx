"use client";

import type { AriaChat } from "@/lib/useAriaChat";
import { ChatMessages } from "./ChatMessages";
import { Composer } from "./Composer";
import { AriaMark } from "./Brand";
import { CloseIcon, ExpandIcon, PlusIcon } from "./icons";

/**
 * The compact chat panel used inside the floating widget — both on the public
 * demo page and in the in-app "widget mode" on /chat. Assumes the user is
 * authenticated (the caller handles the signed-out case).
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
    <div className="aria-pop flex h-[560px] max-h-[80vh] w-[380px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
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
          <button
            onClick={chat.newConversation}
            aria-label="New conversation"
            className="rounded-md p-1.5 transition hover:bg-white/20"
          >
            <PlusIcon />
          </button>
          {onExpand && (
            <button
              onClick={onExpand}
              aria-label="Expand to fullscreen"
              title="Expand to fullscreen"
              className="rounded-md p-1.5 transition hover:bg-white/20"
            >
              <ExpandIcon />
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close chat"
            className="rounded-md p-1.5 transition hover:bg-white/20"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="aria-scroll flex-1 overflow-y-auto px-3.5 py-4">
        <ChatMessages
          messages={chat.messages}
          sending={chat.sending}
          emptyHint={
            <div className="max-w-[260px]">
              <div className="mb-3 flex justify-center">
                <AriaMark size={40} />
              </div>
              <p className="text-sm font-medium">How can Aria help today?</p>
              <p className="mt-1 text-xs text-muted">
                Ask about Philippine retail, real estate, leasing, or workforce
                intelligence.
              </p>
            </div>
          }
        />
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
          placeholder="Write to Aria…"
        />
      </div>
    </div>
  );
}
