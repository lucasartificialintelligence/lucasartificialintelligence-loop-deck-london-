/**
 * Pictures for the three starting questions (18 Dec, the owner: "do the same for this one"): which language, what
 * level, what for. Flat drawings in the same style as the story covers. Our own shapes; works on the server.
 */
const INK = "#3b2a1f";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type ChoiceKind = "learn-en" | "learn-es" | "beginner" | "intermediate" | "advanced" | "conversation" | "fluent" | "travel" | "work" | "pronunciation";

const BG: Record<ChoiceKind, [string, string]> = {
  "learn-en": ["#dbe7f5", "#a9c3e6"],
  "learn-es": ["#fff1c9", "#fbc66a"],
  beginner: ["#d9f2d0", "#a7dc94"],
  intermediate: ["#d7ecfb", "#93cbe8"],
  advanced: ["#e7dcfb", "#c3a9f2"],
  conversation: ["#fde7c8", "#f5c48f"],
  fluent: ["#fde2e4", "#f6b6c0"],
  travel: ["#cde9f6", "#93cbe8"],
  work: ["#e7e5f4", "#c7c2ea"],
  pronunciation: ["#d9f2d0", "#9fd8c8"],
};

/** A stack of books: the more you know, the taller the pile. */
function Books({ n }: { n: number }) {
  const colours = ["#ef4444", "#3b82f6", "#f59e0b", "#10b981", "#8b5cf6"];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const w = 150 - (i % 2) * 16 - i * 4;
        const x = 160 - w / 2 + ((i % 3) - 1) * 6;
        const y = 168 - (i + 1) * 22;
        return (
          <g key={i}>
            <rect x={x} y={y} width={w} height="22" rx="4" fill={colours[i % colours.length]} {...S} />
            <rect x={x + w - 26} y={y + 4} width="14" height="14" rx="2" fill="#fffaf0" opacity=".85" />
          </g>
        );
      })}
      {n === 1 && (
        <g>
          <path d="M160 124 v-30" {...S} stroke="#15803d" strokeWidth={4} />
          <ellipse cx="148" cy="96" rx="14" ry="8" fill="#4ade80" {...S} strokeWidth={2} transform="rotate(-30 148 96)" />
          <ellipse cx="172" cy="92" rx="14" ry="8" fill="#4ade80" {...S} strokeWidth={2} transform="rotate(30 172 92)" />
        </g>
      )}
      {n >= 5 && <path d="M160 26 l8 17 l19 3 l-14 13 l3 19 l-16 -9 l-16 9 l3 -19 l-14 -13 l19 -3 z" fill="#fbbf24" {...S} />}
      <path d="M40 170 h240" {...S} />
    </g>
  );
}

function Motif({ kind }: { kind: ChoiceKind }) {
  switch (kind) {
    case "learn-en":
      return (
        <g>
          {/* a clock tower and a red double-decker */}
          <rect x="50" y="40" width="40" height="130" fill="#d6b98c" {...S} />
          <path d="M46 40 l24 -28 l24 28 z" fill="#8b6b45" {...S} />
          <circle cx="70" cy="70" r="14" fill="#fffaf0" {...S} />
          <path d="M70 70 v-9 M70 70 l6 4" {...S} strokeWidth={2} />
          <g transform="translate(120 88)">
            <rect width="160" height="80" rx="12" fill="#dc2626" {...S} />
            {[14, 50, 86, 122].map((x) => (
              <rect key={x} x={x} y="10" width="26" height="20" rx="3" fill="#dbeafe" {...S} strokeWidth={2} />
            ))}
            {[14, 50, 86].map((x) => (
              <rect key={x} x={x} y="44" width="26" height="18" rx="3" fill="#dbeafe" {...S} strokeWidth={2} />
            ))}
            <rect x="122" y="44" width="26" height="30" rx="3" fill="#fbbf24" {...S} strokeWidth={2} />
            <circle cx="36" cy="82" r="11" fill="#334155" {...S} />
            <circle cx="126" cy="82" r="11" fill="#334155" {...S} />
          </g>
        </g>
      );
    case "learn-es":
      return (
        <g>
          {/* sun over a white village with terracotta roofs */}
          <circle cx="250" cy="52" r="28" fill="#fde047" {...S} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const a = (k * Math.PI) / 4;
            return <path key={k} d={`M${250 + Math.cos(a) * 36} ${52 + Math.sin(a) * 36} L${250 + Math.cos(a) * 46} ${52 + Math.sin(a) * 46}`} {...S} stroke="#f59e0b" strokeWidth={4} />;
          })}
          {[
            [40, 96, 70, 74],
            [104, 110, 60, 60],
            [158, 88, 76, 82],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect x={x} y={y} width={w} height={h} fill="#fffaf0" {...S} />
              <path d={`M${x! - 6} ${y} l${w! / 2 + 6} -22 l${w! / 2 + 6} 22 z`} fill="#c2410c" {...S} />
              <rect x={x! + w! / 2 - 9} y={y! + h! - 30} width="18" height="30" rx="9" fill="#0ea5e9" {...S} strokeWidth={2} />
            </g>
          ))}
          <path d="M20 170 h280" {...S} />
          <circle cx="262" cy="150" r="12" fill="#ef4444" {...S} strokeWidth={2} />
          <path d="M262 138 v-22 q10 -6 14 4" fill="none" {...S} stroke="#15803d" />
        </g>
      );
    case "beginner":
      return <Books n={1} />;
    case "intermediate":
      return <Books n={3} />;
    case "advanced":
      return <Books n={5} />;
    case "conversation":
      return (
        <g>
          <rect x="40" y="40" width="130" height="62" rx="22" fill="#fffaf0" {...S} stroke="#3b82f6" />
          <path d="M70 102 l-10 18 l26 -18 z" fill="#fffaf0" {...S} stroke="#3b82f6" />
          <path d="M66 64 h80 M66 80 h52" stroke="#3b82f6" strokeWidth="6" strokeLinecap="round" />
          <rect x="150" y="96" width="130" height="62" rx="22" fill="#fffaf0" {...S} stroke="#ef4444" />
          <path d="M250 158 l10 18 l-26 -18 z" fill="#fffaf0" {...S} stroke="#ef4444" />
          <path d="M176 120 h80 M176 136 h44" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
        </g>
      );
    case "fluent":
      return (
        <g>
          {/* words flowing like a river */}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M20 ${80 + k * 32} q50 -26 100 0 t100 0 t100 0`} fill="none" stroke={["#ec4899", "#8b5cf6", "#3b82f6"][k]} strokeWidth="8" strokeLinecap="round" />
          ))}
          <g transform="translate(230 46) rotate(30)">
            <path d="M0 -30 q16 14 16 40 h-32 q0 -26 16 -40 z" fill="#fff" {...S} />
            <circle cx="0" cy="-2" r="6" fill="#60a5fa" {...S} strokeWidth={2} />
            <path d="M-16 10 l-10 14 h10 M16 10 l10 14 h-10" fill="#ef4444" {...S} strokeWidth={2} />
            <path d="M-6 12 q6 18 12 0" fill="#f59e0b" />
          </g>
        </g>
      );
    case "travel":
      return (
        <g>
          <path d="M140 75 v-16 h40 v16" fill="none" {...S} strokeWidth={6} />
          <rect x="95" y="75" width="130" height="95" rx="12" fill="#f59e0b" {...S} />
          <path d="M125 75 v95 M195 75 v95" {...S} />
          <circle cx="205" cy="140" r="10" fill="#60a5fa" {...S} strokeWidth={2} />
          <g transform="translate(250 50) rotate(-15)">
            <path d="M-30 0 q0 -8 10 -8 h44 q14 0 18 8 q-4 8 -18 8 h-44 q-10 0 -10 -8 z" fill="#fff" {...S} strokeWidth={2} />
            <path d="M-2 -6 l-12 -18 h8 l18 18 z M-2 6 l-12 18 h8 l18 -18 z" fill="#3b82f6" {...S} strokeWidth={2} />
          </g>
        </g>
      );
    case "work":
      return (
        <g>
          <rect x="70" y="60" width="130" height="85" rx="8" fill="#334155" {...S} />
          <rect x="80" y="70" width="110" height="65" rx="3" fill="#bae6fd" />
          <path d="M92 88 h60 M92 102 h80 M92 116 h40" stroke="#0369a1" strokeWidth="5" strokeLinecap="round" />
          <path d="M50 145 h170 l-12 16 h-146 z" fill="#94a3b8" {...S} />
          <path d="M236 108 v-12 a6 6 0 0 1 6 -6 h22 a6 6 0 0 1 6 6 v12" fill="none" {...S} strokeWidth={4} />
          <rect x="222" y="108" width="64" height="52" rx="8" fill="#7c4a12" {...S} />
        </g>
      );
    case "pronunciation":
      return (
        <g>
          <g transform="translate(110 110)">
            <circle cx="0" cy="-8" r="52" fill="#f2c9a0" {...S} />
            <path d="M-52 -16 q8 -50 52 -50 q46 0 54 46 q-26 -22 -54 -22 q-30 0 -52 26 z" fill="#2f2a26" {...S} />
            <ellipse cx="-17" cy="-6" rx="5" ry="7" fill={INK} />
            <ellipse cx="19" cy="-6" rx="5" ry="7" fill={INK} />
            <ellipse cx="2" cy="24" rx="13" ry="15" fill="#7f1d1d" {...S} />
          </g>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${180 + k * 18} ${80 - k * 12} q${16 + k * 4} ${30 + k * 12} 0 ${60 + k * 24}`} fill="none" {...S} opacity={0.85 - k * 0.2} />
          ))}
          <path d="M250 60 l6 -10 M262 80 h12 M250 150 l6 10" {...S} stroke="#10b981" strokeWidth={4} />
        </g>
      );
  }
}

export default function ChoiceCover({ kind }: { kind: ChoiceKind }) {
  const [a, b] = BG[kind];
  return (
    <svg viewBox="0 0 320 200" className="story-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`ch-${kind}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#ch-${kind})`} />
      <circle cx="40" cy="170" r="60" fill="#fff" opacity=".18" />
      <circle cx="290" cy="20" r="50" fill="#fff" opacity=".18" />
      <Motif kind={kind} />
    </svg>
  );
}
