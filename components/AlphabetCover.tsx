/**
 * Alphabet session covers (18 Dec, the owner: "do the same thing for the Spanish alphabet"): the session's letters as
 * toy alphabet blocks, like the picture-book covers on Read along. Our own drawing, works on the server.
 */
const SKY: [string, string][] = [
  ["#fde7c8", "#f5c48f"],
  ["#d7ecfb", "#a9d4ee"],
  ["#d9f2d0", "#a7dc94"],
  ["#e7dcfb", "#c3a9f2"],
  ["#fde2e4", "#f6b6c0"],
];
const BLOCK = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316"];

export default function AlphabetCover({ letters, n, id }: { letters: string[]; n: number; id: string }) {
  const [a, b] = SKY[(n - 1) % SKY.length]!;
  // A little pile of blocks: two rows once there are more than three, so each block is big enough to read.
  const half = Math.ceil(letters.length / 2);
  const rows = letters.length <= 3 ? [letters] : [letters.slice(0, half), letters.slice(half)];
  const cols = Math.max(...rows.map((r) => r.length));
  const size = Math.min(80, Math.floor(300 / cols) - 10);
  const gap = 8;
  const top = rows.length === 1 ? 100 - size / 2 : 96 - size - gap / 2;
  let k = 0;
  return (
    <svg viewBox="0 0 320 200" className="story-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`ab-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#ab-${id})`} />
      <circle cx="40" cy="170" r="60" fill="#fff" opacity=".18" />
      <circle cx="290" cy="20" r="50" fill="#fff" opacity=".18" />
      <rect x="0" y="184" width="320" height="16" fill="#c98b4a" opacity=".55" />
      {rows.map((row, ri) => {
        const w = row.length * size + (row.length - 1) * gap;
        const x0 = 160 - w / 2;
        return row.map((ch, ci) => {
          const c = BLOCK[k++ % BLOCK.length]!;
          const x = x0 + ci * (size + gap);
          const y = top + ri * (size + gap);
          const tilt = ((ci + ri) % 3) - 1;
          return (
            <g key={`${ch}${ri}${ci}`} transform={`rotate(${tilt * 3} ${x + size / 2} ${y + size / 2})`}>
              <g className="ab-block" style={{ animationDelay: `${-(k * 0.35).toFixed(2)}s` }}>
              <rect x={x + 4} y={y + 5} width={size} height={size} rx="8" fill="#000" opacity=".18" />
              <rect x={x} y={y} width={size} height={size} rx="8" fill={c} stroke="#3b2a1f" strokeWidth="3" />
              <rect x={x + 6} y={y + 6} width={size - 12} height={size - 12} rx="5" fill="#fffaf0" />
              <text x={x + size / 2} y={y + size / 2 + size * 0.17} textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="800" fontSize={size * 0.5} fill={c}>
                {ch}
              </text>
              </g>
            </g>
          );
        });
      })}
    </svg>
  );
}
