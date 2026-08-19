"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/lib/types";
import { AriaFace, AriaThinkingAnim } from "./AriaAvatar";

function TypingDots() {
  return (
    <span className="inline-flex items-center gap-1 py-1">
      <span className="aria-dot h-1.5 w-1.5 rounded-full bg-current" />
      <span className="aria-dot h-1.5 w-1.5 rounded-full bg-current" />
      <span className="aria-dot h-1.5 w-1.5 rounded-full bg-current" />
    </span>
  );
}

function Bubble({ message, sending }: { message: Message; sending: boolean }) {
  const isUser = message.role === "user";
  const showTyping =
    !isUser && message.content === "" && sending;

  return (
    <div
      className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"} ${
        showTyping ? "items-end" : "items-start"
      }`}
    >
      {!isUser && (
        <div className="shrink-0">
          {showTyping ? (
            <AriaThinkingAnim size={48} />
          ) : (
            <AriaFace size={30} />
          )}
        </div>
      )}
      <div
        className={`max-w-[80%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed shadow-sm ${
          isUser
            ? "rounded-br-md text-[color:var(--user-bubble-text)]"
            : "rounded-bl-md border border-border text-[color:var(--bot-bubble-text)]"
        }`}
        style={{
          background: isUser ? "var(--user-bubble)" : "var(--bot-bubble)",
        }}
      >
        {showTyping ? <TypingDots /> : message.content}
      </div>
    </div>
  );
}

export function ChatMessages({
  messages,
  sending,
  emptyHint,
}: {
  messages: Message[];
  sending: boolean;
  emptyHint?: React.ReactNode;
}) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex h-full items-center justify-center px-6 text-center">
        {emptyHint}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {messages.map((m) => (
        <Bubble key={m.id} message={m} sending={sending} />
      ))}
      <div ref={endRef} />
    </div>
  );
}
