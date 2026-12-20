import React from "react";

interface VinslabLogoProps {
  compact?: boolean;
  className?: string;
}

export function VinslabLogo({ compact = false, className = "" }: VinslabLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          stroke="currentColor"
          strokeOpacity="0.22"
          strokeWidth="1.25"
        />
        <path
          d="M8.5 10.5L18 26.5L27.5 10.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M13.5 10.5L18 18.2L22.5 10.5"
          stroke="#D7FF64"
          strokeWidth="2"
          strokeLinecap="square"
        />
        <rect x="16.5" y="25" width="3" height="3" fill="#D7FF64" />
      </svg>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-editorial text-[1.05rem] font-bold tracking-[0.14em] text-fg-primary">
            VINSLAB
          </span>
          <span className="mt-0.5 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-fg-muted">
            TEKNOLOGI INDONESIA
          </span>
        </span>
      )}
    </span>
  );
}
