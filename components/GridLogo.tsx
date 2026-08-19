/**
 * GRID mark — three stacked wavy bars in the brand gold (Muesli / Burly Wood).
 * Recreated as an SVG so it stays crisp at any size and matches the polo logo.
 */
export function GridLogo({
  size = 34,
  color = "#E2B985",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={(size * 30) / 44}
      viewBox="0 0 44 30"
      fill="none"
      aria-hidden
    >
      <path
        d="M2 8 C 9 2, 15 2, 22 6 S 35 10, 42 5"
        stroke={color}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <path
        d="M2 16 C 9 10, 15 10, 22 14 S 35 18, 42 13"
        stroke={color}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
      <path
        d="M2 24 C 9 18, 15 18, 22 22 S 35 26, 42 21"
        stroke={color}
        strokeWidth={3.4}
        strokeLinecap="round"
      />
    </svg>
  );
}
