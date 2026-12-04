"use client";

// Site-wide New Year garlands under the header. Every section gets its own look:
// catalog – twinkling bulbs, book page – icicles, about – fir swags with bows, stores – pennant bunting,
// cart/order – gold stars, legal pages – frosty lights. The homepage keeps its own decor (HolidayDecor).
import { usePathname } from "next/navigation";
import { useHolidaySeason } from "./useHolidaySeason";
import { HolidayLights } from "./HolidayDecor";

type Variant = "bulbs" | "icicles" | "fir" | "bunting" | "stars" | "frost";

function variantFor(path: string): Variant | null {
  if (path === "/" || path.startsWith("/admin") || path.startsWith("/api") || path.startsWith("/login")) return null;
  if (path.startsWith("/books/")) return "icicles";
  if (path.startsWith("/books")) return "bulbs";
  if (path.startsWith("/about")) return "fir";
  if (path.startsWith("/stores")) return "bunting";
  if (path.startsWith("/cart") || path.startsWith("/order")) return "stars";
  return "frost";
}

// Point on a quadratic curve M0,y0 Q mid,cy w,y0 at parameter t.
const quadY = (y0: number, cy: number, t: number) => (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y0;
const PENNANTS = ["#c72f2a", "#2f7a4a", "#e2b04a", "#f6efe2", "#a3302a", "#1f5a3a"];

function Fir() {
  const needles = Array.from({ length: 22 }, (_, i) => {
    const t = (i + 0.5) / 22, x = -150 + 300 * t, y = quadY(6, 86, t);
    return [x, y, i % 2 ? 1 : -1] as const;
  });
  const swag = (dx: number) => <g transform={`translate(${dx} 0)`}>
    <path d="M-150 6Q0 86 150 6" fill="none" stroke="#18492f" strokeWidth="10" strokeLinecap="round" />
    <path d="M-150 6Q0 86 150 6" fill="none" stroke="#2f7a4a" strokeWidth="6" strokeLinecap="round" />
    {needles.map(([x, y, s], i) => <path key={i} d={`M${x} ${y}l${s * 7} 9M${x} ${y}l${s * -5} 10M${x} ${y}l${s * 2} -9`} stroke="#1f5a3a" strokeWidth="2.4" strokeLinecap="round" />)}
    {[-0.55, 0, 0.55].map((u, i) => {
      const t = 0.5 + u / 2, x = -150 + 300 * t, y = quadY(6, 86, t) + 4;
      const fill = ["#c72f2a", "#e2b04a", "#c72f2a"][i];
      return <g key={i}><path d={`M${x} ${y}v8`} stroke="#c9a55a" strokeWidth="1" /><circle cx={x} cy={y + 14} r="6.5" fill={fill} /><circle cx={x - 2} cy={y + 12} r="2" fill="#fff" fillOpacity=".55" /></g>;
    })}
  </g>;
  const bow = <g transform="translate(150 8)">
    <path d="M0 0C-16-14-26-4-18 6 -12 12-4 6 0 0ZM0 0C16-14 26-4 18 6 12 12 4 6 0 0Z" fill="#c72f2a" stroke="#7d1b17" strokeWidth="1" />
    <path d="M-2 4-9 22M2 4 9 22" stroke="#a3302a" strokeWidth="3.4" strokeLinecap="round" />
    <circle r="3.6" cy="1" fill="#e2b04a" />
  </g>;
  return <svg className="hg-svg" height="78" aria-hidden="true">
    <defs><pattern id="hg-fir" width="300" height="78" patternUnits="userSpaceOnUse">{swag(0)}{swag(300)}{bow}</pattern>
      <pattern id="hg-fir-lights" width="300" height="78" patternUnits="userSpaceOnUse">
        {[-0.8, -0.4, 0.4, 0.8].map((u, i) => { const t = 0.5 + u / 2, x = -150 + 300 * t, y = quadY(6, 86, t) + 6; return <g key={i}><circle cx={x} cy={y} r="4" fill={["#ffd36e", "#ff5a4a", "#9fdcff", "#5fe08a"][i]} /><circle cx={x + 150 > 300 ? x - 150 : x + 150} cy={y} r="4" fill={["#ff5a4a", "#ffd36e", "#5fe08a", "#9fdcff"][i]} /></g>; })}
      </pattern></defs>
    <rect width="100%" height="78" fill="url(#hg-fir)" />
    <rect className="hg-twinkle" width="100%" height="78" fill="url(#hg-fir-lights)" />
  </svg>;
}

function Bunting() {
  const flags = [0.16, 0.5, 0.84].map((t, i) => {
    const x = 240 * t, y = 4 + 104 * t * (1 - t) ;
    return <path key={i} d={`M${x - 14} ${y - 1}L${x + 14} ${y - 1}L${x} ${y + 36}Z`} fill={PENNANTS[i]} stroke="#0002" strokeWidth=".8" />;
  });
  const flags2 = [0.16, 0.5, 0.84].map((t, i) => {
    const x = 240 * t, y = 4 + 104 * t * (1 - t);
    return <path key={i} d={`M${x - 14} ${y - 1}L${x + 14} ${y - 1}L${x} ${y + 36}Z`} fill={PENNANTS[i + 3]} stroke="#0002" strokeWidth=".8" />;
  });
  return <svg className="hg-svg" height="64" aria-hidden="true">
    <defs>
      <pattern id="hg-b1" width="480" height="64" patternUnits="userSpaceOnUse">
        <path d="M0 4Q120 56 240 4Q360 56 480 4" fill="none" stroke="#6b5a3a" strokeWidth="1.8" />
        <g>{flags}</g><g transform="translate(240 0)">{flags2}</g>
      </pattern>
    </defs>
    <rect width="100%" height="64" fill="url(#hg-b1)" />
  </svg>;
}

function Icicles() {
  const spikes = [[4, 30], [20, 18], [34, 40], [50, 22], [64, 34], [80, 16], [96, 38], [110, 24]];
  return <svg className="hg-svg" height="48" aria-hidden="true">
    <defs>
      <linearGradient id="hg-ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor="#d9ecfb" /><stop offset="1" stopColor="#9fcdf0" /></linearGradient>
      <pattern id="hg-ice-p" width="120" height="48" patternUnits="userSpaceOnUse">
        <rect width="120" height="7" fill="#f4f9fe" />
        {spikes.map(([x, h], i) => <path key={i} d={`M${x - 6} 6L${x + 6} 6L${x + 1} ${6 + h}Z`} fill="url(#hg-ice)" stroke="#8fbbe0" strokeOpacity=".6" strokeWidth=".7" />)}
        {spikes.map(([x, h], i) => <circle key={i} cx={x} cy={6 + h * 0.35} r="1.1" fill="#fff" />)}
      </pattern>
    </defs>
    <rect width="100%" height="48" fill="url(#hg-ice-p)" />
  </svg>;
}

function Star({ x, y, r, c }: { x: number; y: number; r: number; c: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => { const a = (Math.PI / 5) * i - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`; }).join(" ");
  return <polygon points={pts} fill={c} stroke="#fff4c8" strokeOpacity=".7" strokeWidth=".6" strokeLinejoin="round" />;
}

function Stars() {
  const items = [[0.15, 11, "#f1c75a"], [0.5, 16, "#e2b04a"], [0.85, 11, "#f1c75a"]] as const;
  return <svg className="hg-svg" height="72" aria-hidden="true">
    <defs>
      <pattern id="hg-st" width="220" height="72" patternUnits="userSpaceOnUse">
        <path d="M0 4Q110 50 220 4" fill="none" stroke="#b8954a" strokeWidth="1.6" />
        {items.map(([t, r, c], i) => { const x = 220 * t, y = quadY(4, 50, t); return <g key={i}><path d={`M${x} ${y}v${10 + (i === 1 ? 6 : 0)}`} stroke="#b8954a" strokeWidth="1" /><Star x={x} y={y + 12 + (i === 1 ? 6 : 0) + r} r={r} c={c} /></g>; })}
        {[0.33, 0.67].map((t, i) => { const x = 220 * t, y = quadY(4, 50, t); return <circle key={i} cx={x} cy={y + 3} r="3.4" fill={i ? "#c72f2a" : "#2f7a4a"} />; })}
      </pattern>
    </defs>
    <rect width="100%" height="72" fill="url(#hg-st)" />
  </svg>;
}

function Frost() {
  const flakes = [20, 70, 120, 170];
  return <svg className="hg-svg" height="46" aria-hidden="true">
    <defs>
      <pattern id="hg-fr" width="200" height="46" patternUnits="userSpaceOnUse">
        <path d="M0 4Q50 28 100 4Q150 28 200 4" fill="none" stroke="#9fb6c8" strokeWidth="1.5" />
        {flakes.map((x, i) => { const yy = 4 + 24 * (x % 100) / 100 * (1 - (x % 100) / 100) * 2; return <g key={i}><circle cx={x} cy={yy + 6} r="5" fill={i % 2 ? "#cfe7ff" : "#fff"} stroke="#9fcdf0" strokeWidth=".8" /><circle cx={x} cy={yy + 6} r="9" fill={i % 2 ? "#cfe7ff" : "#fff"} opacity=".25" /></g>; })}
      </pattern>
    </defs>
    <rect className="hg-twinkle" width="100%" height="46" fill="url(#hg-fr)" />
  </svg>;
}

const SPRIG_TONES: Record<Variant, [string, string, string]> = {
  bulbs: ["#c72f2a", "#e2b04a", "#2f7a4a"], icicles: ["#9fcdf0", "#f6efe2", "#c72f2a"], fir: ["#e2b04a", "#c72f2a", "#e2b04a"],
  bunting: ["#2f7a4a", "#c72f2a", "#e2b04a"], stars: ["#e2b04a", "#2f7a4a", "#c72f2a"], frost: ["#9fcdf0", "#c72f2a", "#f6efe2"],
};

// A fir sprig with baubles poking in from the page edge; mirrored for the left side.
function Sprig({ tones, id }: { tones: [string, string, string]; id: string }) {
  const needles = Array.from({ length: 9 }, (_, i) => { const x = 8 + i * 12; return `M${x} 44l-9 -15M${x} 44l-9 16M${x} 44l-12 0`; }).join("");
  return <svg viewBox="0 0 120 96" aria-hidden="true">
    <path d="M120 44H4" stroke="#18492f" strokeWidth="5" strokeLinecap="round" />
    <path d={needles} stroke="#2a6a45" strokeWidth="4.2" strokeLinecap="round" fill="none" />
    <path d={needles} stroke="#3f8f5f" strokeWidth="1.4" strokeLinecap="round" fill="none" transform="translate(1 -1)" />
    {[[34, 18], [74, 70]].map(([x, l], i) => <g key={i}><path d={`M${x} 44V${44 + l}`} stroke="#c9a55a" strokeWidth="1" /><circle cx={x} cy={44 + l + 8} r="8" fill={tones[i]} stroke="#0003" strokeWidth=".6" /><circle cx={x - 2.5} cy={44 + l + 5.5} r="2.4" fill="#fff" fillOpacity=".55" /></g>)}
    {[[56, 38], [100, 52], [20, 52]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#c72f2a" stroke="#7d1b17" strokeWidth=".6" />)}
    <circle id={id} cx="48" cy="40" r="2.2" fill={tones[2]} />
  </svg>;
}

export default function HolidayGarland() {
  const enabled = useHolidaySeason();
  const path = usePathname() || "/";
  const variant = variantFor(path);
  if (!enabled || !variant) return null;
  const tones = SPRIG_TONES[variant];
  return <><div className="holiday-edges" aria-hidden="true">
    <span className="holiday-sprig hg-r" style={{ top: "34%" }}><Sprig tones={tones} id="sp1" /></span>
    <span className="holiday-sprig hg-l" style={{ top: "64%" }}><Sprig tones={[tones[1], tones[2], tones[0]]} id="sp2" /></span>
  </div><div className={`holiday-garland hg-${variant}${path.startsWith("/about") ? " hg-about" : ""}`} aria-hidden="true">
    {variant === "bulbs" && <HolidayLights />}
    {variant === "fir" && <Fir />}
    {variant === "bunting" && <Bunting />}
    {variant === "icicles" && <Icicles />}
    {variant === "stars" && <Stars />}
    {variant === "frost" && <Frost />}
  </div></>;
}
