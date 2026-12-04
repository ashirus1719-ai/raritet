"use client";

import { useEffect, useState } from "react";
import { Snowflake } from "lucide-react";
import s from "./admin.module.css";

export default function AdminHolidayPanel({ notify }: { notify: (text: string, error?: boolean) => void }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => { fetch("/api/holiday", { cache: "no-store" }).then(r => r.json()).then(d => setEnabled(Boolean(d.forceSnow))).catch(() => {}); }, []);
  async function toggle() { const next = !enabled; const r = await fetch("/api/holiday", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ enabled: next }) }); if (!r.ok) { notify("Не удалось сохранить настройку.", true); return; } setEnabled(next); notify(next ? "Снег включён" : "Снег выключен"); }
  return <section className={s.panelStack}><article className={s.panel}><header className={s.panelHead}><div className={s.panelIcon}><Snowflake /></div><div><h3>Новогодний снег</h3><p>На сайте автоматически появляется с 25 декабря по 7 января. Ниже можно включить эффект вручную.</p></div></header><div className={s.panelBody}><label className={s.check}><input type="checkbox" checked={enabled} onChange={() => void toggle()} /> Принудительно показывать снег на сайте</label><p className={s.holidayHint}>{enabled ? "Эффект включён вручную." : "Ручной режим выключен. Сезонный эффект включится автоматически в новогодние дни."}</p></div></article></section>;
}
