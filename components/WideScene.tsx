/**
 * Long, moving street-scene banners for the conversations (18 Dec, the owner: "a different type of elongated animated
 * design"): a panorama of the place, two people talking, clouds drifting, and something passing through: a bus, a
 * train, a passer-by. Our own flat drawings; CSS moves them; still for reduced-motion users.
 */
const INK = "#3b2a1f";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export type WideKind = "cafe" | "flat" | "street" | "party" | "shop" | "bridge";

const SKY: Record<WideKind, [string, string]> = {
  cafe: ["#fde7c8", "#f5c48f"],
  flat: ["#d7ecfb", "#a9d4ee"],
  street: ["#cfe8f6", "#93cbe8"],
  party: ["#f3d4ef", "#d8a9e2"],
  shop: ["#d9f2d0", "#a7dc94"],
  bridge: ["#e2e8f8", "#b6c4ee"],
};
const ICON: Record<WideKind, string> = { cafe: "☕", flat: "🔑", street: "🧭", party: "👋", shop: "🛍️", bridge: "👂" };

/** Pick the banner from a conversation's title. */
export function wideKindFor(title: string): WideKind {
  const t = title.toLowerCase();
  if (/caf[eé]|coffee|order/.test(t)) return "cafe";
  if (/flat|piso|live|vives/.test(t)) return "flat";
  if (/way|camino|direction|help/.test(t)) return "street";
  if (/small talk|chat|mix|charla/.test(t)) return "party";
  if (/shop|pharmacy|tienda|farmacia/.test(t)) return "shop";
  if (/speech|fast|catch|r[aá]pido|bridge/.test(t)) return "bridge";
  return "cafe";
}

function Person({ x, shirt, skin, hair, flip }: { x: number; shirt: string; skin: string; hair: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0)${flip ? " scale(-1 1)" : ""}`}>
      <path d="M-26 180 q0 -40 26 -44 q26 4 26 44 z" fill={shirt} {...S} />
      <circle cx="0" cy="112" r="22" fill={skin} {...S} />
      <path d="M-22 108 q3 -24 22 -24 q20 0 22 22 q-11 -10 -22 -10 q-13 0 -22 12 z" fill={hair} {...S} />
      <circle cx="8" cy="111" r="3" fill={INK} />
      <circle cx="-6" cy="111" r="3" fill={INK} />
      <path className="ws-mouth" d="M-5 122 q6 5 12 0" fill="none" {...S} strokeWidth={2.5} />
    </g>
  );
}

function Back({ kind }: { kind: WideKind }) {
  switch (kind) {
    case "street":
      return (
        <g>
          {[30, 110, 470, 560].map((x, i) => (
            <g key={x}>
              <rect x={x} y={50 + (i % 2) * 18} width="70" height={110 - (i % 2) * 18} fill={["#fde68a", "#fca5a5", "#bfdbfe", "#bbf7d0"][i]} {...S} />
              {[0, 1].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={x + 12 + c * 28} y={66 + (i % 2) * 18 + r * 30} width="16" height="18" fill="#fffaf0" {...S} strokeWidth={2} />))}
            </g>
          ))}
          <rect x="0" y="158" width="640" height="22" fill="#94a3b8" />
          <g transform="translate(410 60)">
            <rect x="-3" y="0" width="6" height="100" fill="#475569" />
            <path d="M0 8 h44 l10 9 l-10 9 h-44 z" fill="#16a34a" {...S} strokeWidth={2} />
          </g>
          <g className="ws-drive">
            <rect x="0" y="128" width="96" height="36" rx="8" fill="#dc2626" {...S} />
            {[10, 34, 58].map((x) => (
              <rect key={x} x={x} y="134" width="18" height="12" rx="2" fill="#dbeafe" {...S} strokeWidth={2} />
            ))}
            <circle cx="22" cy="166" r="8" fill="#334155" {...S} />
            <circle cx="74" cy="166" r="8" fill="#334155" {...S} />
          </g>
        </g>
      );
    case "flat":
      return (
        <g>
          <rect x="0" y="150" width="640" height="30" fill="#e7b77a" />
          <g transform="translate(60 40)">
            <rect width="90" height="70" rx="6" fill="#bfe3f5" {...S} />
            <path d="M45 0 v70 M0 35 h90" {...S} strokeWidth={2} />
          </g>
          <rect x="440" y="110" width="150" height="44" rx="12" fill="#0f766e" {...S} />
          <rect x="452" y="92" width="126" height="26" rx="10" fill="#14b8a6" {...S} />
          <g className="ws-swing" transform="translate(520 0)">
            <line x1="0" y1="0" x2="0" y2="28" stroke={INK} strokeWidth="2" />
            <rect x="-34" y="28" width="68" height="30" rx="5" fill="#fffaf0" {...S} />
            <text x="0" y="48" textAnchor="middle" fontSize="13" fontWeight="800" fill="#c2410c">
              SE ALQUILA
            </text>
          </g>
        </g>
      );
    case "party":
      return (
        <g>
          <path className="ws-bob" d="M0 20 Q160 56 320 20 T640 20" fill="none" stroke="#7c3aed" strokeWidth="2" />
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} className="ws-bob" d={`M${12 + i * 42} ${24 + (i % 2) * 6} l14 0 l-7 16 z`} fill={["#f472b6", "#34d399", "#fbbf24", "#60a5fa"][i % 4]} />
          ))}
          {[60, 580].map((x, i) => (
            <g key={x} className={`ws-bob${i ? " ws-late" : ""}`}>
              <line x1={x} y1="88" x2={x + 4} y2="150" stroke="#999" />
              <ellipse cx={x} cy="70" rx="18" ry="22" fill={i ? "#60a5fa" : "#f472b6"} {...S} />
            </g>
          ))}
          <rect x="0" y="156" width="640" height="24" fill="#c4a3d8" opacity=".6" />
        </g>
      );
    case "shop":
      return (
        <g>
          <path d="M40 40 h220 l-12 26 h-196 z" fill="#ef4444" {...S} />
          <path d="M80 40 l-6 26 M120 40 l-2 26 M160 40 v26 M200 40 l2 26" stroke="#fff" strokeWidth="6" />
          <rect x="52" y="66" width="196" height="90" fill="#fffaf0" {...S} />
          {[70, 110, 150, 190].map((x, i) => (
            <rect key={x} x={x} y={86 + (i % 2) * 8} width="26" height="40" rx="4" fill={["#60a5fa", "#f472b6", "#fbbf24", "#34d399"][i]} {...S} strokeWidth={2} />
          ))}
          <g className="ws-blink" transform="translate(560 70)">
            <rect x="-26" y="-26" width="52" height="52" rx="8" fill="#16a34a" {...S} />
            <path d="M-6 -16 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 v-12 h10 z" fill="#fff" />
          </g>
          <rect x="0" y="156" width="640" height="24" fill="#a3a3a3" />
        </g>
      );
    case "bridge":
      return (
        <g>
          <rect x="0" y="120" width="640" height="10" fill="#64748b" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={i * 56} y="130" width="8" height="50" fill="#94a3b8" />
          ))}
          <g className="ws-train">
            <rect x="0" y="84" width="220" height="36" rx="10" fill="#f59e0b" {...S} />
            {[16, 60, 104, 148, 192].map((x) => (
              <rect key={x} x={x} y="92" width="22" height="14" rx="3" fill="#fffaf0" {...S} strokeWidth={2} />
            ))}
          </g>
          {[0, 1, 2].map((k) => (
            <path key={k} className="ws-wave" style={{ animationDelay: `${k * 0.3}s` }} d={`M${360 + k * 16} ${40 - k * 6} q14 20 0 40`} fill="none" {...S} />
          ))}
        </g>
      );
    default:
      return (
        <g>
          <rect x="0" y="146" width="640" height="34" fill="#a8693a" />
          <rect x="0" y="140" width="640" height="10" fill="#7c4a12" {...S} />
          {[300, 330].map((x, i) => (
            <g key={x}>
              <rect x={x} y="118" width="22" height="22" rx="4" fill="#fff" {...S} strokeWidth={2} />
              <path className={`ws-steam${i ? " ws-late" : ""}`} d={`M${x + 11} 110 q-6 -8 0 -16 q6 -8 0 -16`} fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <g transform="translate(520 30)">
            <rect width="90" height="56" rx="6" fill="#3b2a1f" />
            <text x="45" y="24" textAnchor="middle" fontSize="12" fill="#fde68a" fontWeight="700">
              MENÚ
            </text>
            <path d="M14 36 h40 M14 46 h56" stroke="#fffaf0" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>
      );
  }
}

export default function WideScene({ kind, id, n = 0 }: { kind: WideKind; id: string; n?: number }) {
  const [a, b] = SKY[kind];
  const shirts = ["#3b82f6", "#ef4444", "#10b981", "#8b5cf6", "#f59e0b", "#ec4899"];
  return (
    <svg viewBox="0 0 640 180" className="wide-scene" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`ws-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="640" height="180" fill={`url(#ws-${id})`} />
      {/* clouds drifting across the whole strip */}
      <g className="ws-cloud">
        <path d="M40 40 a14 14 0 0 1 24 -8 a18 18 0 0 1 32 4 a12 12 0 0 1 4 22 h-56 a12 12 0 0 1 -4 -18 z" fill="#fff" opacity=".85" />
      </g>
      <g className="ws-cloud ws-slow">
        <path d="M300 26 a12 12 0 0 1 20 -6 a15 15 0 0 1 26 4 a10 10 0 0 1 4 18 h-46 a10 10 0 0 1 -4 -16 z" fill="#fff" opacity=".7" />
      </g>
      <Back kind={kind} />
      <Person x={240} shirt={shirts[n % shirts.length]!} skin="#f2c9a0" hair="#5b3a29" />
      <Person x={360} shirt={shirts[(n + 2) % shirts.length]!} skin="#c68e5f" hair="#1f2937" flip />
      <g className="ws-bubble">
        <rect x="276" y="44" width="48" height="38" rx="14" fill="#fffaf0" {...S} />
        <path d="M312 80 l10 10 l-2 -12 z" fill="#fffaf0" {...S} />
        <text x="300" y="71" textAnchor="middle" fontSize="20">
          {ICON[kind]}
        </text>
      </g>
      {/* a passer-by walking through */}
      <g className="ws-walk">
        <circle cx="0" cy="124" r="10" fill="#f5d3b3" {...S} strokeWidth={2} />
        <path d="M-12 168 q0 -30 12 -32 q12 2 12 32 z" fill="#64748b" {...S} strokeWidth={2} />
      </g>
    </svg>
  );
}
