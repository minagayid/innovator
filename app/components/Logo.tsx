/**
 * TEMPORARY LOGO — replace with the final chosen design.
 * Swap point: this file only. The final logo (one of the 3 designs Mina
 * chooses) replaces `LogoMark` here; every usage (sidebar, mobile top bar,
 * favicon in `public/favicon.svg`) reads from this component/file.
 *
 * Temporary mark: a clean geometric spark (lightbulb / idea) in a deep
 * blue-teal gradient tile. No text inside the mark; the wordmark
 * "Innovator" sits next to it in clean sans-serif.
 */
import { useId } from "react";

export function LogoMark({ size = 36 }: { size?: number }) {
  const gradientId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role="img"
      aria-label="Innovator logo"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0e7490" />
          <stop offset="0.55" stopColor="#0d9488" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradientId})`} />
      <path
        d="M24 8l3.6 12.4L40 24l-12.4 3.6L24 40l-3.6-12.4L8 24l12.4-3.6L24 8z"
        fill="#ffffff"
      />
      <circle cx="35.5" cy="12.5" r="2.6" fill="#a5f3fc" />
    </svg>
  );
}

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "var(--font-display)",
        fontSize: 17,
        fontWeight: 700,
        letterSpacing: "0.04em",
        color: "var(--ink)",
      }}
    >
      <LogoMark size={size} />
      Innovator
    </span>
  );
}
