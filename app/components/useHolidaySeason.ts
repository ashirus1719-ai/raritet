"use client";

import { useEffect, useState } from "react";

export const HOLIDAY_STORAGE_KEY = "raritet-holiday";

// Dec 25 – Jan 7, or whenever the admin forces the holiday look on.
function inSeason(now = new Date()) {
  const day = now.getMonth() === 11 ? now.getDate() : now.getMonth() === 0 ? now.getDate() + 31 : 0;
  return day >= 25 && day <= 38;
}

export function useHolidaySeason() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch("/api/holiday", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => { if (alive) setEnabled(Boolean(d.forceSnow) || inSeason()); })
      .catch(() => { if (alive) setEnabled(inSeason()); });
    return () => { alive = false; };
  }, []);
  return enabled;
}
