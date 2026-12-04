"use client";

import { useEffect, useState } from "react";

export default function SnowEffect() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    let alive = true;
    const sync = async () => {
      try {
        const res = await fetch("/api/holiday", { cache: "no-store" });
        const data = await res.json();
        const now = new Date();
        const day = now.getMonth() === 11 ? now.getDate() : now.getMonth() === 0 ? now.getDate() + 31 : 0;
        if (alive) setEnabled(Boolean(data.forceSnow) || (day >= 25 && day <= 38));
      } catch {
        const now = new Date();
        const day = now.getMonth() === 11 ? now.getDate() : now.getMonth() === 0 ? now.getDate() + 31 : 0;
        if (alive) setEnabled(day >= 25 && day <= 38);
      }
    };
    void sync();
    return () => { alive = false; };
  }, []);
  if (!enabled) return null;
  return <div className="snow-effect" aria-hidden="true">{Array.from({ length: 125 }, (_, i) => {
    const layer = i % 3;
    const duration = layer === 0 ? 7 + (i * 7) % 7 : layer === 1 ? 11 + (i * 5) % 9 : 15 + (i * 3) % 10;
    const size = layer === 0 ? 11 + i % 10 : layer === 1 ? 7 + i % 7 : 4 + i % 5;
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
