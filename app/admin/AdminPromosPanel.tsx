"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import s from "./admin.module.css";

type Promo = { id: string; code: string; percent: number; active: boolean };
export default function AdminPromosPanel({ notify }: { notify: (text: string, error?: boolean) => void }) {
  const [promos, setPromos] = useState<Promo[]>([]);
  const [code, setCode] = useState("");
  const [percent, setPercent] = useState(10);
  async function load() { const r = await fetch("/api/admin/promo-codes", { cache: "no-store" }); const d = await r.json(); setPromos(d.promos ?? []); }
  useEffect(() => { void load(); }, []);
  async function create(e: React.FormEvent) { e.preventDefault(); const r = await fetch("/api/admin/promo-codes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, percent }) }); if (!r.ok) { notify("Не удалось создать промокод: проверьте код и процент.", true); return; } setCode(""); notify("Промокод создан"); void load(); }
  async function toggle(p: Promo) { const r = await fetch("/api/admin/promo-codes", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: p.id, active: !p.active }) }); if (r.ok) void load(); }
  async function remove(p: Promo) { if (!confirm(`Удалить промокод ${p.code}?`)) return; const r = await fetch(`/api/admin/promo-codes?id=${p.id}`, { method: "DELETE" }); if (r.ok) void load(); }
  return <section className={s.panelStack}><article className={s.panel}><header className={s.panelHead}><div className={s.panelIcon}><Plus /></div><div><h3>Новый промокод</h3><p>Скидка применяется к сумме книг при оформлении заказа.</p></div></header><form className={s.panelBody} onSubmit={create}><div className={s.grid2}><label className={s.field}>Код (3–32 символа)<input required minLength={3} maxLength={32} pattern="[A-Za-z0-9_-]+" className={s.input} value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="BOOK10" /></label><label className={s.field}>Скидка, % (1–90)<input required type="number" min={1} max={90} className={s.input} value={percent} onChange={e => setPercent(Number(e.target.value))} /></label></div><button className={s.btn}><Plus />Создать промокод</button></form></article><article className={s.panel}><header className={s.panelHead}><div><h3>Промокоды</h3><p>Управляйте скидками и доступностью кодов.</p></div></header><div className={s.panelBody}>{promos.length ? promos.map(p => <div className={s.promoRow} key={p.id}><strong>{p.code}</strong><span>−{p.percent}%</span><button className={s.chip} onClick={() => void toggle(p)}>{p.active ? "Активен" : "Отключён"}</button><button className={s.btnDanger} onClick={() => void remove(p)} aria-label={`Удалить ${p.code}`}><Trash2 /></button></div>) : <p>Промокодов пока нет.</p>}</div></article></section>;
}
