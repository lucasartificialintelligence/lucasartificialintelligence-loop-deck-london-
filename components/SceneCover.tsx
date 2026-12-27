/**
 * Scene covers (18 Dec; redone 27 Dec, the owner: "all the pictures look very similar… no variation, no individuality").
 *
 * Every cover is now its own little picture, built from four choices:
 *   place        16 places. A scene's real place when it has one (escenas); for a lesson, the place its title points to
 *                (a phone call, a train, the kitchen, the office, a shop, the doctor's…), otherwise one picked by its
 *                number so neighbouring cards never share a place (lib/cover-look.ts).
 *   layout       6 ways to frame it: across a table, on the phone, three friends, one person thinking, at a counter,
 *                side by side. Picked by the card's number, so two cards in a row never share a layout.
 *   people       each with their own skin, hair (7 styles), clothes, glasses, beard, earrings and face (smiling,
 *                laughing, surprised, worried, winking), fixed by the lesson's id so a lesson keeps its people.
 *   time of day  morning, sunset or night outdoors; lamps and windows change with it.
 *
 * Our own flat drawings, no photos and nothing copied. CSS does the moving (globals.css .scene-cover), and nothing
 * moves for people who ask their device for less motion.
 */
import type { Setting } from "@/content/roleplays-types";
import { coverLook, type CoverPlace, type Layout, type Cast, type Face } from "@/lib/cover-look";

const INK = "#3b2a1f";
const S = {
  stroke: INK,
  strokeWidth: 3,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
const S2 = { ...S, strokeWidth: 2 };

type Time = "day" | "dusk" | "night";
const OUTDOOR: CoverPlace[] = ["park", "street", "beach", "rain", "market", "station"];

const SKY: Record<CoverPlace, [string, string]> = {
  restaurant: ["#f8dccf", "#e9ad98"],
  cafe: ["#fde7c8", "#f0bd88"],
  pub: ["#e9d6b4", "#c9a06d"],
  home: ["#fbe3b8", "#f3c98a"],
  park: ["#cfe8f6", "#a9d4ee"],
  party: ["#f3d4ef", "#d8a9e2"],
  kitchen: ["#e3f1e6", "#b9dcc3"],
  office: ["#e4e9f5", "#bcc8e6"],
  station: ["#dfe5ea", "#b4c0cc"],
  street: ["#d6e6f8", "#a9c5ea"],
  shop: ["#fff3d6", "#f6d79a"],
  bus: ["#fbe9b7", "#f2cd6b"],
  beach: ["#bfe6fb", "#8fd0f5"],
  rain: ["#c9d1dc", "#9aa7b8"],
  doctor: ["#e6f5f3", "#bfe4df"],
  market: ["#fde2cf", "#f6b99a"],
};
const NIGHT: [string, string] = ["#1e2a52", "#3b3f7a"];
const DUSK: [string, string] = ["#fbc6a4", "#c084fc"];

/* ---------------- places ---------------- */

function Place({ place, time }: { place: CoverPlace; time: Time }) {
  const dark = time === "night";
  switch (place) {
    case "park":
      return (
        <g>
          {time === "night" ? (
            <circle className="sc-sun" cx="276" cy="38" r="14" fill="#fef9c3" {...S2} />
          ) : (
            <circle className="sc-sun" cx="276" cy="40" r="18" fill={time === "dusk" ? "#fb923c" : "#fde047"} {...S} />
          )}
          <rect x="0" y="150" width="320" height="50" fill={dark ? "#3f6b3a" : "#9fd28a"} />
          {[34, 286].map((x, i) => (
            <g key={x} className={`sc-sway${i ? " sc-late" : ""}`}>
              <rect x={x - 5} y="84" width="10" height="70" rx="3" fill="#8b5e34" />
              <circle cx={x} cy="76" r="28" fill={dark ? "#2f5e3a" : "#6cbf6a"} {...S} />
            </g>
          ))}
          <path d="M120 160 h80 M126 160 v10 M194 160 v10" {...S2} />
        </g>
      );
    case "party":
      return (
        <g>
          <path className="sc-wave" d="M0 18 Q80 46 160 18 T320 18" fill="none" stroke="#7c3aed" strokeWidth="2" />
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} className="sc-wave" d={`M${10 + i * 40} ${22 + (i % 2) * 6} l12 0 l-6 14 z`} fill={["#f472b6", "#34d399", "#fbbf24", "#60a5fa"][i % 4]} />
          ))}
          <g className="sc-bob">
            <line x1="26" y1="88" x2="30" y2="150" stroke="#999" />
            <ellipse cx="26" cy="70" rx="14" ry="18" fill="#f472b6" {...S} />
          </g>
          <g className="sc-bob sc-late">
            <line x1="296" y1="80" x2="292" y2="150" stroke="#999" />
            <ellipse cx="296" cy="62" rx="14" ry="18" fill="#60a5fa" {...S} />
          </g>
          <rect x="0" y="160" width="320" height="40" fill="#c4a3d8" opacity=".6" />
        </g>
      );
    case "pub":
      return (
        <g>
          <rect x="0" y="30" width="320" height="56" fill="#8a5a2b" opacity=".35" />
          {[40, 80, 240, 280].map((x, i) => (
            <rect key={x} x={x - 8} y="40" width="16" height="36" rx="4" fill={["#16a34a", "#b45309", "#dc2626", "#0ea5e9"][i]} {...S2} />
          ))}
          <g className="sc-swing">
            <line x1="160" y1="0" x2="160" y2="18" stroke={INK} strokeWidth="2" />
            <path d="M146 18 h28 l-6 12 h-16 z" fill="#f59e0b" {...S2} />
          </g>
          <rect x="0" y="148" width="320" height="52" fill="#7c4a12" />
          <rect x="0" y="142" width="320" height="10" fill="#a8693a" {...S} />
          {[150, 172].map((x) => (
            <g key={x}>
              <rect x={x} y="118" width="16" height="26" rx="3" fill="#f59e0b" {...S2} />
              <rect x={x} y="116" width="16" height="8" rx="3" fill="#fff" />
            </g>
          ))}
        </g>
      );
    case "cafe":
      return (
        <g>
          <path d="M0 26 h320" stroke="#7c4a12" strokeWidth="3" />
          {[30, 90, 230, 290].map((x, i) => (
            <path key={x} d={`M${x - 14} 26 h28 v8 a14 14 0 0 1 -28 0 z`} fill={i % 2 ? "#ef4444" : "#fff"} {...S2} />
          ))}
          <rect x="0" y="148" width="320" height="52" fill="#a8693a" />
          <rect x="0" y="142" width="320" height="10" fill="#7c4a12" {...S} />
          {[146, 174].map((x, i) => (
            <g key={x}>
              <rect x={x} y="124" width="20" height="20" rx="4" fill="#fff" {...S2} />
              <path className={`sc-steam${i ? " sc-late" : ""}`} d={`M${x + 10} 118 q-6 -8 0 -16 q6 -8 0 -16`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "home":
      return (
        <g>
          <g transform="translate(130 22)">
            <rect width="60" height="50" rx="4" fill={dark ? "#1e3a8a" : "#bfe3f5"} {...S} />
            <path d="M30 0 v50 M0 25 h60" {...S2} />
            {dark && <circle cx="44" cy="12" r="5" fill="#fef9c3" />}
          </g>
          <rect x="30" y="30" width="44" height="34" fill="#fde68a" {...S2} />
          <path d="M36 58 l12 -14 l8 8 l6 -6 l8 12 z" fill="#86efac" />
          <rect x="0" y="150" width="320" height="50" fill="#e7b77a" />
          <rect x="120" y="120" width="80" height="34" rx="10" fill="#0f766e" {...S} />
          <rect x="128" y="108" width="64" height="20" rx="8" fill="#14b8a6" {...S} />
          <g className="sc-sway">
            <rect x="268" y="128" width="20" height="24" rx="3" fill="#b45309" {...S2} />
            <path d="M278 128 q-12 -24 0 -34 q12 10 0 34" fill="#6cbf6a" {...S2} />
          </g>
        </g>
      );
    case "kitchen":
      return (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={i * 40} y="60" width="40" height="40" fill="none" stroke="#9cc7aa" strokeWidth="1.5" />
          ))}
          <g className="sc-swing">
            <path d="M40 10 v20 M60 10 v26 M80 10 v18" {...S2} />
            <circle cx="40" cy="34" r="6" fill="#d1d5db" {...S2} />
            <rect x="56" y="36" width="8" height="12" rx="2" fill="#d1d5db" {...S2} />
            <path d="M76 28 l8 10 l-8 0 z" fill="#d1d5db" {...S2} />
          </g>
          <rect x="0" y="146" width="320" height="54" fill="#e5e7eb" />
          <rect x="0" y="140" width="320" height="10" fill="#9ca3af" {...S} />
          <ellipse cx="160" cy="138" rx="26" ry="6" fill="#374151" {...S2} />
          <path d="M186 136 h22" {...S} />
          <path className="sc-steam" d="M152 126 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <path className="sc-steam sc-late" d="M168 126 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "office":
      return (
        <g>
          <g transform="translate(212 16)">
            <rect width="90" height="66" rx="4" fill={dark ? "#1e3a8a" : "#dbeafe"} {...S2} />
            {[10, 22, 34, 46, 58].map((y) => (
              <path key={y} d={`M4 ${y} h82`} stroke="#94a3b8" strokeWidth="2" />
            ))}
          </g>
          <rect x="20" y="20" width="56" height="40" rx="4" fill="#fff" {...S2} />
          <path d="M28 50 l10 -12 l8 6 l10 -14 l10 8" fill="none" stroke="#10b981" strokeWidth="3" />
          <rect x="0" y="150" width="320" height="50" fill="#94a3b8" />
          <rect x="96" y="138" width="128" height="10" fill="#64748b" {...S} />
          <g className="sc-flicker">
            <rect x="136" y="104" width="48" height="32" rx="3" fill="#0f172a" {...S2} />
            <rect x="140" y="108" width="40" height="24" fill="#38bdf8" />
          </g>
        </g>
      );
    case "station":
      return (
        <g>
          <rect x="0" y="40" width="320" height="70" fill="#dc2626" {...S} />
          {[20, 90, 160, 230].map((x) => (
            <rect key={x} x={x} y="52" width="54" height="30" rx="6" fill={dark ? "#fde68a" : "#bae6fd"} {...S2} />
          ))}
          <rect x="0" y="88" width="320" height="6" fill="#fff" opacity=".7" />
          <g transform="translate(160 18)">
            <circle r="14" fill="#fff" {...S2} />
            <path d="M0 0 v-9 M0 0 h6" {...S2} />
          </g>
          <rect x="0" y="150" width="320" height="50" fill="#9ca3af" />
          <rect x="0" y="146" width="320" height="6" fill="#facc15" />
        </g>
      );
    case "street":
      return (
        <g>
          {[
            [0, 40, 70, "#f87171"],
            [70, 20, 80, "#fbbf24"],
            [230, 30, 90, "#60a5fa"],
          ].map(([x, y, w, c]) => (
            <g key={String(x)}>
              <rect x={Number(x)} y={Number(y)} width={Number(w)} height={150 - Number(y)} fill={String(c)} opacity=".8" {...S2} />
              {[0, 1, 2].map((r) =>
                [0, 1].map((k) => <rect key={`${r}${k}`} x={Number(x) + 12 + k * 28} y={Number(y) + 14 + r * 30} width="16" height="18" fill={dark ? "#fef08a" : "#e0f2fe"} {...S2} />),
              )}
            </g>
          ))}
          <rect x="0" y="150" width="320" height="50" fill="#6b7280" />
          <path d="M0 176 h40 M70 176 h40 M140 176 h40 M210 176 h40 M280 176 h40" stroke="#f9fafb" strokeWidth="4" />
          <g>
            <rect x="196" y="40" width="5" height="112" fill="#374151" />
            <path d="M198 40 h-18" stroke="#374151" strokeWidth="4" />
            <circle className={dark ? "sc-flicker" : ""} cx="178" cy="46" r="7" fill={dark ? "#fde047" : "#e5e7eb"} {...S2} />
          </g>
        </g>
      );
    case "shop":
      return (
        <g>
          {[30, 74, 118].map((y) => (
            <g key={y}>
              <rect x="0" y={y + 24} width="320" height="5" fill="#b45309" />
              {Array.from({ length: 10 }, (_, i) => (
                <rect key={i} x={6 + i * 32} y={y} width="22" height="24" rx="2" fill={["#ef4444", "#22c55e", "#3b82f6", "#eab308", "#a855f7"][(i + y) % 5]} {...S2} />
              ))}
            </g>
          ))}
          <rect x="0" y="150" width="320" height="50" fill="#d6d3d1" />
        </g>
      );
    case "bus":
      return (
        <g>
          <rect x="0" y="20" width="320" height="80" fill="#fde68a" />
          {[10, 110, 210].map((x) => (
            <rect key={x} x={x} y="30" width="96" height="56" rx="8" fill={dark ? "#1e3a8a" : "#bae6fd"} {...S2} />
          ))}
          <g className="sc-slide">
            <circle cx="60" cy="70" r="10" fill="#86efac" />
            <circle cx="150" cy="66" r="14" fill="#86efac" />
            <rect x="230" y="56" width="20" height="26" fill="#f87171" />
          </g>
          <path d="M0 12 h320" stroke="#9ca3af" strokeWidth="3" />
          {[60, 160, 260].map((x) => (
            <path key={x} d={`M${x} 12 v12 a5 5 0 1 0 0.1 0`} fill="none" {...S2} />
          ))}
          <rect x="0" y="150" width="320" height="50" fill="#64748b" />
        </g>
      );
    case "beach":
      return (
        <g>
          <circle className="sc-sun" cx="60" cy="40" r="18" fill={time === "dusk" ? "#fb923c" : "#fde047"} {...S} />
          <rect x="0" y="110" width="320" height="34" fill="#38bdf8" />
          <path className="sc-wave" d="M0 112 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" strokeWidth="3" />
          <rect x="0" y="144" width="320" height="56" fill="#fde68a" />
          <g transform="translate(270 70)">
            <path d="M0 0 v80" {...S} />
            <path d="M-34 10 q34 -36 68 0 z" fill="#f43f5e" {...S2} />
          </g>
        </g>
      );
    case "rain":
      return (
        <g>
          <ellipse cx="80" cy="30" rx="60" ry="20" fill="#9ca3af" />
          <ellipse cx="240" cy="24" rx="70" ry="22" fill="#9ca3af" />
          <g className="sc-rain">
            {Array.from({ length: 18 }, (_, i) => (
              <path key={i} d={`M${8 + i * 18} ${40 + (i % 3) * 14} l-4 12`} stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
            ))}
          </g>
          <rect x="0" y="150" width="320" height="50" fill="#64748b" />
          <ellipse cx="60" cy="176" rx="30" ry="5" fill="#93c5fd" opacity=".8" />
          <ellipse cx="260" cy="184" rx="36" ry="5" fill="#93c5fd" opacity=".8" />
        </g>
      );
    case "doctor":
      return (
        <g>
          <g transform="translate(150 16)">
            <rect width="40" height="40" rx="8" fill="#fff" {...S2} />
            <path d="M20 8 v24 M8 20 h24" stroke="#ef4444" strokeWidth="7" />
          </g>
          <rect x="16" y="26" width="70" height="50" rx="4" fill="#fff" {...S2} />
          <path d="M24 40 h54 M24 52 h40 M24 64 h48" stroke="#94a3b8" strokeWidth="3" />
          <rect x="0" y="150" width="320" height="50" fill="#a7f3d0" />
          {[110, 150, 190].map((x) => (
            <rect key={x} x={x} y="132" width="32" height="16" rx="4" fill="#60a5fa" {...S2} />
          ))}
        </g>
      );
    case "market":
      return (
        <g>
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${i * 32} 20 h32 v22 a16 10 0 0 1 -32 0 z`} fill={i % 2 ? "#fff" : "#16a34a"} {...S2} />
          ))}
          <rect x="0" y="140" width="320" height="12" fill="#a16207" {...S2} />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={10 + i * 22} cy="134" r="9" fill={["#ef4444", "#f97316", "#facc15", "#22c55e"][i % 4]} {...S2} />
          ))}
          <rect x="0" y="152" width="320" height="48" fill="#d6b48a" />
        </g>
      );
    default:
      // restaurant
      return (
        <g>
          <g className="sc-swing">
            <line x1="160" y1="0" x2="160" y2="20" stroke={INK} strokeWidth="2" />
            <path d="M140 20 h40 l-8 16 h-24 z" fill="#f59e0b" {...S2} />
          </g>
          <rect x="20" y="30" width="36" height="50" rx="4" fill="#7f1d1d" opacity=".5" />
          <rect x="264" y="30" width="36" height="50" rx="4" fill="#7f1d1d" opacity=".5" />
          <rect x="0" y="150" width="320" height="50" fill="#d6a27a" />
          <rect x="110" y="136" width="100" height="12" rx="4" fill="#fff" {...S} />
          <ellipse cx="140" cy="134" rx="14" ry="4" fill="#fff" {...S2} />
          <ellipse cx="180" cy="134" rx="14" ry="4" fill="#fff" {...S2} />
          <g className="sc-flicker">
            <rect x="157" y="112" width="6" height="22" fill="#fef3c7" {...S2} />
            <path d="M160 110 q-5 -7 0 -14 q5 7 0 14" fill="#f59e0b" />
          </g>
        </g>
      );
  }
}

/* ---------------- people ---------------- */

function Hair({ c }: { c: Cast }) {
  const h = c.hairColor;
  switch (c.hair) {
    case "long":
      return <path d="M-30 150 q-6 -40 0 -60 q8 -26 30 -26 q24 0 30 26 q6 22 0 60 q-6 -30 -8 -50 q-20 -10 -44 0 q-2 22 -8 50 z" fill={h} {...S} />;
    case "bun":
      return (
        <g>
          <circle cx="0" cy="74" r="12" fill={h} {...S} />
          <path d="M-28 106 q4 -30 28 -30 q26 0 28 28 q-14 -14 -28 -14 q-16 0 -28 16 z" fill={h} {...S} />
        </g>
      );
    case "curly":
      return <path d="M-30 110 q-8 -10 0 -18 q-4 -14 10 -18 q4 -12 20 -8 q16 -6 22 8 q14 2 10 18 q8 8 -2 18 q-6 -14 -30 -16 q-24 2 -30 16 z" fill={h} {...S} />;
    case "pony":
      return (
        <g>
          <path d="M24 96 q22 6 18 40 q-10 -10 -16 -26 z" fill={h} {...S} />
          <path d="M-28 106 q4 -30 28 -30 q26 0 28 28 q-14 -12 -28 -12 q-16 0 -28 14 z" fill={h} {...S} />
        </g>
      );
    case "bald":
      return <path d="M-27 104 q-2 -8 2 -12 M27 104 q2 -8 -2 -12" {...S} stroke={h} strokeWidth={5} />;
    case "bob":
      return <path d="M-32 124 q-4 -48 32 -48 q36 0 32 48 l-8 0 q2 -18 -6 -30 q-18 -6 -36 0 q-8 12 -6 30 z" fill={h} {...S} />;
    default:
      return <path d="M-28 106 q4 -30 28 -30 q26 0 28 28 q-14 -12 -28 -12 q-16 0 -28 14 z" fill={h} {...S} />;
  }
}

function Mouth({ face }: { face: Face }) {
  switch (face) {
    case "laugh":
      return <path d="M-8 122 q8 12 16 0 z" fill="#7f1d1d" {...S} strokeWidth={2.5} />;
    case "surprised":
      return <ellipse cx="0" cy="126" rx="5" ry="6" fill="#7f1d1d" {...S} strokeWidth={2.5} />;
    case "worried":
      return <path d="M-7 128 q4 -5 7 0 q3 5 7 0" fill="none" {...S} strokeWidth={2.5} />;
    default:
      return <path d="M-6 124 q7 6 14 0" fill="none" {...S} strokeWidth={2.5} />;
  }
}

function Person({ x, y = 0, s = 1, c, flip, phone, cup }: { x: number; y?: number; s?: number; c: Cast; flip?: boolean; phone?: boolean; cup?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} className="sc-person">
      {c.hair === "long" && <path d="M-30 150 q-6 -40 0 -60 q30 -10 60 0 q6 22 0 60 z" fill={c.hairColor} />}
      <path d="M-34 200 q0 -50 34 -54 q34 4 34 54 z" fill={c.shirt} {...S} />
      {c.top === "stripes" && <path d="M-30 176 h60 M-32 188 h64" stroke="#fff" strokeWidth="4" opacity=".75" />}
      {c.top === "collar" && <path d="M-10 148 l10 12 l10 -12" fill="#fff" {...S2} />}
      {c.top === "hood" && <path d="M-22 150 q22 16 44 0" fill="none" {...S2} />}
      <circle cx="0" cy="112" r="28" fill={c.skin} {...S} />
      <Hair c={c} />
      {c.beard && <path d="M-22 118 q22 34 44 0 q-8 10 -22 10 q-14 0 -22 -10 z" fill={c.hairColor} {...S2} />}
      {c.face === "worried" ? <path d="M-14 100 l8 3 M14 100 l-8 3" {...S2} /> : c.face === "surprised" ? <path d="M-14 98 q5 -4 10 0 M4 98 q5 -4 10 0" fill="none" {...S2} /> : null}
      {c.face === "wink" ? <path d="M5 110 q5 -4 10 0" fill="none" {...S2} /> : <circle cx="10" cy="110" r="3.5" fill={INK} />}
      <circle cx="-8" cy="110" r="3.5" fill={INK} />
      {c.glasses && <path d="M-16 110 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M3 110 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M-2 110 h5" fill="none" {...S2} />}
      {c.earrings && <circle cx="-28" cy="124" r="3.5" fill="#facc15" {...S2} />}
      <circle cx="-16" cy="120" r="4" fill="#f87171" opacity=".35" />
      <circle cx="18" cy="120" r="4" fill="#f87171" opacity=".35" />
      <g className="sc-mouth">
        <Mouth face={c.face} />
      </g>
      {phone && (
        <g>
          <path d="M22 170 q12 -30 10 -54" fill="none" stroke={c.skin} strokeWidth="12" strokeLinecap="round" />
          <rect x="24" y="96" width="12" height="24" rx="3" fill="#111827" {...S2} />
        </g>
      )}
      {cup && (
        <g>
          <rect x="18" y="160" width="18" height="20" rx="3" fill="#fff" {...S2} />
          <path className="sc-steam" d="M27 154 q-5 -6 0 -12" fill="none" stroke="#fff" strokeWidth="2.5" />
        </g>
      )}
    </g>
  );
}

function Bubble({ x, y, icon, think }: { x: number; y: number; icon: string; think?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="sc-bubble">
        {think ? (
          <>
            <path d="M-36 0 q-8 -22 14 -26 q6 -18 26 -12 q18 -12 30 6 q20 0 14 22 q8 18 -14 22 q-10 14 -30 6 q-20 10 -30 -4 q-18 0 -10 -14 z" fill="#fffaf0" {...S} />
            <circle cx="-30" cy="34" r="6" fill="#fffaf0" {...S2} />
            <circle cx="-42" cy="48" r="4" fill="#fffaf0" {...S2} />
            <text x="4" y="10" textAnchor="middle" fontSize="30">
              {icon}
            </text>
          </>
        ) : (
          <>
            <rect x="-32" y="-26" width="64" height="50" rx="18" fill="#fffaf0" {...S} />
            <path d="M16 22 l14 14 l-2 -16 z" fill="#fffaf0" {...S} />
            <rect x="16" y="18" width="12" height="6" fill="#fffaf0" />
            <text x="0" y="10" textAnchor="middle" fontSize="28">
              {icon}
            </text>
          </>
        )}
      </g>
    </g>
  );
}

function Scene({ layout, cast, icon, place, uid }: { layout: Layout; cast: Cast[]; icon: string; place: CoverPlace; uid: string }) {
  const [a, b, c] = cast as [Cast, Cast, Cast];
  const drinks = place === "cafe" || place === "pub" || place === "home";
  switch (layout) {
    case "phone":
      return (
        <g>
          <Person x={96} c={a} phone />
          <g transform="translate(236 92)">
            <circle r="46" fill="#fffaf0" {...S} />
            <clipPath id={`sc-call-${uid}`}>
              <circle r="43" />
            </clipPath>
            <g clipPath={`url(#sc-call-${uid})`}>
              <rect x="-46" y="-46" width="92" height="92" fill="#c7d2fe" />
              <Person x={0} y={-60} s={0.62} c={b} />
            </g>
          </g>
          <g className="sc-wave">
            <path d="M150 90 q8 8 0 16 M160 84 q14 14 0 28" fill="none" {...S2} />
          </g>
          <Bubble x={160} y={60} icon={icon} />
        </g>
      );
    case "trio":
      return (
        <g>
          <Person x={62} y={10} s={0.86} c={a} cup={drinks} />
          <Person x={258} y={10} s={0.86} c={c} flip />
          <Person x={160} y={2} s={0.92} c={b} />
          <Bubble x={226} y={58} icon={icon} />
        </g>
      );
    case "think":
      return (
        <g>
          <Person x={104} c={a} />
          <Bubble x={226} y={74} icon={icon} think />
        </g>
      );
    case "counter":
      return (
        <g>
          <Person x={232} y={-8} s={0.92} c={b} flip />
          <rect x="176" y="140" width="144" height="60" fill="#e5e7eb" {...S} />
          <rect x="176" y="134" width="144" height="10" fill="#9ca3af" {...S2} />
          <Person x={86} c={a} />
          <Bubble x={160} y={62} icon={icon} />
        </g>
      );
    case "close":
      return (
        <g>
          <Person x={196} y={6} s={0.95} c={b} flip />
          <Person x={122} c={a} cup={drinks} />
          <Bubble x={252} y={60} icon={icon} />
        </g>
      );
    default:
      return (
        <g>
          <Person x={84} c={a} />
          <Person x={236} c={b} flip />
          <Bubble x={160} y={66} icon={icon} />
        </g>
      );
  }
}

export default function SceneCover({ setting, n, icon, id, title }: { setting?: Setting; n: number; icon: string; id: string; title?: string }) {
  const look = coverLook({ id, n, setting, title });
  const time: Time = OUTDOOR.includes(look.place) ? look.time : "day";
  const [a, b] = time === "night" ? NIGHT : time === "dusk" ? DUSK : SKY[look.place];
  return (
    <svg viewBox="0 0 320 200" className="story-cover scene-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice" data-place={look.place} data-layout={look.layout}>
      <defs>
        <linearGradient id={`sc-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#sc-${id})`} />
      {time === "night" && (
        <g className="sc-twinkle">
          {[30, 90, 140, 210, 250, 300].map((x, i) => (
            <circle key={x} cx={x} cy={14 + (i % 3) * 10} r="1.8" fill="#fff" />
          ))}
        </g>
      )}
      <Place place={look.place} time={time} />
      <Scene layout={look.layout} cast={look.cast} icon={icon} place={look.place} uid={id} />
    </svg>
  );
}
