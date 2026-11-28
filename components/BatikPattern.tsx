/**
 * Motif parang (lereng diagonal berulang) dalam SVG murni.
 * Dipakai sangat samar (~3–4% opacity) di 1–2 section saja.
 */
export default function BatikPattern({
  className = "",
  opacity = 0.035,
  color = "#6B4F3A",
}: {
  className?: string;
  opacity?: number;
  color?: string;
}) {
  return (
    <svg
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <pattern
          id="parang"
          width="64"
          height="64"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-45) scale(1.15)"
        >
          {/* "Mlinjon"/S-curve parang yang saling mengunci */}
          <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round">
            <path d="M0 32 C 10 14, 22 14, 32 32 S 54 50, 64 32" />
            <path d="M0 0 C 10 -18, 22 -18, 32 0 S 54 18, 64 0" opacity="0.6" />
            <path d="M0 64 C 10 46, 22 46, 32 64 S 54 82, 64 64" opacity="0.6" />
            <path d="M8 32 C 14 22, 20 22, 26 32" strokeWidth="1.2" />
            <path d="M38 32 C 44 42, 50 42, 56 32" strokeWidth="1.2" />
          </g>
          <g fill={color}>
            <circle cx="16" cy="44" r="2" />
            <circle cx="48" cy="20" r="2" />
            <circle cx="32" cy="32" r="1.4" />
          </g>
          <line x1="0" y1="56" x2="64" y2="56" stroke={color} strokeWidth="1" strokeDasharray="2 5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#parang)" />
    </svg>
  );
}
