"use client";

import { useEffect } from "react";
import { HOLIDAY_STORAGE_KEY, useHolidaySeason } from "./useHolidaySeason";

export default function SnowEffect() {
  const enabled = useHolidaySeason();
  // Switches the whole site to the festive palette (see html.holiday-mode in globals.css)
  // and remembers it, so the next page load starts in the right colours.
  useEffect(() => {
    document.documentElement.classList.toggle("holiday-mode", enabled);
    try { localStorage.setItem(HOLIDAY_STORAGE_KEY, enabled ? "1" : "0"); } catch {}
  }, [enabled]);
  if (!enabled) return null;
  return <div className="snow-effect" aria-hidden="true">{Array.from({ length: 125 }, (_, i) => {
    const layer = i % 3;
    const duration = layer === 0 ? 7 + (i * 7) % 7 : layer === 1 ? 11 + (i * 5) % 9 : 15 + (i * 3) % 10;
    const size = layer === 0 ? 9 + i % 7 : layer === 1 ? 6 + i % 5 : 4 + i % 4;
    return <span key={i} className={`snow-flake snow-flake-${layer}`} style={{ left: `${(i * 47 + 11) % 100}%`, animationDelay: `-${(i * 1.31) % duration}s`, animationDuration: `${duration}s`, width: `${size}px`, height: `${size}px` }}>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
          {Array.from({ length: 6 }, (_, arm) => <path key={arm} transform={`rotate(${arm * 60} 16 16)`} d="M16 16V2 M16 6 12.8 9.2 M16 6 19.2 9.2 M16 10 12.5 13.5 M16 10 19.5 13.5" />)}
        </g>
        <circle cx="16" cy="16" r="1.35" fill="currentColor" />
      </svg>
    </span>;
  })}</div>;
}
