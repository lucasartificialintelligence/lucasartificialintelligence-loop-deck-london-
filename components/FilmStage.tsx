"use client";
/**
 * The stage for Cine (19 Dec): two drawn characters in a drawn place (since 20 Dec, a different place for every film). Everything here is Loop Deck's own drawing.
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
      <g className={cls} style={{ transform: `scale(${a.facing * 1.32 * (look.height ?? 1)}, ${1.32 * (look.height ?? 1)})` }}>
        {/* back arm, backpack */}
        <g className="fm-arm back" style={{ transform: `translate(-16px, -116px) rotate(${arm.back}deg)` }}>
          <rect x="-5" y="0" width="10" height="50" rx="5" fill={look.jacket} />
          <rect x="-5" y="0" width="10" height="50" rx="5" fill={shade} />
          <circle cy="52" r="6" fill={look.skin} />
        </g>
        {look.backpack && <rect x="-36" y="-118" width="18" height="46" rx="6" fill="#6d597a" />}
        {/* legs (under a skirt, if it's a skirt) */}
        <g className="fm-leg l">
          <rect x="-12" y="-64" width="10" height="60" rx="4" fill={look.trousers} />
          <ellipse cx="-5" cy="-3" rx="9" ry="4.5" fill="#2b2b2b" />
        </g>
        <g className="fm-leg r">
          <rect x="2" y="-64" width="10" height="60" rx="4" fill={look.trousers} />
          <ellipse cx="9" cy="-3" rx="9" ry="4.5" fill="#2b2b2b" />
        </g>
        {look.outfit === "skirt" && <path d="M-22 -66 h44 l8 34 h-60 z" fill={look.trousers} />}
        {/* body: a long coat reaches the knees */}
        <rect x="-22" y="-124" width="44" height={look.outfit === "coat" ? 92 : 66} rx="14" fill={look.jacket} />
        {look.outfit === "coat" && <path d="M0 -112 v78" stroke="rgba(0,0,0,.25)" strokeWidth="2" />}
        <path d="M-6 -124 l6 14 l6 -14 z" fill="#fff" opacity=".9" />
        {look.backpack && <rect x="-20" y="-122" width="5" height="40" rx="2" fill="#4a3f55" />}
        {/* head */}
        <g className="fm-head">
          <rect x="-6" y="-132" width="12" height="10" fill={look.skin} />
          <circle cy="-152" r="24" fill={look.skin} />
          <Hair look={look} />
          {look.hat === "cap" && <path d="M-25 -160 a25 20 0 0 1 50 0 z M18 -162 h22 v5 h-22 z" fill={look.hatColour ?? "#1d3557"} />}
          {look.hat === "beanie" && (
            <g fill={look.hatColour ?? "#d62828"}>
              <path d="M-26 -156 a26 26 0 0 1 52 0 z" />
              <rect x="-27" y="-160" width="54" height="8" rx="4" opacity=".8" />
              <circle cy="-182" r="6" />
            </g>
          )}
          {look.hat === "sunhat" && (
            <g fill={look.hatColour ?? "#e9c46a"}>
              <ellipse cy="-160" rx="40" ry="7" />
              <path d="M-20 -160 a20 18 0 0 1 40 0 z" />
            </g>
          )}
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
        {look.outfit === "apron" && (
          <g>
            <rect x="-18" y="-104" width="36" height="62" rx="6" fill={look.apron ?? "#f1faee"} />
            <rect x="-10" y="-80" width="20" height="12" rx="2" fill="rgba(0,0,0,.12)" />
          </g>
        )}
        {look.outfit === "uniform" && (
          <g>
            <path d="M-6 -124 l6 30 l6 -30" fill="none" stroke="#c9a227" strokeWidth="2" />
            <rect x="8" y="-110" width="10" height="5" rx="1" fill="#c9a227" />
          </g>
        )}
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

/* ---------- 20 Dec (the owner: "they all have the same scene… there needs to be variety"): a place of its own for
   every film, each at its own time of day, with a counter, desk or stall in front of whoever works there. ---------- */

export type Lang = "es" | "en";

function Cafe({ lang }: { lang: Lang }) {
  const menu = lang === "es" ? ["Café con leche 1,60", "Tostada con tomate 1,90", "Cruasán 1,50", "Zumo de naranja 2,50"] : ["Latte 3.20", "Toast 2.80", "Croissant 2.50", "Orange juice 2.90"];
  return (
    <g>
      <rect width="800" height="420" fill="#f3e3c7" />
      {/* tiles on the lower wall */}
      {Array.from({ length: 34 }, (_, k) => (
        <rect key={k} x={k * 24} y="200" width="23" height="23" fill={k % 2 ? "#2a9d8f" : "#e9f5f2"} opacity=".55" />
      ))}
      <rect y="224" width="800" height="76" fill="#e7d2ad" />
      {/* the window on to the street, people going by */}
      <rect x="30" y="40" width="200" height="150" rx="6" fill="#bfe1f6" stroke="#6b4226" strokeWidth="8" />
      <rect x="34" y="140" width="192" height="46" fill="#d7c6a4" />
      <g className="fm-passer">
        <circle cx="0" cy="118" r="9" fill="#5b4636" />
        <rect x="-8" y="127" width="16" height="26" rx="6" fill="#c0392b" />
      </g>
      <path d="M130 40 v150 M30 115 h200" stroke="#6b4226" strokeWidth="5" />
      {/* the menu board */}
      <g>
        <rect x="270" y="40" width="200" height="140" rx="6" fill="#263238" stroke="#8a5a3c" strokeWidth="6" />
        <text x="370" y="66" textAnchor="middle" fontSize="17" fontWeight="900" fill="#ffd166" lang={lang}>
          {lang === "es" ? "Desayunos" : "Breakfast"}
        </text>
        {menu.map((m, k) => (
          <text key={m} x="286" y={92 + k * 22} fontSize="12.5" fill="#f1f5f9" lang={lang}>
            {m}
          </text>
        ))}
      </g>
      {/* the coffee machine and shelves of cups behind the counter */}
      <rect x="520" y="70" width="230" height="8" fill="#8a5a3c" />
      <rect x="520" y="130" width="230" height="8" fill="#8a5a3c" />
      {Array.from({ length: 8 }, (_, k) => (
        <path key={k} d={`M${532 + k * 28} 70 l3 -18 h14 l3 18 z`} fill={k % 3 ? "#fff" : "#e76f51"} />
      ))}
      {Array.from({ length: 6 }, (_, k) => (
        <rect key={k} x={536 + k * 36} y="104" width="22" height="26" rx="3" fill={["#6a994e", "#bc4749", "#f2cc8f"][k % 3]} />
      ))}
      <g>
        <rect x="590" y="176" width="120" height="70" rx="8" fill="#9aa5b1" />
        <rect x="600" y="186" width="100" height="18" rx="4" fill="#cfd8dc" />
        <circle cx="620" cy="226" r="6" fill="#263238" />
        <circle cx="680" cy="226" r="6" fill="#263238" />
        <path className="fm-steam" d="M650 170 q-8 -12 0 -24 q8 -12 0 -24" stroke="#fff" strokeWidth="4" fill="none" opacity=".7" />
      </g>
      {/* hanging lamps */}
      {[120, 380, 640].map((x) => (
        <g key={x}>
          <path d={`M${x} 0 v26`} stroke="#333" strokeWidth="2" />
          <path d={`M${x - 18} 40 q18 -24 36 0 z`} fill="#2f3e46" />
          <ellipse cx={x} cy="44" rx="40" ry="8" fill="#ffe8a3" opacity=".35" />
        </g>
      ))}
      {/* wooden floor */}
      <rect y="300" width="800" height="120" fill="#b07a4f" />
      {Array.from({ length: 6 }, (_, r) => (
        <path key={r} d={`M0 ${312 + r * 18} H800`} stroke="#94633c" strokeWidth="1.5" />
      ))}
      {/* a table and chair for Ben / Sofía, on the left */}
      <g>
        <rect x="120" y="300" width="6" height="60" fill="#333" />
        <ellipse cx="123" cy="300" rx="44" ry="8" fill="#5b4636" />
        <rect x="104" y="286" width="12" height="12" rx="2" fill="#fff" />
        <rect x="60" y="318" width="34" height="6" fill="#6b4226" />
        <rect x="60" y="270" width="6" height="90" fill="#6b4226" />
      </g>
    </g>
  );
}

function CafeFront() {
  return (
    <g>
      <rect x="400" y="292" width="320" height="90" rx="6" fill="#6b4226" />
      <rect x="392" y="284" width="336" height="14" rx="4" fill="#3e2a1c" />
      {Array.from({ length: 5 }, (_, k) => (
        <rect key={k} x={414 + k * 62} y="306" width="48" height="62" rx="4" fill="#5a3820" />
      ))}
      <rect x="440" y="262" width="54" height="22" rx="4" fill="#fff" opacity=".9" />
      <path d="M452 262 v-14 h30 v14" fill="none" stroke="#bbb" strokeWidth="2" />
      <circle cx="660" cy="276" r="9" fill="#d4a373" />
    </g>
  );
}

function Market({ lang }: { lang: Lang }) {
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-mkt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd6a5" />
          <stop offset="1" stopColor="#fff1d6" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-mkt)" />
      {/* the old market hall behind, iron and glass */}
      <rect x="40" y="60" width="720" height="200" fill="#d8e2dc" />
      <path d="M40 60 q360 -70 720 0" fill="#9cb8b0" />
      {Array.from({ length: 9 }, (_, k) => (
        <path key={k} d={`M${40 + k * 90} 60 v200`} stroke="#3d5a50" strokeWidth="5" />
      ))}
      <path d="M40 140 h720" stroke="#3d5a50" strokeWidth="3" />
      {/* bunting */}
      <path d="M0 40 q200 30 400 0 q200 30 400 0" stroke="#555" strokeWidth="1.5" fill="none" />
      {Array.from({ length: 16 }, (_, k) => {
        const x = 12 + k * 50;
        const y = 40 + Math.sin((x / 400) * Math.PI) * 14;
        return <path key={k} d={`M${x} ${y} l12 0 l-6 16 z`} fill={["#e63946", "#ffb703", "#2a9d8f", "#8338ec"][k % 4]} />;
      })}
      {/* other stalls in the background */}
      {[60, 230].map((x, k) => (
        <g key={x}>
          {Array.from({ length: 6 }, (_, s) => (
            <path key={s} d={`M${x + s * 24} 170 h24 l-3 28 h-18 z`} fill={s % 2 ? "#fff" : k ? "#2a9d8f" : "#e76f51"} />
          ))}
          <rect x={x + 4} y="198" width="136" height="60" fill="#8a5a3c" />
          {Array.from({ length: 10 }, (_, f) => (
            <circle key={f} cx={x + 16 + f * 12} cy="208" r="6" fill={k ? "#80b918" : "#ffb703"} />
          ))}
        </g>
      ))}
      <rect y="300" width="800" height="120" fill="#c9b79c" />
      {Array.from({ length: 12 }, (_, k) => (
        <path key={k} d={`M${k * 70} 300 l-30 120`} stroke="#b5a285" strokeWidth="1.5" />
      ))}
      {/* our stall's awning */}
      {Array.from({ length: 12 }, (_, s) => (
        <path key={s} d={`M${410 + s * 26} 120 h26 l-3 34 h-20 z`} fill={s % 2 ? "#fff" : "#d62828"} />
      ))}
      <rect x="412" y="150" width="6" height="150" fill="#555" />
      <rect x="716" y="150" width="6" height="150" fill="#555" />
      <rect x="470" y="100" width="190" height="24" rx="4" fill="#fff" stroke="#d62828" strokeWidth="2" />
      <text x="565" y="117" textAnchor="middle" fontSize="13" fontWeight="900" fill="#d62828" lang={lang}>
        {lang === "es" ? "Frutas y Verduras" : "Fruit & Veg"}
      </text>
    </g>
  );
}

function MarketFront({ lang }: { lang: Lang }) {
  const crates = [
    { c: "#e63946", tag: lang === "es" ? "Fresas 4 €/kg" : "Strawberries £4/kg" },
    { c: "#f4a261", tag: lang === "es" ? "Melocotones" : "Peaches" },
    { c: "#ffb703", tag: lang === "es" ? "Limones" : "Lemons" },
    { c: "#80b918", tag: lang === "es" ? "Manzanas" : "Apples" },
  ];
  return (
    <g>
      <rect x="404" y="300" width="330" height="80" fill="#8a5a3c" />
      {crates.map((k, n) => (
        <g key={n}>
          <rect x={412 + n * 80} y="278" width="74" height="26" fill="#c08552" stroke="#6b4226" strokeWidth="2" />
          {Array.from({ length: 6 }, (_, f) => (
            <circle key={f} cx={420 + n * 80 + f * 12} cy={276 - (f % 2) * 4} r="6.5" fill={k.c} />
          ))}
          <rect x={416 + n * 80} y="322" width="66" height="22" rx="3" fill="#fff" />
          <text x={449 + n * 80} y="337" textAnchor="middle" fontSize={k.tag.length > 12 ? 7.5 : 9} fontWeight="800" fill="#333" lang={lang}>
            {k.tag}
          </text>
        </g>
      ))}
    </g>
  );
}

function Plaza() {
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-plz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a86ff" />
          <stop offset="1" stopColor="#bde0fe" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-plz)" />
      <circle cx="700" cy="60" r="30" fill="#ffe066" />
      {/* the cathedral, big, filling the back of the square */}
      <g fill="#e9d8a6">
        <rect x="250" y="110" width="300" height="200" />
        <rect x="230" y="40" width="70" height="270" />
        <rect x="500" y="40" width="70" height="270" />
        <path d="M230 40 l35 -60 l35 60 z M500 40 l35 -60 l35 60 z" fill="#c9a66b" />
        <path d="M250 110 l150 -70 l150 70 z" fill="#d4b483" />
        <circle cx="400" cy="160" r="30" fill="#9cc3e6" stroke="#b39a6e" strokeWidth="6" />
        <path d="M360 310 v-70 a40 40 0 0 1 80 0 v70 z" fill="#6b4226" />
        {[250, 520].map((x) => (
          <rect key={x} x={x} y="90" width="30" height="50" rx="15" fill="#7a8b99" />
        ))}
      </g>
      {/* arcades on either side */}
      {[0, 590].map((x) => (
        <g key={x}>
          <rect x={x} y="120" width="210" height="190" fill="#e8a87c" />
          {Array.from({ length: 4 }, (_, k) => (
            <path key={k} d={`M${x + 10 + k * 50} 310 v-60 a20 20 0 0 1 40 0 v60 z`} fill="#7c4d32" />
          ))}
          {Array.from({ length: 4 }, (_, k) => (
            <rect key={k} x={x + 20 + k * 50} y="150" width="20" height="40" fill="#4b6a88" />
          ))}
        </g>
      ))}
      {/* paving in a pattern */}
      <rect y="310" width="800" height="110" fill="#e3d5b8" />
      {Array.from({ length: 10 }, (_, k) => (
        <path key={k} d={`M400 310 L${-400 + k * 180} 420`} stroke="#cdbb97" strokeWidth="2" />
      ))}
      {/* the fountain */}
      <g>
        <ellipse cx="400" cy="330" rx="90" ry="16" fill="#9aa5b1" />
        <ellipse cx="400" cy="326" rx="78" ry="11" fill="#7cc6fe" />
        <rect x="394" y="270" width="12" height="56" fill="#9aa5b1" />
        <path className="fm-spray" d="M400 270 q-30 -30 -50 50 M400 270 q30 -30 50 50" stroke="#bde0fe" strokeWidth="4" fill="none" />
      </g>
      {/* orange trees in pots */}
      {[90, 710].map((x) => (
        <g key={x}>
          <rect x={x - 14} y="320" width="28" height="30" fill="#bc6c25" />
          <rect x={x - 3} y="270" width="6" height="52" fill="#6b4226" />
          <circle cx={x} cy="258" r="32" fill="#2d6a4f" />
          {[-14, 6, 14, -4].map((d, k) => (
            <circle key={k} cx={x + d} cy={246 + k * 8} r="4" fill="#f77f00" />
          ))}
        </g>
      ))}
      {/* pigeons */}
      {[260, 560, 600].map((x, k) => (
        <g key={x} className="fm-peck" style={{ animationDelay: `${k * 0.7}s` }}>
          <ellipse cx={x} cy="392" rx="9" ry="6" fill="#8d99ae" />
          <circle cx={x + 8} cy="386" r="4" fill="#6c757d" />
        </g>
      ))}
    </g>
  );
}

function Riverside() {
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-riv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ecae6" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-riv)" />
      <g className="fm-cloud">
        <ellipse cx="160" cy="50" rx="60" ry="14" fill="#fff" opacity=".85" />
        <ellipse cx="600" cy="36" rx="70" ry="15" fill="#fff" opacity=".8" />
      </g>
      {/* the skyline over the water */}
      {[
        [20, 120, 60],
        [90, 150, 40],
        [140, 100, 70],
        [600, 130, 50],
        [660, 90, 80],
        [745, 140, 55],
      ].map(([x, y, w], k) => (
        <rect key={k} x={x} y={y} width={w} height={220 - y!} fill={k % 2 ? "#a3b1c2" : "#8d9db6"} />
      ))}
      {/* a bridge: two stone towers, cables and the deck */}
      <g>
        <rect x="200" y="186" width="400" height="16" fill="#6c757d" />
        {[270, 530].map((x) => (
          <g key={x}>
            <rect x={x - 18} y="80" width="36" height="140" fill="#b8a07e" />
            <path d={`M${x - 18} 80 l18 -26 l18 26 z`} fill="#7a8b99" />
            <rect x={x - 8} y="110" width="16" height="30" rx="8" fill="#5c677d" />
          </g>
        ))}
        <path d="M200 186 Q235 110 270 86 Q400 180 530 86 Q565 110 600 186" stroke="#495057" strokeWidth="3" fill="none" />
        {Array.from({ length: 11 }, (_, k) => (
          <path key={k} d={`M${290 + k * 22} ${186} v-${Math.max(4, 60 - Math.abs(k - 5) * 11)}`} stroke="#495057" strokeWidth="1.2" />
        ))}
      </g>
      {/* the river, with a boat going by */}
      <rect y="220" width="800" height="70" fill="#457b9d" />
      {Array.from({ length: 6 }, (_, k) => (
        <path key={k} d={`M${k * 140} ${236 + (k % 3) * 16} q20 -5 40 0`} stroke="#a8dadc" strokeWidth="2" fill="none" />
      ))}
      <g className="fm-boat">
        <path d="M0 262 h120 l-14 18 h-92 z" fill="#f1faee" />
        <rect x="20" y="244" width="70" height="18" rx="3" fill="#e63946" />
        <rect x="28" y="248" width="54" height="8" fill="#cfe3f3" />
      </g>
      {/* the riverside walk and its railing */}
      <rect y="290" width="800" height="130" fill="#d6ccc2" />
      <path d="M0 296 H800" stroke="#2b2d42" strokeWidth="4" />
      {Array.from({ length: 21 }, (_, k) => (
        <path key={k} d={`M${k * 40} 296 v-30`} stroke="#2b2d42" strokeWidth="3" />
      ))}
      <path d="M0 266 H800" stroke="#2b2d42" strokeWidth="4" />
      {[110, 690].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="150" width="6" height="150" fill="#1b263b" />
          <circle cx={x} cy="146" r="10" fill="#ffd166" stroke="#1b263b" strokeWidth="3" />
        </g>
      ))}
      {/* trees along the walk */}
      {[20, 780].map((x) => (
        <g key={x}>
          <rect x={x - 5} y="230" width="10" height="80" fill="#6b4226" />
          <circle cx={x} cy="210" r="40" fill="#52796f" />
        </g>
      ))}
    </g>
  );
}

function Park({ lang }: { lang: Lang }) {
  return (
    <g>
      <defs>
        <linearGradient id="fm-sky-park" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e548e" />
          <stop offset=".55" stopColor="#e07a5f" />
          <stop offset="1" stopColor="#f2cc8f" />
        </linearGradient>
      </defs>
      <rect width="800" height="420" fill="url(#fm-sky-park)" />
      <circle cx="610" cy="200" r="46" fill="#ffd166" opacity=".9" />
      {/* birds going home */}
      {[
        [150, 70],
        [180, 86],
        [210, 66],
      ].map(([x, y], k) => (
        <path key={k} className="fm-bird" d={`M${x} ${y} q8 -8 16 0 q8 -8 16 0`} stroke="#2b2d42" strokeWidth="2.5" fill="none" />
      ))}
      {/* hills and trees */}
      <path d="M0 250 Q200 180 400 240 T800 220 V420 H0 Z" fill="#6a994e" />
      <path d="M0 290 Q260 250 520 290 T800 280 V420 H0 Z" fill="#7fb069" />
      {[60, 180, 700].map((x, k) => (
        <g key={x}>
          <rect x={x - 7} y={210 - k * 6} width="14" height="80" fill="#5b3a29" />
          <circle cx={x} cy={190 - k * 6} r="46" fill="#386641" />
          <circle cx={x - 26} cy={210 - k * 6} r="30" fill="#40754a" />
        </g>
      ))}
      {/* the pond with ducks */}
      <ellipse cx="560" cy="305" rx="130" ry="22" fill="#4f8fbf" />
      {[520, 580].map((x, k) => (
        <g key={x} className="fm-duck" style={{ animationDelay: `${k * 1.3}s` }}>
          <ellipse cx={x} cy="302" rx="10" ry="6" fill="#fff" />
          <circle cx={x + 8} cy="295" r="4.5" fill="#fff" />
          <path d={`M${x + 12} 295 l5 1 l-5 2 z`} fill="#f77f00" />
        </g>
      ))}
      {/* a path, a bench and flowers */}
      <path d="M0 380 Q400 330 800 380 V420 H0 Z" fill="#e9d8a6" />
      <g>
        <rect x="200" y="320" width="110" height="8" fill="#7f5539" />
        <rect x="200" y="300" width="110" height="8" fill="#7f5539" />
        <path d="M206 328 v24 M304 328 v24" stroke="#333" strokeWidth="4" />
      </g>
      {Array.from({ length: 14 }, (_, k) => (
        <circle key={k} cx={20 + k * 56} cy={396 + (k % 2) * 8} r="4" fill={["#ff006e", "#ffbe0b", "#fff"][k % 3]} />
      ))}
      <g>
        <rect x="720" y="300" width="6" height="60" fill="#333" />
        <rect x="684" y="290" width="80" height="22" rx="3" fill="#2d6a4f" />
        <text x="724" y="305" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" lang={lang}>
          {lang === "es" ? "Parque del Río" : "Riverside Park"}
        </text>
      </g>
    </g>
  );
}

function Hotel({ lang }: { lang: Lang }) {
  return (
    <g>
      <rect width="800" height="420" fill="#3d2c4e" />
      {/* the big window: the town at night */}
      <rect x="440" y="30" width="330" height="200" fill="#14213d" stroke="#c9a227" strokeWidth="6" />
      <circle cx="720" cy="70" r="18" fill="#f8f4e3" />
      {[
        [460, 120, 50],
        [520, 90, 40],
        [570, 140, 60],
        [640, 110, 45],
        [700, 150, 60],
      ].map(([x, y, w], k) => (
        <g key={k}>
          <rect x={x} y={y} width={w} height={230 - y!} fill="#22314f" />
          {Array.from({ length: 6 }, (_, n) => (
            <rect key={n} className={n % 3 === k % 3 ? "fm-lit" : ""} x={x! + 6 + (n % 2) * 18} y={y! + 10 + Math.floor(n / 2) * 22} width="9" height="11" fill="#ffd166" opacity={n % 2 ? 0.9 : 0.35} />
          ))}
        </g>
      ))}
      <path d="M605 30 v200" stroke="#c9a227" strokeWidth="4" />
      {/* the key rack, the clock, a plant and a warm lamp */}
      <g>
        <rect x="60" y="60" width="180" height="120" rx="4" fill="#5c3d2e" />
        {Array.from({ length: 12 }, (_, k) => (
          <g key={k}>
            <rect x={70 + (k % 6) * 28} y={70 + Math.floor(k / 6) * 52} width="24" height="44" fill="#3e2a1c" />
            <path d={`M${82 + (k % 6) * 28} ${80 + Math.floor(k / 6) * 52} v16`} stroke="#c9a227" strokeWidth="3" />
          </g>
        ))}
      </g>
      <g>
        <circle cx="330" cy="80" r="30" fill="#fff" stroke="#c9a227" strokeWidth="5" />
        <path d="M330 80 v-20 M330 80 l14 6" stroke="#222" strokeWidth="3" strokeLinecap="round" />
      </g>
      <rect y="250" width="800" height="170" fill="#7b2d26" />
      {Array.from({ length: 9 }, (_, k) => (
        <path key={k} d={`M${k * 100} 250 l60 170`} stroke="#6a241e" strokeWidth="3" />
      ))}
      <g>
        <rect x="720" y="250" width="40" height="60" fill="#bc6c25" />
        {[-20, 0, 20].map((d) => (
          <ellipse key={d} cx={740 + d} cy="236" rx="12" ry="30" fill="#2d6a4f" transform={`rotate(${d} ${740 + d} 250)`} />
        ))}
      </g>
      <ellipse cx="300" cy="200" rx="160" ry="60" fill="#ffd166" opacity=".08" />
      <rect x="250" y="20" width="110" height="26" rx="4" fill="#c9a227" />
      <text x="305" y="38" textAnchor="middle" fontSize="14" fontWeight="900" fill="#3d2c4e" lang={lang}>
        {lang === "es" ? "Recepción" : "Reception"}
      </text>
    </g>
  );
}

function HotelFront() {
  return (
    <g>
      <rect x="150" y="288" width="300" height="94" rx="6" fill="#5c3d2e" />
      <rect x="142" y="278" width="316" height="14" rx="4" fill="#c9a227" />
      <path d="M170 300 h260 M170 360 h260" stroke="#c9a227" strokeWidth="2" opacity=".6" />
      <g>
        <ellipse cx="400" cy="276" rx="14" ry="4" fill="#9aa5b1" />
        <path d="M388 276 a12 12 0 0 1 24 0 z" fill="#c9a227" />
        <circle cx="400" cy="262" r="2.5" fill="#c9a227" />
      </g>
      <rect x="200" y="262" width="40" height="16" rx="2" fill="#f1faee" />
      <g>
        <rect x="270" y="244" width="6" height="34" fill="#333" />
        <path d="M256 244 h34 l-8 -22 h-18 z" fill="#e9c46a" />
      </g>
    </g>
  );
}

/** 20 Dec, for the storybooks: a small drawn dog with a red collar. Tap and it jumps. */
export function Dog({ x, facing = 1, jump = false, sleepy = false }: { x: number; facing?: 1 | -1; jump?: boolean; sleepy?: boolean }) {
  return (
    <g className="fm-mover" style={{ transform: `translate(${x}px, 372px)`, transition: "transform 1.6s ease" }}>
      <ellipse rx="40" ry="7" fill="#000" opacity=".2" />
      {/* the jump goes on its own group: an animation on the flipped group would undo the flip */}
      <g className={jump ? "fm-dogjump" : ""}>
      <g className={`fm-dog${sleepy ? " sleepy" : ""}`} style={{ transform: `scale(${facing * 1.3}, 1.3)` }}>
        <path className="fm-dogtail" d="M-26 -34 q-16 -10 -12 -30" stroke="#c68a5c" strokeWidth="7" fill="none" strokeLinecap="round" />
        {[-20, -8, 10, 22].map((lx) => (
          <rect key={lx} x={lx - 3} y="-22" width="7" height="22" rx="3" fill="#b5764a" />
        ))}
        <ellipse cx="0" cy="-30" rx="32" ry="17" fill="#c68a5c" />
        <ellipse cx="4" cy="-26" rx="16" ry="9" fill="#f1dcc0" />
        <g className="fm-doghead">
          <circle cx="32" cy="-52" r="17" fill="#c68a5c" />
          <ellipse cx="46" cy="-46" rx="9" ry="7" fill="#f1dcc0" />
          <circle cx="53" cy="-48" r="3.6" fill="#1f2937" />
          {sleepy ? <path d="M33 -58 q4 3 8 0" stroke="#1f2937" strokeWidth="2" fill="none" /> : <circle cx="37" cy="-57" r="3" fill="#1f2937" />}
          <path d="M22 -66 q-14 6 -10 26 q10 -6 14 -20 z" fill="#7f4f2a" />
          <path d="M20 -40 h22" stroke="#e63946" strokeWidth="5" strokeLinecap="round" />
          <circle cx="32" cy="-35" r="3.5" fill="#ffd166" />
          {!sleepy && <path d="M44 -40 q3 6 7 0" fill="#f28482" />}
        </g>
      </g>
      </g>
    </g>
  );
}

/** 20 Dec, for the storybooks: a bedroom at night, a bed, a lamp, toys, and a basket for the dog. */
function Home() {
  return (
    <g>
      <rect width="800" height="420" fill="#2e3a6b" />
      {Array.from({ length: 30 }, (_, k) => (
        <path key={k} d={`M${(k * 97) % 800} ${20 + ((k * 53) % 200)} l3 7 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1 z`} fill="#ffd166" opacity=".35" />
      ))}
      {/* the window and the moon */}
      <rect x="80" y="50" width="170" height="150" rx="10" fill="#0b1d4d" stroke="#f1faee" strokeWidth="8" />
      <circle cx="190" cy="100" r="22" fill="#f8f4e3" />
      <circle cx="200" cy="94" r="20" fill="#0b1d4d" />
      {[110, 140, 220].map((x, k) => (
        <circle key={x} className="fm-twinkle" style={{ animationDelay: `${k * 0.8}s` }} cx={x} cy={80 + k * 30} r="2.5" fill="#fff" />
      ))}
      <path d="M165 50 v150 M80 125 h170" stroke="#f1faee" strokeWidth="5" />
      <path d="M60 44 q30 80 0 170 h30 q-20 -85 0 -170 z M270 44 q-30 80 0 170 h-30 q20 -85 0 -170 z" fill="#e5989b" />
      {/* a shelf of toys */}
      <rect x="320" y="120" width="160" height="8" fill="#b07a4f" />
      <rect x="330" y="92" width="22" height="28" fill="#ffb703" />
      <circle cx="380" cy="106" r="14" fill="#e63946" />
      <path d="M410 120 l14 -30 l14 30 z" fill="#2a9d8f" />
      <rect x="448" y="96" width="24" height="24" rx="4" fill="#8338ec" />
      {/* the floor and a rug */}
      <rect y="300" width="800" height="120" fill="#8d6346" />
      <ellipse cx="380" cy="380" rx="210" ry="26" fill="#e9c46a" opacity=".8" />
      <ellipse cx="380" cy="380" rx="170" ry="18" fill="#f4a261" opacity=".6" />
      {/* the bed */}
      <g>
        <rect x="560" y="200" width="20" height="170" rx="6" fill="#6b4226" />
        <rect x="560" y="270" width="230" height="70" rx="12" fill="#a8dadc" />
        <rect x="574" y="252" width="60" height="30" rx="12" fill="#fff" />
        <rect x="620" y="262" width="170" height="70" rx="14" fill="#457b9d" />
        {Array.from({ length: 5 }, (_, k) => (
          <circle key={k} cx={650 + k * 30} cy={296} r="6" fill="#f1faee" opacity=".6" />
        ))}
        <rect x="780" y="230" width="16" height="140" rx="6" fill="#6b4226" />
      </g>
      {/* a bedside lamp, glowing */}
      <ellipse cx="520" cy="250" rx="90" ry="70" fill="#ffd166" opacity=".12" />
      <rect x="500" y="300" width="40" height="70" fill="#6b4226" />
      <rect x="516" y="262" width="6" height="38" fill="#333" />
      <path d="M498 262 h42 l-8 -26 h-26 z" fill="#ffd166" />
      {/* the dog's basket */}
      <ellipse cx="150" cy="370" rx="80" ry="22" fill="#a0522d" />
      <ellipse cx="150" cy="362" rx="64" ry="14" fill="#e76f51" />
    </g>
  );
}

/** Where everyone stands in each place: who's already there, where the visitor comes in from, and where they stop. */
export const STAGING: Record<Film["set"], { local: number; from: number; to: number }> = {
  oldtown: { local: 500, from: -90, to: 320 },
  london: { local: 500, from: -90, to: 320 },
  cafe: { local: 560, from: -90, to: 300 },
  market: { local: 570, from: -90, to: 320 },
  plaza: { local: 210, from: 900, to: 560 },
  riverside: { local: 220, from: 900, to: 560 },
  park: { local: 470, from: -90, to: 290 },
  hotel: { local: 300, from: 900, to: 560 },
  home: { local: 520, from: -90, to: 300 },
  office: { local: 600, from: -90, to: 300 },
  station: { local: 220, from: 900, to: 540 },
  clinic: { local: 400, from: -90, to: 200 },
  shop: { local: 620, from: -90, to: 320 },
};

export const POSTER: Record<Film["set"], string> = {
  oldtown: "⛪🧭",
  london: "🚌🧭",
  cafe: "☕🥐",
  market: "🍓🧺",
  plaza: "📸⛲",
  riverside: "📸🌉",
  park: "🌅🦆",
  hotel: "🌙🔑",
  home: "🛏️🌙",
  office: "💼📊",
  station: "🚆🕒",
  clinic: "🩺💚",
  shop: "📱🛍️",
};

/** 26 Dec (#21): four new places, so the twelve films of each course each happen somewhere different. No words drawn. */
function Office() {
  return (
    <g>
      <rect width="800" height="420" fill="#e9edf2" />
      {/* a wide window over the city */}
      <rect x="40" y="30" width="440" height="190" fill="#a9d6e5" stroke="#5c677d" strokeWidth="6" />
      {[[60, 120, 60], [130, 80, 50], [190, 140, 70], [270, 100, 55], [335, 130, 60], [400, 90, 60]].map(([x, y, w], k) => (
        <g key={k}>
          <rect x={x} y={y} width={w} height={220 - y!} fill="#7d8597" />
          {Array.from({ length: 4 }, (_, n) => (
            <rect key={n} x={x! + 8 + (n % 2) * 22} y={y! + 12 + Math.floor(n / 2) * 26} width="10" height="12" fill="#e9edf2" opacity=".7" />
          ))}
        </g>
      ))}
      <path d="M260 30 v190" stroke="#5c677d" strokeWidth="4" />
      {/* a whiteboard with a drawn chart */}
      <rect x="520" y="50" width="230" height="140" rx="6" fill="#fff" stroke="#adb5bd" strokeWidth="5" />
      <path d="M545 165 L600 130 L640 145 L700 85 L725 95" fill="none" stroke="#2a9d8f" strokeWidth="5" strokeLinecap="round" />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={560 + k * 45} y={170 - (k + 1) * 14} width="22" height={(k + 1) * 14} fill="#e76f51" opacity=".55" />
      ))}
      <rect y="250" width="800" height="170" fill="#b8c0c8" />
      {Array.from({ length: 8 }, (_, k) => (
        <path key={k} d={`M0 ${262 + k * 20} H800`} stroke="#aab2ba" strokeWidth="2" />
      ))}
      {/* a tall plant and a water cooler */}
      <rect x="40" y="250" width="44" height="60" fill="#6c757d" />
      {[-24, -8, 8, 24].map((d) => (
        <ellipse key={d} cx={62 + d} cy="225" rx="10" ry="34" fill="#40916c" transform={`rotate(${d} ${62 + d} 250)`} />
      ))}
      <rect x="740" y="190" width="36" height="100" rx="4" fill="#dee2e6" />
      <rect x="744" y="150" width="28" height="42" rx="10" fill="#90e0ef" opacity=".8" />
    </g>
  );
}
function OfficeFront() {
  return (
    <g>
      <rect x="430" y="286" width="320" height="18" rx="4" fill="#8d6e63" />
      <rect x="450" y="304" width="12" height="80" fill="#6d4c41" />
      <rect x="718" y="304" width="12" height="80" fill="#6d4c41" />
      <rect x="560" y="236" width="90" height="56" rx="4" fill="#343a40" />
      <rect x="566" y="242" width="78" height="44" fill="#4cc9f0" opacity=".6" />
      <rect x="598" y="292" width="14" height="6" fill="#343a40" />
      <rect x="480" y="270" width="40" height="16" rx="3" fill="#f8f9fa" />
      <rect x="680" y="262" width="20" height="24" rx="4" fill="#e63946" />
    </g>
  );
}

function Station() {
  return (
    <g>
      <rect width="800" height="420" fill="#cdd7e1" />
      {/* the arched roof */}
      {Array.from({ length: 6 }, (_, k) => (
        <path key={k} d={`M${k * 160 - 40} 140 Q${k * 160 + 40} 0 ${k * 160 + 120} 140`} fill="none" stroke="#6c7a89" strokeWidth="8" />
      ))}
      <rect y="136" width="800" height="10" fill="#6c7a89" />
      {/* the departures board: rows of lights, no words */}
      <rect x="280" y="160" width="240" height="70" rx="6" fill="#1b1b1e" />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="294" y={172 + r * 18} width="80" height="8" fill="#ffd166" />
          <rect x="390" y={172 + r * 18} width="40" height="8" fill={r === 1 ? "#e63946" : "#ffd166"} />
          <rect x="446" y={172 + r * 18} width="60" height="8" fill="#ffd166" opacity=".7" />
        </g>
      ))}
      {/* a train at the platform */}
      <rect x="0" y="230" width="800" height="70" fill="#264653" />
      <rect x="0" y="222" width="800" height="12" rx="6" fill="#2a9d8f" />
      {Array.from({ length: 9 }, (_, k) => (
        <rect key={k} x={20 + k * 90} y="244" width="60" height="30" rx="5" fill="#a8dadc" />
      ))}
      <rect x="0" y="282" width="800" height="6" fill="#e9c46a" />
      {/* the platform, its yellow line and a clock */}
      <rect y="300" width="800" height="120" fill="#adb5bd" />
      <rect y="306" width="800" height="8" fill="#ffd60a" />
      <rect x="120" y="60" width="6" height="80" fill="#495057" />
      <circle cx="123" cy="60" r="24" fill="#fff" stroke="#495057" strokeWidth="5" />
      <path d="M123 60 v-14 M123 60 l10 5" stroke="#222" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function Clinic() {
  return (
    <g>
      <rect width="800" height="420" fill="#e8f4f2" />
      {/* the reception hatch with a green cross */}
      <rect x="300" y="50" width="260" height="150" rx="8" fill="#d8eae6" stroke="#84a59d" strokeWidth="5" />
      <rect x="320" y="70" width="220" height="110" fill="#b7d7d0" opacity=".6" />
      <g transform="translate(640 80)">
        <rect x="-14" y="-40" width="28" height="80" rx="4" fill="#2a9d8f" />
        <rect x="-40" y="-14" width="80" height="28" rx="4" fill="#2a9d8f" />
      </g>
      {/* a poster of a heart and a hand-washing sign, drawn only */}
      <rect x="60" y="60" width="120" height="150" rx="6" fill="#fff" stroke="#adb5bd" strokeWidth="4" />
      <path d="M120 170 C70 130 90 95 120 120 C150 95 170 130 120 170 Z" fill="#e76f51" />
      <rect y="250" width="800" height="170" fill="#cfe1dc" />
      {Array.from({ length: 10 }, (_, k) => (
        <rect key={k} x={k * 80} y="250" width="78" height="170" fill={k % 2 ? "#c6dbd5" : "#cfe1dc"} />
      ))}
      {/* waiting-room chairs */}
      {[600, 660, 720].map((x) => (
        <g key={x}>
          <rect x={x} y="258" width="48" height="40" rx="6" fill="#457b9d" />
          <rect x={x} y="298" width="48" height="10" rx="3" fill="#1d3557" />
          <rect x={x + 4} y="308" width="5" height="30" fill="#1d3557" />
          <rect x={x + 39} y="308" width="5" height="30" fill="#1d3557" />
        </g>
      ))}
    </g>
  );
}
function ClinicFront() {
  return (
    <g>
      <rect x="250" y="286" width="300" height="96" rx="8" fill="#f1faee" stroke="#84a59d" strokeWidth="4" />
      <rect x="240" y="276" width="320" height="14" rx="4" fill="#84a59d" />
      <rect x="290" y="262" width="34" height="14" rx="2" fill="#fff" />
      <path d="M470 276 v-18 a8 8 0 0 1 16 0 v18" fill="none" stroke="#457b9d" strokeWidth="4" />
    </g>
  );
}

function Shop() {
  return (
    <g>
      <rect width="800" height="420" fill="#fdf0d5" />
      {/* shelves of boxes and phones */}
      {[60, 140].map((y) => (
        <g key={y}>
          <rect x="30" y={y + 56} width="420" height="8" fill="#9c6644" />
          {Array.from({ length: 7 }, (_, k) => (
            <rect key={k} x={44 + k * 58} y={y + (k % 2 ? 14 : 4)} width="44" height={k % 2 ? 42 : 52} rx="4" fill={["#e76f51", "#2a9d8f", "#264653", "#e9c46a", "#457b9d", "#f4a261", "#8338ec"][k]} />
          ))}
        </g>
      ))}
      {/* a big shop sign: a phone and a bag, no words */}
      <rect x="500" y="30" width="260" height="80" rx="10" fill="#e63946" />
      <rect x="540" y="44" width="30" height="52" rx="6" fill="#fff" />
      <rect x="546" y="52" width="18" height="34" fill="#a8dadc" />
      <path d="M620 60 h60 l-6 40 h-48 z" fill="#fff" />
      <path d="M635 60 a15 15 0 0 1 30 0" fill="none" stroke="#fff" strokeWidth="5" />
      <rect y="250" width="800" height="170" fill="#e0c9a6" />
      {Array.from({ length: 16 }, (_, k) => (
        <rect key={k} x={(k % 8) * 100 + (k > 7 ? 50 : 0)} y={k > 7 ? 330 : 250} width="100" height="80" fill="none" stroke="#d4b896" strokeWidth="2" />
      ))}
    </g>
  );
}
function ShopFront() {
  return (
    <g>
      <rect x="470" y="282" width="300" height="100" rx="6" fill="#9c6644" />
      <rect x="462" y="272" width="316" height="14" rx="4" fill="#7f5539" />
      <rect x="520" y="248" width="60" height="24" rx="3" fill="#264653" />
      <rect x="640" y="252" width="22" height="20" rx="3" fill="#2a9d8f" />
    </g>
  );
}

/** The drawn place on its own (the storybooks use these too). */
export function Backdrop({ set, lang }: { set: Film["set"]; lang: Lang }) {
  switch (set) {
    case "oldtown":
      return <OldTown />;
    case "london":
      return <London />;
    case "cafe":
      return <Cafe lang={lang} />;
    case "market":
      return <Market lang={lang} />;
    case "plaza":
      return <Plaza />;
    case "riverside":
      return <Riverside />;
    case "park":
      return <Park lang={lang} />;
    case "hotel":
      return <Hotel lang={lang} />;
    case "home":
      return <Home />;
    case "office":
      return <Office />;
    case "station":
      return <Station />;
    case "clinic":
      return <Clinic />;
    case "shop":
      return <Shop />;
  }
}

/** The counter, stall or desk goes in front of whoever works there, so they're really behind it. */
export function Front({ set, lang }: { set: Film["set"]; lang: Lang }) {
  if (set === "cafe") return <CafeFront />;
  if (set === "market") return <MarketFront lang={lang} />;
  if (set === "hotel") return <HotelFront />;
  if (set === "office") return <OfficeFront />;
  if (set === "clinic") return <ClinicFront />;
  if (set === "shop") return <ShopFront />;
  return null;
}

export default function FilmStage({ film, local, visitor, speaker, flash }: { film: Film; local: Actor; visitor: Actor; speaker: "local" | "visitor" | null; flash?: boolean }) {
  // The camera leans a little towards whoever is speaking.
  const focus = speaker === "local" ? local.x : speaker === "visitor" ? visitor.x : 400;
  const zoom = speaker ? 1.06 : 1;
  const dx = speaker ? (400 - focus) * 0.12 : 0;
  return (
    <svg viewBox="0 0 800 420" className={`film-stage set-${film.set}`} role="img" aria-label={film.title}>
      <g className="fm-camera" style={{ transform: `translate(${dx}px, ${speaker ? -10 : 0}px) scale(${zoom})`, transformOrigin: "400px 300px" }}>
        <Backdrop set={film.set} lang={film.lang} />
        <Person look={film.cast.local} a={local} />
        <Front set={film.set} lang={film.lang} />
        <Person look={film.cast.visitor} a={visitor} />
      </g>
      {flash && <rect className="fm-flash" width="800" height="420" fill="#fff" />}
    </svg>
  );
}
