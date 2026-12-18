/**
 * Scene covers (18 Dec, the owner: "do the same for this and make it more animated"): two people talking in the scene's
 * place: a restaurant, a café, a bar, a friend's place, a park or a party. Steam rises, balloons bob, lamps sway, the
 * speech bubble pops and, on hover, the two of them start talking. Our own flat drawings; CSS does the moving, and
 * nothing moves for people who ask their device for less motion.
 */
import type { Setting } from "@/content/roleplays-types";

const INK = "#3b2a1f";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const SKY: Record<Setting, [string, string]> = {
  restaurant: ["#f8dccf", "#e9ad98"],
  cafe: ["#fde7c8", "#f0bd88"],
  pub: ["#e9d6b4", "#c9a06d"],
  home: ["#fbe3b8", "#f3c98a"],
  park: ["#cfe8f6", "#a9d4ee"],
  party: ["#f3d4ef", "#d8a9e2"],
};
const SHIRTS = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#14b8a6", "#ec4899"];
const SKIN = ["#f2c9a0", "#d9a77c", "#a87652", "#f5d3b3"];
const HAIR = ["#2f2a26", "#5b3a29", "#8b5a2b", "#1f2937", "#b45309"];

function Place({ setting }: { setting: Setting }) {
  switch (setting) {
    case "park":
      return (
        <g>
          <circle className="sc-sun" cx="276" cy="40" r="18" fill="#fde047" {...S} />
          <rect x="0" y="150" width="320" height="50" fill="#9fd28a" />
          {[40, 270].map((x) => (
            <g key={x} className="sc-sway">
              <rect x={x - 5} y="84" width="10" height="70" rx="3" fill="#8b5e34" />
              <circle cx={x} cy="76" r="30" fill="#6cbf6a" {...S} />
            </g>
          ))}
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
            <line x1="38" y1="88" x2="44" y2="150" stroke="#999" />
            <ellipse cx="38" cy="70" rx="16" ry="20" fill="#f472b6" {...S} />
          </g>
          <g className="sc-bob sc-late">
            <line x1="286" y1="80" x2="280" y2="150" stroke="#999" />
            <ellipse cx="286" cy="62" rx="16" ry="20" fill="#60a5fa" {...S} />
          </g>
          <rect x="0" y="160" width="320" height="40" fill="#c4a3d8" opacity=".6" />
        </g>
      );
    case "pub":
      return (
        <g>
          <g className="sc-swing">
            <line x1="160" y1="0" x2="160" y2="22" stroke={INK} strokeWidth="2" />
            <path d="M144 22 h32 l-6 14 h-20 z" fill="#f59e0b" {...S} strokeWidth={2} />
          </g>
          <rect x="0" y="148" width="320" height="52" fill="#7c4a12" />
          <rect x="0" y="142" width="320" height="10" fill="#a8693a" {...S} />
          {[150, 172].map((x) => (
            <g key={x}>
              <rect x={x} y="118" width="16" height="26" rx="3" fill="#f59e0b" {...S} strokeWidth={2} />
              <rect x={x} y="116" width="16" height="8" rx="3" fill="#fff" />
            </g>
          ))}
        </g>
      );
    case "cafe":
      return (
        <g>
          <rect x="0" y="148" width="320" height="52" fill="#a8693a" />
          <rect x="0" y="142" width="320" height="10" fill="#7c4a12" {...S} />
          {[146, 174].map((x, i) => (
            <g key={x}>
              <rect x={x} y="124" width="20" height="20" rx="4" fill="#fff" {...S} strokeWidth={2} />
              <path className={`sc-steam${i ? " sc-late" : ""}`} d={`M${x + 10} 118 q-6 -8 0 -16 q6 -8 0 -16`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case "home":
      return (
        <g>
          <g transform="translate(130 22)">
            <rect width="60" height="50" rx="4" fill="#bfe3f5" {...S} />
            <path d="M30 0 v50 M0 25 h60" {...S} strokeWidth={2} />
          </g>
          <rect x="0" y="150" width="320" height="50" fill="#e7b77a" />
          <rect x="120" y="120" width="80" height="34" rx="10" fill="#0f766e" {...S} />
          <rect x="128" y="108" width="64" height="20" rx="8" fill="#14b8a6" {...S} />
          <g className="sc-sway">
            <path d="M160 108 q-8 -20 4 -26 q6 12 -4 26" fill="#6cbf6a" />
          </g>
        </g>
      );
    default:
      return (
        <g>
          <g className="sc-swing">
            <line x1="160" y1="0" x2="160" y2="20" stroke={INK} strokeWidth="2" />
            <path d="M140 20 h40 l-8 16 h-24 z" fill="#f59e0b" {...S} strokeWidth={2} />
          </g>
          <rect x="0" y="150" width="320" height="50" fill="#d6a27a" />
          <rect x="110" y="136" width="100" height="12" rx="4" fill="#fff" {...S} />
          <ellipse cx="140" cy="134" rx="14" ry="4" fill="#fff" {...S} strokeWidth={2} />
          <ellipse cx="180" cy="134" rx="14" ry="4" fill="#fff" {...S} strokeWidth={2} />
          <g className="sc-flicker">
            <rect x="157" y="112" width="6" height="22" fill="#fef3c7" {...S} strokeWidth={2} />
            <path d="M160 110 q-5 -7 0 -14 q5 7 0 14" fill="#f59e0b" />
          </g>
        </g>
      );
  }
}

function Person({ x, n, flip }: { x: number; n: number; flip?: boolean }) {
  const shirt = SHIRTS[n % SHIRTS.length]!;
  const skin = SKIN[n % SKIN.length]!;
  const hair = HAIR[(n * 3) % HAIR.length]!;
  return (
    <g transform={`translate(${x} 0)${flip ? " scale(-1 1)" : ""}`} className="sc-person">
      <path d="M-34 200 q0 -50 34 -54 q34 4 34 54 z" fill={shirt} {...S} />
      <circle cx="0" cy="112" r="28" fill={skin} {...S} />
      <path d="M-28 106 q4 -30 28 -30 q26 0 28 28 q-14 -12 -28 -12 q-16 0 -28 14 z" fill={hair} {...S} />
      <circle cx="10" cy="110" r="3.5" fill={INK} />
      <circle cx="-8" cy="110" r="3.5" fill={INK} />
      <g className="sc-mouth">
        <path d="M-6 124 q7 6 14 0" fill="none" {...S} strokeWidth={2.5} />
      </g>
    </g>
  );
}

export default function SceneCover({ setting = "restaurant", n, icon, id }: { setting?: Setting; n: number; icon: string; id: string }) {
  const [a, b] = SKY[setting];
  return (
    <svg viewBox="0 0 320 200" className="story-cover scene-cover" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sc-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#sc-${id})`} />
      <Place setting={setting} />
      <Person x={84} n={n} />
      <Person x={236} n={n + 3} flip />
      <g className="sc-bubble">
        <rect x="128" y="40" width="64" height="50" rx="18" fill="#fffaf0" {...S} />
        <path d="M176 88 l14 14 l-2 -16 z" fill="#fffaf0" {...S} />
        <rect x="176" y="84" width="12" height="6" fill="#fffaf0" />
        <text x="160" y="76" textAnchor="middle" fontSize="28">
          {icon}
        </text>
      </g>
    </svg>
  );
}
