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
      <span className="font-heading text-[17px] text-foreground">
        Aria <span className="text-muted">V5</span>
      </span>
    </span>
  );
}
