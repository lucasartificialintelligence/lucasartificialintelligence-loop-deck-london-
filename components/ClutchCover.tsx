/**
 * My clutch phrases (18 Dec, the owner: "a nice cover design like you've done so far"): a pocket field guide with a gold
 * star, travel stickers and phrase cards tucked in, plus a small card header for each saved phrase. Our own drawings.
 */
const INK = "#3b2a1f";

/** The big cover: a little notebook, a gold star, and phrase cards sticking out. */
export function GuideCover({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 320 220" className="clutch-cover" aria-hidden="true">
      <defs>
        <linearGradient id="cl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset="1" stopColor="#fbd27a" />
        </linearGradient>
      </defs>
      <rect width="320" height="220" rx="18" fill="url(#cl-sky)" />
      <circle cx="40" cy="190" r="60" fill="#fff" opacity=".22" />
      <circle cx="290" cy="24" r="50" fill="#fff" opacity=".22" />
      {/* phrase cards tucked behind */}
      <g transform="rotate(-10 120 110)">
        <rect x="70" y="44" width="110" height="70" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M84 64 h70 M84 78 h50 M84 92 h60" stroke="#93c5fd" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="rotate(9 220 100)">
        <rect x="170" y="40" width="110" height="70" rx="8" fill="#fff" stroke={INK} strokeWidth="3" />
        <path d="M184 60 h70 M184 74 h44 M184 88 h62" stroke="#f9a8d4" strokeWidth="5" strokeLinecap="round" />
      </g>
      {/* the notebook */}
      <rect x="96" y="76" width="140" height="124" rx="10" fill="#0f766e" stroke={INK} strokeWidth="3" />
      <rect x="96" y="76" width="18" height="124" rx="6" fill="#115e59" stroke={INK} strokeWidth="3" />
      <rect x="216" y="70" width="10" height="40" fill="#ef4444" stroke={INK} strokeWidth="2" />
      <path d="M216 110 l5 -8 l5 8 z" fill="#ef4444" />
      <path d="M166 104 l9 19 l21 3 l-15 15 l4 21 l-19 -10 l-19 10 l4 -21 l-15 -15 l21 -3 z" fill="#fbbf24" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="126" y="170" width="86" height="18" rx="4" fill="#fffaf0" />
      <text x="169" y="184" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="800" fontSize="12" fill="#0f766e">
        {title}
      </text>
      {/* stickers */}
      <circle cx="252" cy="168" r="20" fill="#60a5fa" stroke={INK} strokeWidth="3" />
      <text x="252" y="174" textAnchor="middle" fontSize="18">
        ✈️
      </text>
      <circle cx="74" cy="160" r="18" fill="#f472b6" stroke={INK} strokeWidth="3" />
      <text x="74" y="166" textAnchor="middle" fontSize="16">
        ☕
      </text>
    </svg>
  );
}

const BANDS: [string, string][] = [
  ["#fde7c8", "#f59e0b"],
  ["#d7ecfb", "#3b82f6"],
  ["#d9f2d0", "#10b981"],
  ["#e7dcfb", "#8b5cf6"],
  ["#fde2e4", "#ec4899"],
  ["#cdf3ee", "#14b8a6"],
];
/** The same scene always gets the same colour. */
export function bandFor(from: string | undefined): [string, string] {
  let h = 0;
  for (const ch of from ?? "") h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return BANDS[h % BANDS.length]!;
}

/** The small picture at the top of each saved phrase: a speech bubble with a star, in the scene's colour. */
export function PhraseBand({ from }: { from?: string }) {
  const [bg, fg] = bandFor(from);
  return (
    <svg viewBox="0 0 320 70" className="phrase-band" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="70" fill={bg} />
      <circle cx="290" cy="10" r="36" fill="#fff" opacity=".3" />
      <circle cx="30" cy="70" r="30" fill="#fff" opacity=".3" />
      <g transform="translate(26 14)">
        <rect width="64" height="40" rx="14" fill="#fffaf0" stroke={fg} strokeWidth="3" />
        <path d="M14 40 l-6 12 l18 -12 z" fill="#fffaf0" stroke={fg} strokeWidth="3" strokeLinejoin="round" />
        <path d="M32 9 l4 8 l9 1 l-7 6 l2 9 l-8 -4 l-8 4 l2 -9 l-7 -6 l9 -1 z" fill="#fbbf24" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      </g>
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M${110 + k * 60} ${48 - (k % 2) * 10} q15 -16 30 0`} fill="none" stroke={fg} strokeWidth="3" strokeLinecap="round" opacity=".45" />
      ))}
    </svg>
  );
}
