"use client";

import type { Conversation } from "@/lib/types";
import { AriaWordmark } from "./Brand";
import { PlusIcon, TrashIcon } from "./icons";

export function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  loading,
}: {
  conversations: Conversation[];
  activeId: number | null;
  onSelect: (id: number) => void;
  onNew: () => void;
  onDelete: (id: number) => void;
  loading: boolean;
}) {
  return (
    <aside className="flex h-full w-72 shrink-0 flex-col border-r border-border bg-surface">
      <div className="flex items-center justify-between px-4 py-4">
        <AriaWordmark />
      </div>

      <div className="px-3">
        <button
          onClick={onNew}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-medium text-[color:var(--accent-contrast)] transition hover:bg-accent-hover"
        >
          <PlusIcon />
          New conversation
        </button>
      </div>

      <div className="mt-4 px-3 pb-1 text-[11px] font-medium uppercase tracking-wide text-muted">
        History
      </div>

      <nav className="aria-scroll flex-1 space-y-1 overflow-y-auto px-3 pb-4">
        {loading && (
          <p className="px-2 py-3 text-xs text-muted">Loading…</p>
        )}
        {!loading && conversations.length === 0 && (
          <p className="px-2 py-3 text-xs text-muted">
            No conversations yet. Start a new one above.
          </p>
        )}
        {conversations.map((c) => (
          <div
            key={c.id}
            className={`group flex items-center gap-1 rounded-lg text-sm transition ${
              activeId === c.id
                ? "bg-accent-soft text-foreground"
                : "text-muted hover:bg-surface-muted hover:text-foreground"
            }`}
          >
            <button
              onClick={() => onSelect(c.id)}
              className="flex-1 truncate px-3 py-2 text-left"
              title={c.title}
            >
              {c.title}
            </button>
            <button
              onClick={() => onDelete(c.id)}
              aria-label="Delete conversation"
              className="mr-1 hidden shrink-0 rounded-md p-1.5 text-muted transition hover:text-[color:var(--danger)] group-hover:block"
            >
              <TrashIcon />
            </button>
          </div>
        ))}
      </nav>
    </aside>
  );
}
