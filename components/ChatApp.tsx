"use client";

import { useRouter } from "next/navigation";
import type { AriaChat } from "@/lib/useAriaChat";
import { Sidebar } from "./Sidebar";
import { ChatMessages } from "./ChatMessages";
import { Composer } from "./Composer";
import { ThemeToggle } from "./ThemeToggle";
import { AriaMark } from "./Brand";
import { CollapseIcon, LogoutIcon } from "./icons";

const SUGGESTIONS = [
  "What retail leasing strategies work best in the Philippines?",
  "Summarize the Valenzuela City labor market and skills demand.",
  "What technical skills do small-business e-commerce roles need?",
  "How should I plan upfront costs and risk for a new lease?",
];

export function ChatApp({
  userEmail,
  chat,
  onSwitchToWidget,
}: {
  userEmail: string;
  chat: AriaChat;
  onSwitchToWidget?: () => void;
}) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <div className="hidden md:flex">
        <Sidebar
          conversations={chat.conversations}
          activeId={chat.activeId}
          onSelect={chat.selectConversation}
          onNew={chat.newConversation}
          onDelete={chat.deleteConversation}
          loading={chat.loadingList}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3">
          <div className="flex items-center gap-2.5 md:hidden">
            <AriaMark size={28} />
            <span className="font-heading text-[16px]">Aria V5</span>
          </div>
          <div className="hidden text-sm font-medium text-foreground md:block">
            {chat.activeId
              ? chat.conversations.find((c) => c.id === chat.activeId)?.title ??
                "Conversation"
              : "New chat"}
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-muted sm:block">
              {userEmail}
            </span>
            {onSwitchToWidget && (
              <button
                onClick={onSwitchToWidget}
                aria-label="Switch to widget view"
                title="Switch to widget view"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-medium text-muted transition hover:text-foreground hover:bg-surface-muted"
              >
                <CollapseIcon />
                <span className="hidden sm:inline">Widget view</span>
              </button>
            )}
            <ThemeToggle />
            <button
              onClick={logout}
              aria-label="Sign out"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:text-foreground hover:bg-surface-muted"
            >
              <LogoutIcon />
            </button>
          </div>
        </header>

        {/* Messages */}
        <main className="aria-scroll flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-3xl px-4 py-6">
            <ChatMessages
              messages={chat.messages}
              sending={chat.sending}
              emptyHint={
                <div className="mx-auto max-w-lg">
                  <div className="mb-4 flex justify-center">
                    <AriaMark size={52} />
                  </div>
                  <h2 className="text-xl font-semibold">
                    Hi{userEmail ? `, ${userEmail.split("@")[0]}` : ""} 👋
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">
                    I&apos;m Aria — your Grid assistant for Philippine retail,
                    real estate, and workforce intelligence. Ask me anything, or
                    start with one of these:
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => chat.sendMessage(s)}
                        className="rounded-xl border border-border bg-surface px-3.5 py-3 text-left text-[13px] text-foreground transition hover:border-accent/50 hover:bg-surface-muted"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              }
            />
          </div>
        </main>

        {/* Composer */}
        <div className="border-t border-border bg-surface px-4 py-3">
          <div className="mx-auto w-full max-w-3xl">
            {chat.error && (
              <p className="mb-2 text-xs text-[color:var(--danger)]">
                {chat.error}
              </p>
            )}
            <Composer onSend={chat.sendMessage} disabled={chat.sending} />
            <p className="mt-2 text-center text-[11px] text-muted">
              Aria can make mistakes. Verify important details with Grid.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
