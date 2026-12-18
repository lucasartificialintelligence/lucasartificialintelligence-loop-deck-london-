/**
 * Sound session covers (18 Dec, the owner: "the same types of designs… for the sounds of Spanish"): a friendly mouth
 * saying the session's words, with sound waves and speech bubbles. Our own drawing, works on the server.
 */
const SKY: [string, string][] = [
  ["#fde2e4", "#f6b6c0"],
  ["#d7ecfb", "#a9d4ee"],
  ["#fde7c8", "#f5c48f"],
  ["#d9f2d0", "#a7dc94"],
  ["#e7dcfb", "#c3a9f2"],
];
const BUBBLE = ["#ef4444", "#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];
const INK = "#3b2a1f";

export default function SoundCover({ words, n, id }: { words: string[]; n: number; id: string }) {
  const [a, b] = SKY[(n - 1) % SKY.length]!;
  const shown = words.slice(0, 3);
  return (
    <svg viewBox="0 0 320 200" className="story-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sd-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#sd-${id})`} />
      <circle cx="40" cy="170" r="60" fill="#fff" opacity=".18" />
      <circle cx="290" cy="20" r="50" fill="#fff" opacity=".18" />
      {/* a friendly face, mouth open on a sound */}
      <g transform="translate(78 110)">
        <path d="M-58 90 q0 -44 58 -50 q58 6 58 50 z" fill={BUBBLE[(n + 2) % BUBBLE.length]} stroke={INK} strokeWidth="3" />
        <circle cx="0" cy="-8" r="52" fill="#f2c9a0" stroke={INK} strokeWidth="3" />
        <path d="M-52 -16 q8 -50 52 -50 q46 0 54 46 q-26 -22 -54 -22 q-30 0 -52 26 z" fill="#5b3a29" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="-17" cy="-6" rx="5" ry="7" fill={INK} />
        <ellipse cx="19" cy="-6" rx="5" ry="7" fill={INK} />
        <circle cx="-30" cy="12" r="7" fill="#f9a8a8" opacity=".7" />
        <circle cx="32" cy="12" r="7" fill="#f9a8a8" opacity=".7" />
        <ellipse className="sd-mouth" cx="2" cy="24" rx="13" ry="15" fill="#7f1d1d" stroke={INK} strokeWidth="3" />
        <path d="M-6 32 q8 -6 16 0" fill="#f472b6" />
      </g>
      {/* sound waves */}
      {[0, 1, 2].map((k) => (
        <path key={k} className="sd-wave" style={{ animationDelay: `${k * 0.25}s` }} d={`M${130 + k * 14} ${84 - k * 10} q${14 + k * 4} ${28 + k * 10} 0 ${56 + k * 20}`} fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" opacity={0.8 - k * 0.2} />
      ))}
      {/* the words, in speech bubbles */}
      {shown.map((w, k) => {
        const y = 40 + k * 52;
        const x = 190 - (k % 2) * 10;
        const width = Math.min(130, 26 + w.length * 13);
        const c = BUBBLE[(n + k) % BUBBLE.length]!;
        return (
          <g key={w + k} className="sd-bubble" style={{ animationDelay: `${k * 0.6}s` }}>
            <rect x={x} y={y - 20} width={width} height="36" rx="18" fill="#fffaf0" stroke={c} strokeWidth="3" />
            <path d={`M${x + 6} ${y + 8} l-12 10 l18 -4 z`} fill="#fffaf0" stroke={c} strokeWidth="3" strokeLinejoin="round" />
            <text x={x + width / 2} y={y + 5} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="800" fontSize="19" fill={c}>
              {w}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
