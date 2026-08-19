"use client";

import { useState } from "react";
import { TOPICS, type Topic } from "@/lib/topics";

/**
 * Topic-focus picker. The user picks a topic to focus on, then Aria offers
 * refined starter questions to help shape their inquiry. Used in both the
 * widget and the fullscreen empty state.
 */
export function TopicPicker({
  onSend,
  compact = false,
}: {
  onSend: (text: string) => void;
  compact?: boolean;
}) {
  const [topic, setTopic] = useState<Topic | null>(null);

  if (topic) {
    return (
      <div className="aria-fade-in w-full">
        <button
          onClick={() => setTopic(null)}
          className="mb-2 inline-flex items-center gap-1 text-xs font-medium text-muted transition hover:text-foreground"
        >
          <span aria-hidden>←</span> All topics
        </button>

        <div className="rounded-xl border border-border bg-surface p-3">
          <div className="flex items-center gap-2">
            <span className="text-lg" aria-hidden>
              {topic.glyph}
            </span>
            <div className="min-w-0">
              <div className="font-heading text-[15px] leading-tight">
                {topic.label}
              </div>
              <div className="truncate text-[11px] text-muted">
                {topic.blurb}
              </div>
            </div>
          </div>

          <p className="mt-3 text-[11px] font-medium uppercase tracking-wide text-muted">
            Try one of these
          </p>
          <div className="mt-1.5 flex flex-col gap-1.5">
            {topic.questions.map((q) => (
              <button
                key={q}
                onClick={() => onSend(q)}
                className="rounded-lg border border-border bg-background px-3 py-2 text-left text-[13px] leading-snug text-foreground transition hover:border-accent/50 hover:bg-surface-muted"
              >
                {q}
              </button>
            ))}
          </div>
          <p className="mt-2.5 text-center text-[11px] text-muted">
            …or type your own question below.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-muted">
        Choose a focus
      </p>
      <div
        className={`grid gap-1.5 ${compact ? "grid-cols-1" : "grid-cols-2"}`}
      >
        {TOPICS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTopic(t)}
            className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-left text-[13px] text-foreground transition hover:border-accent/50 hover:bg-surface-muted"
          >
            <span className="text-base" aria-hidden>
              {t.glyph}
            </span>
            <span className="leading-tight">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
