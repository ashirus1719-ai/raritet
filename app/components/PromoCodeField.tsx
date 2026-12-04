"use client";

import { useState } from "react";
export default function PromoCodeField({ onPercent }: { onPercent: (percent: number) => void }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [valid, setValid] = useState(false);
  const [percent, setPercent] = useState(0);
  async function check() {
    const response = await fetch("/api/promo-codes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
    const data = await response.json();
    setValid(response.ok);
    setPercent(response.ok ? data.percent : 0);
    onPercent(response.ok ? data.percent : 0);
    setMessage(response.ok ? `Скидка ${data.percent}% применится к заказу.` : "Промокод не найден или отключён.");
  }
  return <div style={{ display: "grid", gap: 8 }}><label>Промокод<input value={code} onChange={(e) => { setCode(e.target.value.toUpperCase()); setValid(false); onPercent(0); }} maxLength={32} placeholder="Например, BOOK10" /></label><button type="button" onClick={check} disabled={!code.trim()}>Применить</button>{message && <small role="status">{message}</small>}<input type="hidden" name="promoCode" value={valid ? code : ""} /><input type="hidden" name="promoPercent" value={valid ? percent : ""} /></div>;
}
