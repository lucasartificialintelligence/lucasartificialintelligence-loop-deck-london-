import "@/styles/feat-sb.css";
/**
 * Long, moving stage banners for the C1–C2 path (18 Dec, the owner: "animated stage banners, not a small heading"):
 * a night city with lit windows, a sweeping spotlight, and the stage's skills drifting across in gold rings. Our own
 * drawing; CSS moves it; still for reduced-motion users. Works on the server.
 */
const ICONS: string[][] = [
  ["⏱️", "⚡", "🎙️", "☕", "⏱️"],
  ["📨", "🎭", "🙅", "🌠", "📨"],
  ["↪️", "🪜", "👀", "🩹", "🍽️"],
  ["👄", "💬", "🏠", "👄", "💬"],
];
const SKY: [string, string][] = [
  ["#2a1b4d", "#5b1f3f"],
  ["#123a4a", "#2b2160"],
  ["#3a1d55", "#1d2350"],
  ["#1f2937", "#2a2550"],
];

export default function StageBanner({ k, id }: { k: number; id: string }) {
  const [a, b] = SKY[k % SKY.length]!;
  const icons = ICONS[k % ICONS.length]!;
  // A skyline: building widths and heights, fixed so the server and the phone draw the same.
  const blocks = [70, 50, 90, 40, 80, 60, 100, 45, 75, 55, 95, 50, 85, 65, 70, 40, 90, 60].map((w, i) => ({ w, h: 30 + ((i * 37) % 50) }));
  let x = 0;
  return (
    <svg viewBox="0 0 1200 120" className="stagebanner" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sb-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="1200" height="120" fill={`url(#sb-${id})`} />
      {[60, 180, 330, 520, 700, 860, 1010, 1130].map((sx, i) => (
        <circle key={sx} className="sk-star" style={{ animationDelay: `${i * 0.35}s` }} cx={sx} cy={12 + ((i * 17) % 30)} r={i % 2 ? 1.5 : 2.2} fill="#fff" opacity=".6" />
      ))}
      <g className="sb-sweep">
        <path d="M600 -20 L520 140 L680 140 Z" fill="#f5c451" opacity=".14" />
      </g>
      <g fill="#120c22">
        {blocks.map((bl, i) => {
          const bx = x;
          x += bl.w + 6;
          return (
            <g key={i}>
              <rect x={bx} y={120 - bl.h} width={bl.w} height={bl.h} />
              {[0, 1, 2].map((r) =>
                [0, 1, 2].map((c) =>
                  (i + r + c) % 3 === 0 && 120 - bl.h + 8 + r * 12 < 112 ? (
                    <rect key={`${r}${c}`} className="sb-win" style={{ animationDelay: `${((i * 3 + r + c) % 7) * 0.7}s` }} x={bx + 8 + c * (bl.w / 3.4)} y={120 - bl.h + 8 + r * 12} width="7" height="6" fill="#f5c451" opacity=".75" />
                  ) : null,
                ),
              )}
            </g>
          );
        })}
      </g>
      <g className="sb-drift">
        {[...icons, ...icons].map((ic, i) => (
          <g key={i} transform={`translate(${120 + i * 150} ${i % 2 ? 46 : 64})`}>
            <circle r="22" fill="#ffffff18" stroke="#f5c451" strokeWidth="2.5" />
            <text y="8" textAnchor="middle" fontSize="22">
              {ic}
            </text>
          </g>
        ))}
      </g>
      <path d="M0 118.5 H1200" stroke="#f5c451" strokeWidth="3" opacity=".6" />
    </svg>
  );
}
