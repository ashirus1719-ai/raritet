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
  return <div className="snow-effect" aria-hidden="true">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 7) % 100}%`, animationDelay: `${(i * 1.17) % 12}s`, animationDuration: `${8 + (i * 13) % 10}s`, opacity: `${0.35 + (i % 6) / 10}`, width: `${3 + i % 4}px`, height: `${3 + i % 4}px` }} />)}</div>;
}
