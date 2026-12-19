"use client";
/**
 * The stage for Cine (19 Dec): two drawn characters in a drawn street. Everything here is Loop Deck's own drawing.
 * Characters walk on and off, gesture with each line (pointing, waving, thinking, shrugging), blink, and move their
 * mouths while their line is spoken. The camera leans gently towards whoever is talking. All movement is CSS
 * transitions and a few small looping animations (no blur, no per-frame JavaScript), so it stays light in Safari, and
 * prefers-reduced-motion keeps it still.
 */
import type { Film, Look, Pose } from "@/content/films";

export type Actor = { x: number; facing: 1 | -1; pose: Pose; talking: boolean; walking: boolean; walkMs?: number };

/** Arm angles (degrees, local frame, the character facing +x): 0 hangs down, −90 points forward, +90 points back. */
const ARMS: Record<Pose, { front: number; back: number; cls?: string }> = {
  idle: { front: -6, back: 6 },
  wave: { front: -160, back: 8, cls: "fm-wave" },
  "point-ahead": { front: -140, back: 8 },
  "point-left": { front: -95, back: 8 },
  "point-right": { front: -95, back: 8 },
  think: { front: -128, back: 10, cls: "fm-think" },
  shrug: { front: -40, back: 40, cls: "fm-shrug" },
  nod: { front: -10, back: 10, cls: "fm-nod" },
  laugh: { front: -25, back: 25, cls: "fm-laugh" },
};

/** Pointing is about the screen: someone facing left points "left" with their front arm, "right" with their back arm. */
function arms(pose: Pose, facing: 1 | -1) {
  if (pose === "point-left" || pose === "point-right") {
    const screenDir = pose === "point-left" ? -1 : 1;
    return screenDir === facing ? { front: -95, back: 8 } : { front: -8, back: 95 };
  }
  return ARMS[pose];
}

function Hair({ look }: { look: Look }) {
  const c = look.hair;
  if (look.hairStyle === "bob")
    return (
      <g fill={c}>
        <path d="M-26 -150 a26 27 0 0 1 52 -4 l-2 4 q-14 -12 -36 -6 l-4 32 q-10 -6 -10 -26 z" />
        <rect x="-27" y="-152" width="12" height="28" rx="6" />
      </g>
    );
  if (look.hairStyle === "ponytail")
    return (
      <g fill={c}>
        <path d="M-25 -152 a25 26 0 0 1 50 -2 q-14 -10 -34 -6 q-8 4 -16 8 z" />
        <ellipse className="fm-tail" cx="-28" cy="-140" rx="7" ry="16" />
      </g>
    );
  if (look.hairStyle === "curly")
    return (
      <g fill={c}>
        {[-20, -10, 0, 10, 18, -24].map((x, k) => (
          <circle key={k} cx={x} cy={k === 5 ? -150 : -170 + (k % 2) * 3} r="9" />
        ))}
      </g>
    );
  return <path fill={c} d="M-24 -156 a24 22 0 0 1 48 0 q-10 -6 -22 -4 q-14 2 -26 4 z" />;
}

export function Person({ look, a, z }: { look: Look; a: Actor; z?: number }) {
  const arm = arms(a.pose, a.facing);
  const cls = ["fm-person", a.talking ? "talking" : "", a.walking ? "walking" : "", arm.cls ?? ""].join(" ");
  const shade = "rgba(0,0,0,.18)";
  return (
    <g className="fm-mover" style={{ transform: `translate(${a.x}px, 372px)`, transition: `transform ${a.walking ? (a.walkMs ?? 2200) : 0}ms linear`, zIndex: z }}>
      <ellipse rx="44" ry="9" fill="#000" opacity=".22" />
      <g className={cls} style={{ transform: `scale(${a.facing * 1.32}, 1.32)` }}>
        {/* back arm, backpack */}
        <g className="fm-arm back" style={{ transform: `translate(-16px, -116px) rotate(${arm.back}deg)` }}>
          <rect x="-5" y="0" width="10" height="50" rx="5" fill={look.jacket} />
          <rect x="-5" y="0" width="10" height="50" rx="5" fill={shade} />
          <circle cy="52" r="6" fill={look.skin} />
        </g>
        {look.backpack && <rect x="-36" y="-118" width="18" height="46" rx="6" fill="#6d597a" />}
        {/* legs */}
        <g className="fm-leg l">
          <rect x="-12" y="-64" width="10" height="60" rx="4" fill={look.trousers} />
          <ellipse cx="-5" cy="-3" rx="9" ry="4.5" fill="#2b2b2b" />
        </g>
        <g className="fm-leg r">
          <rect x="2" y="-64" width="10" height="60" rx="4" fill={look.trousers} />
          <ellipse cx="9" cy="-3" rx="9" ry="4.5" fill="#2b2b2b" />
        </g>
        {/* body */}
        <rect x="-22" y="-124" width="44" height="66" rx="14" fill={look.jacket} />
        <path d="M-6 -124 l6 14 l6 -14 z" fill="#fff" opacity=".9" />
        {look.backpack && <rect x="-20" y="-122" width="5" height="40" rx="2" fill="#4a3f55" />}
        {/* head */}
        <g className="fm-head">
          <rect x="-6" y="-132" width="12" height="10" fill={look.skin} />
          <circle cy="-152" r="24" fill={look.skin} />
          <Hair look={look} />
          <circle cx="-14" cy="-150" r="5" fill={look.skin} />
          <g className="fm-eyes">
            <ellipse cx="4" cy="-154" rx="2.6" ry="3.4" fill="#1f2937" />
            <ellipse cx="15" cy="-154" rx="2.6" ry="3.4" fill="#1f2937" />
          </g>
          <path d="M0 -162 q4 -3 8 0 M11 -162 q4 -3 8 0" stroke={look.hair} strokeWidth="2" fill="none" strokeLinecap="round" />
          {look.glasses && (
            <g stroke="#1f2937" strokeWidth="1.6" fill="none">
              <circle cx="4" cy="-154" r="6" />
              <circle cx="15" cy="-154" r="6" />
              <path d="M10 -154 h-1" />
            </g>
          )}
          {look.beard && <path d="M-6 -142 q14 20 30 0 l0 6 q-16 18 -30 0 z" fill={look.hair} opacity=".85" />}
          <ellipse className="fm-mouth" cx="11" cy="-140" rx="5" ry="2" fill="#7f1d1d" />
          <circle cx="20" cy="-144" r="3.5" fill="#f472b6" opacity=".25" />
        </g>
        {/* front arm */}
        <g className="fm-arm front" style={{ transform: `translate(16px, -116px) rotate(${arm.front}deg)` }}>
          <rect x="-5" y="0" width="10" height="50" rx="5" fill={look.jacket} />
          <circle cy="52" r="6" fill={look.skin} />
        </g>
      </g>
    </g>
  );
}

function OldTown() {
  const houses = [
    { x: 0, w: 170, wall: "#f1dcb2", roof: "#b5482f" },
    { x: 170, w: 150, wall: "#e9c98f", roof: "#c8553d" },
    { x: 320, w: 170, wall: "#f6e7c8", roof: "#a94a33" },
    { x: 490, w: 160, wall: "#e7bfa0", roof: "#c96442" },
    { x: 650, w: 150, wall: "#f0d9a8", roof: "#b5482f" },
  ];
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-old" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fb2d6" />
          <stop offset="1" stopColor="#ffd9a8" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-old)" />
      <g className="fm-cloud">
        <ellipse cx="120" cy="40" rx="46" ry="12" fill="#fff" opacity=".8" />
        <ellipse cx="520" cy="28" rx="60" ry="13" fill="#fff" opacity=".7" />
      </g>
      {/* the cathedral, far off down the street */}
      <g fill="#d6c19a" transform="translate(0 40)">
        <rect x="70" y="70" width="140" height="80" />
        <rect x="80" y="30" width="26" height="60" />
        <rect x="174" y="30" width="26" height="60" />
        <path d="M78 30 l15 -46 l15 46 z M172 30 l15 -46 l15 46 z" fill="#8fa2b4" />
        <circle cx="140" cy="100" r="12" fill="#9cc3e6" stroke="#b39a6e" strokeWidth="3" />
      </g>
      {houses.map((h, k) => (
        <g key={k}>
          <rect x={h.x} y="110" width={h.w} height="220" fill={h.wall} />
          <rect x={h.x - 4} y="98" width={h.w + 8} height="16" fill={h.roof} />
          <path d={`M${h.x - 4} 114 ${Array.from({ length: Math.floor(h.w / 16) + 1 }, (_, i) => `q8 6 16 0`).join(" ")}`} stroke="#8c3a22" strokeWidth="1.5" fill="none" opacity=".5" />
          {[0, 1].map((r) =>
            Array.from({ length: Math.floor((h.w - 30) / 48) + 1 }, (_, c) => {
              const wx = h.x + 22 + c * 48;
              const wy = 140 + r * 70;
              return (
                <g key={`${r}-${c}`}>
                  <rect x={wx} y={wy} width="22" height="34" fill="#4b6a88" />
                  <rect x={wx - 8} y={wy} width="7" height="34" fill="#3f7a52" />
                  <rect x={wx + 23} y={wy} width="7" height="34" fill="#3f7a52" />
                  {r === 0 && <rect x={wx - 10} y={wy + 34} width="42" height="4" fill="#2f2f2f" />}
                  {r === 0 && <path d={`M${wx - 10} ${wy + 38} v10 M${wx + 32} ${wy + 38} v10 M${wx - 10} ${wy + 48} h42`} stroke="#2f2f2f" strokeWidth="1.5" />}
                </g>
              );
            }),
          )}
          <rect x={h.x + h.w / 2 - 16} y="276" width="32" height="54" rx="14" fill="#6b4226" />
        </g>
      ))}
      {/* a street sign, the café */}
      <g>
        <rect x="200" y="250" width="86" height="22" rx="3" fill="#fff" stroke="#1d4e89" strokeWidth="3" />
        <text x="243" y="266" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1d4e89">
          Calle Mayor
        </text>
      </g>
      <g>
        {Array.from({ length: 8 }, (_, k) => (
          <path key={k} d={`M${500 + k * 18} 256 h18 l-2 20 h-14 z`} fill={k % 2 ? "#fff" : "#c0392b"} />
        ))}
        <text x="572" y="248" textAnchor="middle" fontSize="15" fontWeight="900" fill="#7a2e1d">
          Café
        </text>
        {[600, 700].map((tx) => (
          <g key={tx}>
            <rect x={tx - 2} y="330" width="4" height="26" fill="#444" />
            <ellipse cx={tx} cy="330" rx="18" ry="4" fill="#666" />
            <rect x={tx + 18} y="336" width="12" height="20" rx="2" fill="#8a5a3c" />
          </g>
        ))}
      </g>
      {/* lamp */}
      <g>
        <rect x="268" y="200" width="5" height="160" fill="#2f2f2f" />
        <path d="M262 200 h17 l-4 -18 h-9 z" fill="#2f2f2f" />
        <circle cx="270" cy="192" r="5" fill="#ffd166" />
      </g>
      {/* pavement and cobbles */}
      <rect y="330" width="800" height="90" fill="#cfc2a4" />
      <rect y="330" width="800" height="5" fill="#b3a585" />
      {Array.from({ length: 4 }, (_, r) => (
        <path key={r} d={`M0 ${350 + r * 18} H800`} stroke="#b9ab8b" strokeWidth="1.2" strokeDasharray="14 6" strokeDashoffset={r * 7} />
      ))}
    </g>
  );
}

function London() {
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-ldn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c4dc" />
          <stop offset="1" stopColor="#e6ecf2" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-ldn)" />
      <g className="fm-cloud">
        <ellipse cx="200" cy="40" rx="70" ry="16" fill="#fff" opacity=".85" />
        <ellipse cx="620" cy="56" rx="54" ry="13" fill="#fff" opacity=".75" />
      </g>
      {/* a terrace of brick houses */}
      {Array.from({ length: 5 }, (_, k) => {
        const x = k * 160;
        const brick = ["#a3523a", "#9a4b34", "#b0603f", "#a3523a", "#954631"][k]!;
        return (
          <g key={k}>
            <rect x={x} y="96" width="160" height="210" fill={brick} />
            <rect x={x} y="86" width="160" height="14" fill="#5b4a44" />
            <rect x={x + 120} y="60" width="22" height="30" fill={brick} />
            {Array.from({ length: 6 }, (_, r) => (
              <path key={r} d={`M${x} ${110 + r * 32} h160`} stroke="#00000018" strokeWidth="1" />
            ))}
            {[0, 1].map((r) => (
              <g key={r}>
                {[30, 96].map((wx) => (
                  <g key={wx}>
                    <rect x={x + wx - 3} y={124 + r * 74 - 3} width="40" height="54" fill="#f5f5f0" />
                    <rect x={x + wx} y={124 + r * 74} width="34" height="48" fill="#5d7b97" />
                    <path d={`M${x + wx} ${148 + r * 74} h34 M${x + wx + 17} ${124 + r * 74} v48`} stroke="#f5f5f0" strokeWidth="2.5" />
                  </g>
                ))}
              </g>
            ))}
            <rect x={x + 66} y="250" width="28" height="56" fill={["#1f2937", "#1d4e89", "#14532d", "#7f1d1d", "#1f2937"][k]} />
            <circle cx={x + 88} cy="280" r="2" fill="#e9c46a" />
            <path d={`M${x} 300 h160`} stroke="#111" strokeWidth="2" />
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M${x + 5 + i * 10} 300 v-20`} stroke="#111" strokeWidth="1.5" />
            ))}
          </g>
        );
      })}
      <g>
        <rect x="560" y="234" width="104" height="24" rx="3" fill="#fff" stroke="#111" strokeWidth="2" />
        <text x="612" y="251" textAnchor="middle" fontSize="13" fontWeight="800" fill="#111">
          CHURCH ROAD
        </text>
      </g>
      {/* the road, and a red double-decker going by now and then */}
      <rect y="306" width="800" height="30" fill="#5b6270" />
      <g className="fm-bus">
        <rect x="0" y="214" width="150" height="96" rx="10" fill="#d62828" />
        <rect x="8" y="226" width="134" height="26" rx="4" fill="#cfe3f3" />
        <rect x="8" y="264" width="134" height="24" rx="4" fill="#cfe3f3" />
        <circle cx="30" cy="312" r="11" fill="#222" />
        <circle cx="120" cy="312" r="11" fill="#222" />
      </g>
      {/* postbox */}
      <g>
        <rect x="716" y="300" width="30" height="58" rx="4" fill="#c1121f" />
        <rect x="712" y="290" width="38" height="14" rx="7" fill="#c1121f" />
        <rect x="722" y="312" width="18" height="3" fill="#111" />
      </g>
      <rect y="336" width="800" height="84" fill="#c9c9c4" />
      {Array.from({ length: 10 }, (_, k) => (
        <path key={k} d={`M${k * 80} 336 v84`} stroke="#b3b3ad" strokeWidth="1.2" />
      ))}
    </g>
  );
}

export default function FilmStage({ film, local, visitor, speaker }: { film: Film; local: Actor; visitor: Actor; speaker: "local" | "visitor" | null }) {
  // The camera leans a little towards whoever is speaking.
  const focus = speaker === "local" ? local.x : speaker === "visitor" ? visitor.x : 400;
  const zoom = speaker ? 1.06 : 1;
  const dx = speaker ? (400 - focus) * 0.12 : 0;
  return (
    <svg viewBox="0 0 800 420" className="film-stage" role="img" aria-label={film.title}>
      <g className="fm-camera" style={{ transform: `translate(${dx}px, ${speaker ? -10 : 0}px) scale(${zoom})`, transformOrigin: "400px 300px" }}>
        {film.set === "oldtown" ? <OldTown /> : <London />}
        <Person look={film.cast.visitor} a={visitor} />
        <Person look={film.cast.local} a={local} />
      </g>
    </svg>
  );
}
