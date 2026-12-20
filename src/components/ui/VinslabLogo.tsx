import React from "react";

interface VinslabLogoProps {
  compact?: boolean;
  forceDark?: boolean;
  className?: string;
}

export function VinslabLogo({
  compact = false,
  forceDark = false,
  className = "",
}: VinslabLogoProps) {
  const primaryColor = forceDark ? "#F2F3EE" : "currentColor";
  const accentColor = forceDark ? "#D7FF64" : "var(--brand-accent, #D7FF64)";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 96 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* VL Cantilever — Primary V+L Foundation Beam */}
        <path
          d="M 8 12 H 27 L 54.5 67 H 84 V 84 H 44 Z"
          fill={primaryColor}
        />
        {/* VL Cantilever — Ascending Vector Chisel */}
        <path
          d="M 69 12 H 88 L 63 62 L 53.5 43 Z"
          fill={accentColor}
        />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial text-[1.12rem] font-bold tracking-[0.14em] ${
              forceDark ? "text-[#F2F3EE]" : "text-fg-primary"
            }`}
          >
            VINSLAB
          </span>
          <span
            className={`mt-1 font-mono text-[0.55rem] font-medium uppercase tracking-[0.23em] ${
              forceDark ? "text-[#8C9BAA]" : "text-fg-muted"
            }`}
          >
            TEKNOLOGI INDONESIA
          </span>
        </span>
      )}
    </span>
  );
}
