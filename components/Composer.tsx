"use client";

import { useRef, useState } from "react";
import { SendIcon } from "./icons";

export function Composer({
  onSend,
  disabled,
  placeholder = "Ask Aria anything…",
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}) {
  const [value, setValue] = useState("");
  const taRef = useRef<HTMLTextAreaElement>(null);

  function submit() {
    const text = value.trim();
    if (!text || disabled) return;
    onSend(text);
    setValue("");
    if (taRef.current) taRef.current.style.height = "auto";
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function autoGrow(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
  }

  return (
    <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 shadow-sm focus-within:border-accent/60">
      <textarea
        ref={taRef}
        rows={1}
        value={value}
        onChange={autoGrow}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="aria-scroll max-h-[140px] flex-1 resize-none bg-transparent px-2 py-1.5 text-[14px] text-foreground outline-none placeholder:text-muted"
      />
      <button
        onClick={submit}
        disabled={disabled || !value.trim()}
        aria-label="Send message"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent text-[color:var(--accent-contrast)] transition hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        <SendIcon />
      </button>
    </div>
  );
}
