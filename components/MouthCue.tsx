import type { MouthKind } from "@/lib/mouth";

/**
 * A side view of the head (18 Dec): where the tongue, teeth and lips go for one sound, with the air drawn moving.
 * Our own simple drawing; works on the server. Facing right.
 */
const INK = "#3b2a1f";
const SKIN = "#f2c9a0";

// Tongue shapes: from the throat (left) to the tip (right).
const TONGUE: Record<string, string> = {
  rest: "M56 108 Q60 82 88 78 Q110 76 118 84 Q110 92 88 94 Q66 98 62 108 Z",
  low: "M56 108 Q62 90 90 88 Q110 88 118 92 Q110 98 88 100 Q66 102 62 108 Z",
  high: "M56 108 Q62 70 92 66 Q112 66 120 76 Q110 86 90 88 Q66 92 62 108 Z",
  backUp: "M56 108 Q56 66 78 62 Q100 66 116 82 Q106 92 86 94 Q66 98 62 108 Z",
  backHigh: "M56 108 Q58 70 80 70 Q100 72 116 84 Q106 92 86 94 Q66 98 62 108 Z",
  tipUp: "M56 108 Q60 82 86 78 Q104 74 118 62 Q118 72 104 84 Q84 94 62 108 Z",
  tipTeeth: "M56 108 Q60 82 88 76 Q110 70 132 66 Q128 74 106 82 Q84 92 62 108 Z",
  tipTeethBack: "M56 108 Q60 82 88 76 Q108 70 122 64 Q120 72 104 82 Q84 92 62 108 Z",
  middle: "M56 108 Q62 64 92 58 Q110 62 118 78 Q108 88 88 90 Q66 96 62 108 Z",
  relaxed: "M56 108 Q60 84 88 82 Q110 80 118 86 Q110 94 88 96 Q66 100 62 108 Z",
};

type Shape = { tongue: keyof typeof TONGUE; gap: number; lipX?: number; lowerLipX?: number; air?: "out" | "rough" | "buzz" | "none" | "flick" | "hiss"; glideTo?: keyof typeof TONGUE };
const SHAPE: Record<MouthKind, Shape> = {
  open: { tongue: "low", gap: 16 },
  spread: { tongue: "high", gap: 6 },
  round: { tongue: "backHigh", gap: 8, lipX: 6 },
  schwa: { tongue: "relaxed", gap: 8 },
  tap: { tongue: "tipUp", gap: 8, air: "flick" },
  trill: { tongue: "tipUp", gap: 8, air: "buzz" },
  throat: { tongue: "backUp", gap: 10, air: "rough" },
  silent: { tongue: "rest", gap: 10, air: "none" },
  palatal: { tongue: "middle", gap: 6 },
  teeth: { tongue: "tipTeeth", gap: 6, air: "out" },
  teethVoiced: { tongue: "tipTeeth", gap: 6, air: "buzz" },
  lipTeeth: { tongue: "rest", gap: 2, lowerLipX: -6, air: "out" },
  lipsSoft: { tongue: "rest", gap: 2, air: "out" },
  softD: { tongue: "tipTeethBack", gap: 8, air: "out" },
  back: { tongue: "backUp", gap: 8, air: "flick" },
  s: { tongue: "tipUp", gap: 4, air: "hiss" },
  stop: { tongue: "tipUp", gap: 6, air: "flick" },
  breath: { tongue: "low", gap: 14, air: "out" },
  glide: { tongue: "low", gap: 12, glideTo: "high" },
  tipRidge: { tongue: "tipUp", gap: 6, air: "out" },
  lipsClosed: { tongue: "rest", gap: -2, air: "flick" },
};

export default function MouthCue({ kind, size = 160, x, y, bare }: { kind: MouthKind; size?: number; x?: number; y?: number; bare?: boolean }) {
  const s = SHAPE[kind];
  const g = s.gap;
  const lx = s.lipX ?? 0;
  const llx = s.lowerLipX ?? 0;
  const air = s.air ?? "out";
  return (
    <svg viewBox="0 0 160 124" x={x} y={y} width={size} height={(size * 124) / 160} className={`mouthcue mc-${kind}`} aria-hidden="true">
      {!bare && <rect width="160" height="124" rx="16" fill="#eaf4fb" />}
      {/* the head, one shape: back of the head, forehead, nose, lips, chin, neck */}
      <path d={`M10 124 L10 44 Q14 6 72 6 Q120 6 134 30 Q138 40 138 46 L150 58 Q148 63 138 63 L139 ${72 + g} Q144 ${88 + g} 130 ${98 + g} Q116 ${104 + g} 106 108 L104 124 Z`} fill={SKIN} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="104" cy="30" rx="4" ry="5.5" fill={INK} />
      <path d="M96 20 q8 -5 16 0" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="96" cy="46" r="7" fill="#f9a8a8" opacity=".6" />
      {/* inside the mouth, down to the throat */}
      <path d={`M134 60 Q120 52 106 52 Q84 48 68 56 Q56 64 56 96 L58 124 L76 124 L76 112 Q86 ${100 + g / 2} 104 ${96 + g} Q122 ${90 + g} 134 ${68 + g} Z`} fill="#7f1d1d" />
      {/* roof of the mouth: hard, then soft */}
      <path d="M128 60 Q118 52 106 52 Q84 48 68 56" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" />
      <path d="M68 56 Q58 62 56 76" fill="none" stroke="#fca5a5" strokeWidth="3" strokeLinecap="round" strokeDasharray="3 3" />
      {/* teeth */}
      <rect x="125" y="56" width="6" height="9" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
      <rect x="124" y={63 + g} width="6" height="8" rx="1.5" fill="#fff" stroke={INK} strokeWidth="1.2" />
      {/* tongue (a glide moves between two shapes) */}
      <g className="mc-tongue">
        <path className={s.glideTo ? "mc-from" : ""} d={TONGUE[s.tongue]} fill="#f472b6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        {s.glideTo && <path className="mc-to" d={TONGUE[s.glideTo]} fill="#f472b6" stroke={INK} strokeWidth="2" strokeLinejoin="round" />}
      </g>
      {/* lips */}
      <ellipse cx={136 + lx} cy="62" rx={6 + lx / 2} ry="4" fill="#e7837b" stroke={INK} strokeWidth="2" />
      <ellipse cx={136 + lx + llx} cy={68 + g} rx={6 + lx / 2} ry="4" fill="#e7837b" stroke={INK} strokeWidth="2" />
      {/* the air */}
      {air === "out" && (
        <g className="mc-air">
          <path d={`M142 ${64 + g / 2} h12`} stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M150 ${60 + g / 2} l5 4 l-5 4`} fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {air === "hiss" && <path className="mc-air" d={`M142 ${64 + g / 2} q3 -3 6 0 t6 0`} fill="none" stroke="#0ea5e9" strokeWidth="2" strokeLinecap="round" />}
      {air === "rough" && <path className="mc-rough" d="M60 70 q4 -4 8 0 t8 0 t8 0" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />}
      {air === "buzz" && (
        <g className="mc-buzz">
          <path d="M112 54 l4 -6 l3 6 l4 -6" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      {air === "flick" && <circle className="mc-flick" cx={s.tongue === "backUp" ? 72 : 118} cy={s.tongue === "backUp" ? 58 : 58} r="4" fill="#fde047" />}
      {air === "none" && (
        <g>
          <circle cx="150" cy={64 + g / 2} r="6" fill="none" stroke="#94a3b8" strokeWidth="2" />
          <path d={`M146 ${68 + g / 2} l8 -8`} stroke="#94a3b8" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
}
