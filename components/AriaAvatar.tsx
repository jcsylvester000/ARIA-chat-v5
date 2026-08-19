"use client";

import { useEffect, useRef, useState } from "react";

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

const THINK_FRAMES = [1, 2, 3, 4, 5];

/**
 * Frame-by-frame "thinking" animation built from the GRID character animation
 * sheet (the pensive / finger-on-chin poses). Frames are stacked and cross-
 * toggled (ping-pong) so Aria gently ponders while a reply is generated.
 * Falls back to a single static frame when reduced motion is preferred.
 */
export function AriaThinkingAnim({ size = 46 }: { size?: number }) {
  const [i, setI] = useState(0);
  const dir = useRef(1);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = setInterval(() => {
      setI((p) => {
        let n = p + dir.current;
        if (n >= THINK_FRAMES.length - 1) {
          n = THINK_FRAMES.length - 1;
          dir.current = -1;
        } else if (n <= 0) {
          n = 0;
          dir.current = 1;
        }
        return n;
      });
    }, 180);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size * 0.8, height: size }}
      aria-label="Aria is thinking"
    >
      {THINK_FRAMES.map((n, idx) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          src={`/avatar/think/t${n}.png`}
          alt=""
          className="absolute bottom-0 left-1/2 -translate-x-1/2 select-none"
          style={{ height: size, opacity: idx === i ? 1 : 0 }}
          draggable={false}
        />
      ))}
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
