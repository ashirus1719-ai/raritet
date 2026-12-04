// Vector New Year decorations for the homepage first screen: a string of twinkling lights
// under the header, glass baubles swinging on threads, and a snowdrift along the bottom.
// Everything is aria-hidden and ignores the pointer.

const SAG = 26; // px the wire droops in the middle of each scallop
const BULB_COLORS = ["gold", "red", "green", "ice"] as const;

// Wire + bulbs for a given number of scallops; phones get fewer, wider scallops so every colour stays visible.
function buildLights(scallops: number) {
  const wirePath = Array.from({ length: scallops }, (_, i) => {
    const x0 = (i / scallops) * 100, x1 = ((i + 1) / scallops) * 100;
    return `${i === 0 ? `M${x0} 2` : ""} Q${(x0 + x1) / 2} ${2 + SAG * 2} ${x1} 2`;
  }).join(" ");
  // Same curve as the wire: y = 2 + 4·SAG·t(1−t), lowest point at t = .5.
  const bulbs = Array.from({ length: scallops }, (_, i) => [0.18, 0.39, 0.61, 0.82].map((t) => {
    const x = ((i + t) / scallops) * 100;
    const y = 2 + 4 * SAG * t * (1 - t);
    const tilt = (0.5 - t) * -38; // bulbs lean with the wire
    return { x, y, tilt };
  })).flat();
  return { wirePath, bulbs };
}
const DESKTOP_LIGHTS = buildLights(7);
const PHONE_LIGHTS = buildLights(3);

const baubles = [
  { right: "5%", length: 130, size: 60, tone: "red", delay: 0 },
  { right: "12%", length: 58, size: 44, tone: "gold", delay: -1.4 },
  { right: "19.5%", length: 186, size: 52, tone: "green", delay: -2.6 },
  { right: "27%", length: 96, size: 40, tone: "star", delay: -0.7 },
  { right: "34%", length: 40, size: 36, tone: "red", delay: -3.1 },
] as const;

const TONES = {
  red: ["#ff8a7a", "#c72f2a", "#6e1412"],
  gold: ["#fff2b8", "#d9a63a", "#7a5414"],
  green: ["#9fe0b0", "#2f7a4a", "#123a22"],
} as const;

function Bauble({ tone, id }: { tone: "red" | "gold" | "green"; id: string }) {
  const [hi, mid, low] = TONES[tone];
  return <svg viewBox="0 0 40 46" aria-hidden="true">
    <defs>
      <radialGradient id={`${id}-g`} cx="36%" cy="40%" r="70%"><stop offset="0" stopColor={hi} /><stop offset=".45" stopColor={mid} /><stop offset="1" stopColor={low} /></radialGradient>
      <linearGradient id={`${id}-c`} x1="0" x2="1"><stop offset="0" stopColor="#8a6a2f" /><stop offset=".5" stopColor="#f3d98a" /><stop offset="1" stopColor="#8a6a2f" /></linearGradient>
    </defs>
    <path d="M17 3.5a3 3 0 0 1 6 0" fill="none" stroke="#b8954a" strokeWidth="1.4" />
    <rect x="14.5" y="3.5" width="11" height="6" rx="1.4" fill={`url(#${id}-c)`} />
    <circle cx="20" cy="27" r="18" fill={`url(#${id}-g)`} />
    <path d="M3.6 24.5c5 3 27.8 3 32.8 0M2.6 30c6 3.4 28.8 3.4 34.8 0" fill="none" stroke="#f3d98a" strokeOpacity=".55" strokeWidth="1.2" />
    <ellipse cx="13.5" cy="19.5" rx="4.6" ry="2.6" transform="rotate(-35 13.5 19.5)" fill="#fff" fillOpacity=".55" />
    <circle cx="25" cy="36" r="1.3" fill="#fff" fillOpacity=".35" />
  </svg>;
}

function Star() {
  return <svg viewBox="0 0 40 42" aria-hidden="true">
    <defs><linearGradient id="hd-star" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c4" /><stop offset=".5" stopColor="#e2b04a" /><stop offset="1" stopColor="#9a6c1c" /></linearGradient></defs>
    <path d="M20 2l5.3 11.6 12.7 1.4-9.5 8.6 2.7 12.5L20 29.8 8.8 36.1l2.7-12.5L2 15l12.7-1.4z" fill="url(#hd-star)" stroke="#fff4c8" strokeOpacity=".7" strokeWidth=".8" strokeLinejoin="round" />
    <path d="M20 8l2.8 6.4" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" strokeLinecap="round" />
  </svg>;
}

function LightsSet({ cls, data }: { cls: string; data: ReturnType<typeof buildLights> }) {
  return <div className={`holiday-lights ${cls}`}>
    <svg className="holiday-wire" viewBox={`0 0 100 ${SAG + 6}`} preserveAspectRatio="none"><path d={data.wirePath} vectorEffect="non-scaling-stroke" /></svg>
    {data.bulbs.map((b, i) => <span key={i} className={`holiday-bulb bulb-${BULB_COLORS[i % BULB_COLORS.length]}`} style={{ left: `${b.x}%`, top: `${b.y}px`, rotate: `${b.tilt}deg`, animationDelay: `${-((i * 0.73) % 2.8)}s` }} />)}
  </div>;
}

export function HolidayLights() {
  return <><LightsSet cls="lights-wide" data={DESKTOP_LIGHTS} /><LightsSet cls="lights-phone" data={PHONE_LIGHTS} /></>;
}

export function HolidayBaubles() {
  return <div className="holiday-baubles" aria-hidden="true">
    {baubles.map((b, i) => <span key={i} className="holiday-bauble" style={{ right: b.right, height: b.length + b.size, width: b.size, animationDelay: `${b.delay}s`, animationDuration: `${4.6 + i * 0.55}s` }}>
      <i style={{ height: b.length }} />
      {b.tone === "star" ? <Star /> : <Bauble tone={b.tone} id={`hd-b${i}`} />}
    </span>)}
  </div>;
}

export function HolidaySnowdrift() {
  return <div className="holiday-snowdrift" aria-hidden="true">
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
      <defs>
        <linearGradient id="hd-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor="#f9f6f0" /><stop offset="1" stopColor="#f7f0e6" /></linearGradient>
        <linearGradient id="hd-snow-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9eef3" /><stop offset="1" stopColor="#f7f0e6" /></linearGradient>
      </defs>
      <path d="M0 52C110 30 190 46 300 40s170-30 290-18 200 34 330 22 180-36 300-26 160 26 220 22V90H0z" fill="url(#hd-snow-back)" />
      <path d="M0 66c90-20 170-10 260-14s160-24 270-14 180 28 300 20 190-30 310-22 190 24 300 18V90H0z" fill="url(#hd-snow)" />
    </svg>
    {Array.from({ length: 14 }, (_, i) => <b key={i} style={{ left: `${(i * 37 + 5) % 97}%`, bottom: `${10 + (i * 13) % 34}px`, animationDelay: `${-(i * 0.61) % 3}s` }} />)}
  </div>;
}

export function HolidayBadge() {
  const now = new Date();
  const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
  return <p className="holiday-badge"><span aria-hidden="true">✦</span> С Новым {year} годом! <span aria-hidden="true">✦</span></p>;
}
