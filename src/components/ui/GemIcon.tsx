import { useId, type CSSProperties } from "react";

export function GemIcon({ className, style }: { className?: string; style?: CSSProperties }) {
  const id = `gem-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E40FF" />
          <stop offset="0.5" stopColor="#B8A9FF" />
          <stop offset="1" stopColor="#FF4D2D" />
        </linearGradient>
      </defs>
      <polygon
        points="32,4 56,24 32,60 8,24"
        fill={`url(#${id})`}
        fillOpacity="0.25"
        stroke={`url(#${id})`}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 24h48M32 4l-10 20 10 36 10-36z" fill="none" stroke={`url(#${id})`} strokeWidth="1" />
    </svg>
  );
}
