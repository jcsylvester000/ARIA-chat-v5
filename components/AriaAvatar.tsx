"use client";

/**
 * Aria's avatar. Uses the provided GRID character art.
 * - `face`     — circular headshot used beside assistant messages and as the
 *                "thinking" avatar (with a gentle float + optional thought bubble).
 * - `greeting` — full arms-open pose for the empty-state welcome, with a soft
 *                idle float and a subtle wave.
 */

export function AriaFace({
  size = 30,
  thinking = false,
}: {
  size?: number;
  thinking?: boolean;
}) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-muted ring-1 ring-border ${
        thinking ? "aria-float" : ""
      }`}
      style={{ width: size, height: size }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/avatar/aria-face.png"
        alt="Aria"
        width={size}
        height={size}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

export function AriaThinking({ size = 30 }: { size?: number }) {
  return (
    <span className="relative inline-flex">
      <AriaFace size={size} thinking />
      {/* little thought bubble with animated dots */}
      <span className="absolute -right-1 -top-2 flex items-center gap-0.5 rounded-full border border-border bg-surface px-1.5 py-1 shadow-sm">
        <span className="aria-dot h-1 w-1 rounded-full bg-accent" />
        <span className="aria-dot h-1 w-1 rounded-full bg-accent" />
        <span className="aria-dot h-1 w-1 rounded-full bg-accent" />
      </span>
    </span>
  );
}

export function AriaGreeting({
  height = 200,
  variant = "hello",
}: {
  height?: number;
  variant?: "hello" | "bubble";
}) {
  const src = variant === "bubble" ? "/avatar/aria-bubble.png" : "/avatar/aria-hello.png";
  return (
    <span className="aria-float inline-flex" style={{ height }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Aria, your Grid assistant"
        style={{ height }}
        className="w-auto select-none drop-shadow-sm"
        draggable={false}
      />
    </span>
  );
}
