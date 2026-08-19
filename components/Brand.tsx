export function AriaMark({ size = 32 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-xl font-semibold text-[color:var(--accent-contrast)]"
      style={{
        width: size,
        height: size,
        background:
          "linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%)",
        fontSize: size * 0.5,
      }}
      aria-hidden
    >
      A
    </span>
  );
}

export function AriaWordmark() {
  return (
    <span className="flex items-center gap-2">
      <AriaMark size={30} />
      <span className="text-[15px] font-semibold tracking-tight text-foreground">
        Aria <span className="text-muted font-normal">V5</span>
      </span>
    </span>
  );
}
