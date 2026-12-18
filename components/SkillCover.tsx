/**
 * C1–C2 step covers (18 Dec, the owner: "the advanced program still seems to be a bit on the ground"): one picture per
 * skill, not the café scenes the earlier levels use, on a darker "pro" palette with gold. Our own drawings; CSS moves
 * them; still for reduced-motion users. Works on the server.
 */
import type { SkillKey } from "@/lib/profile";

import { variantOf, type Variant } from "@/lib/skill-variant";
export { variantOf, type Variant };

const INK = "#1f1530";
const GOLD = "#f5c451";
const S = { stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const BG: Record<SkillKey, [string, string]> = {
  load: ["#2a1b4d", "#4c1d3d"],
  mediate: ["#123a4a", "#1d2b55"],
  register: ["#3b2459", "#24204f"],
  reframe: ["#3a1d55", "#1d2350"],
  subtext: ["#1d2f4f", "#2d1f4a"],
  adapt: ["#4a2526", "#2a1d48"],
};

/** A head and shoulders, facing the viewer. */
function Face({ x, y, shirt, skin = "#f2c9a0", hair = "#3b2a1f", mood = "smile", s = 1 }: { x: number; y: number; shirt: string; skin?: string; hair?: string; mood?: "smile" | "flat" | "talk" | "brow"; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 62 q0 -36 30 -40 q30 4 30 40 z" fill={shirt} {...S} />
      <circle cx="0" cy="0" r="24" fill={skin} {...S} />
      <path d="M-24 -4 q3 -26 24 -26 q22 0 24 24 q-12 -10 -24 -10 q-14 0 -24 12 z" fill={hair} {...S} />
      <circle cx="-8" cy="0" r="3" fill={INK} />
      <circle cx="8" cy="0" r="3" fill={INK} />
      {mood === "smile" && <path d="M-7 10 q7 6 14 0" fill="none" {...S} strokeWidth={2.5} />}
      {mood === "flat" && <path d="M-7 11 h14" fill="none" {...S} strokeWidth={2.5} />}
      {mood === "talk" && <ellipse className="sk-talk" cx="0" cy="11" rx="5" ry="4" fill="#7f1d1d" {...S} strokeWidth={2} />}
      {mood === "brow" && (
        <>
          <path d="M-13 -9 l9 3 M13 -9 l-9 3" {...S} strokeWidth={2.5} />
          <path d="M-7 11 h14" fill="none" {...S} strokeWidth={2.5} />
        </>
      )}
    </g>
  );
}

function Stars() {
  return (
    <g fill="#fff" opacity=".55">
      {[
        [22, 18],
        [70, 34],
        [140, 14],
        [210, 28],
        [268, 12],
        [300, 46],
        [44, 60],
      ].map(([x, y], i) => (
        <circle key={i} className="sk-star" style={{ animationDelay: `${i * 0.4}s` }} cx={x} cy={y} r={i % 3 ? 1.4 : 2} />
      ))}
    </g>
  );
}

function Scene({ kind, v }: { kind: SkillKey; v: Variant }) {
  switch (kind) {
    case "load":
      if (v === "interrupt")
        // Two people: one mid-sentence, the other cutting across with a jagged bubble.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#241838" />
            <Face x={78} y={118} shirt="#a855f7" mood="talk" />
            <Face x={246} y={118} shirt="#ef4444" mood="brow" />
            <rect x="28" y="28" width="120" height="44" rx="18" fill="#fff" {...S} />
            <path d="M60 68 l-6 16 l18 -12 z" fill="#fff" {...S} />
            <circle cx="64" cy="50" r="4" fill={INK} />
            <circle cx="84" cy="50" r="4" fill={INK} />
            <circle cx="104" cy="50" r="4" fill={INK} />
            <g className="sk-cut">
              <path d="M120 40 l20 -14 l10 14 l22 -16 l6 18 l26 -8 l-6 20 l24 4 l-20 14 l14 16 l-26 -2 l-4 20 l-18 -14 l-16 14 l-6 -18 l-22 6 l8 -18 z" fill="#fda4af" {...S} strokeWidth={2.5} />
              <path d="M150 52 l26 22 M176 52 l-26 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
            </g>
          </g>
        );
      // On stage: a spotlight sweeping, a microphone, a stopwatch running.
      return (
        <g>
          <g className="sk-sweep">
            <path d="M160 -10 L95 200 L225 200 Z" fill={GOLD} opacity=".22" />
          </g>
          <rect x="0" y="168" width="320" height="32" fill="#2b1a3f" />
          <path d="M0 168 h320" stroke={GOLD} strokeWidth="3" opacity=".7" />
          <Face x={160} y={110} shirt="#ef4444" mood="talk" />
          <g>
            <path d="M160 150 v20" {...S} stroke="#cbd5e1" />
            <rect x="152" y="132" width="16" height="22" rx="8" fill="#94a3b8" {...S} />
          </g>
          {v === "speed" ? (
            // A speedometer, needle swinging into the red.
            <g transform="translate(262 74)">
              <path d="M-34 0 A34 34 0 0 1 34 0 Z" fill="#fff" {...S} />
              <path d="M14 -31 A34 34 0 0 1 34 0 L22 0 A22 22 0 0 0 9 -20 Z" fill="#ef4444" />
              <g className="sk-needle">
                <path d="M0 0 L-24 -14" {...S} strokeWidth={4} />
              </g>
              <circle r="4" fill={INK} />
            </g>
          ) : v === "curve" ? (
            // Curveballs: four bolts round a coffee cup.
            <g transform="translate(262 62)">
              <path d="M-16 -8 h32 v18 q0 14 -16 14 q-16 0 -16 -14 z" fill="#fff" {...S} />
              <path d="M16 -2 q12 0 12 9 q0 9 -12 7" fill="none" {...S} />
              <g className="sk-orbit">
                {[0, 90, 180, 270].map((a) => (
                  <path key={a} transform={`rotate(${a}) translate(0 -40)`} d="M3 -9 l-8 10 h5 l-3 8 l9 -11 h-5 z" fill={GOLD} {...S} strokeWidth={1.5} />
                ))}
              </g>
            </g>
          ) : (
            <g transform="translate(262 58)">
              <circle r="30" fill="#fff" {...S} />
              <rect x="-6" y="-40" width="12" height="8" rx="2" fill={GOLD} {...S} />
              <g className="sk-hand">
                <path d="M0 0 V-22" {...S} stroke="#ef4444" strokeWidth={4} />
              </g>
              <circle r="3" fill={INK} />
            </g>
          )}
          {[0, 1, 2].map((k) => (
            <path key={k} className="sk-wave" style={{ animationDelay: `${k * 0.3}s` }} d={`M${190 + k * 12} ${96 - k * 8} q${10 + k * 3} ${20 + k * 8} 0 ${40 + k * 16}`} fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>
      );
    case "mediate":
      if (v === "blind")
        // A word card crossed out, and arrows round it to a light bulb: say it another way.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#0f2233" />
            <Face x={70} y={118} shirt="#14b8a6" mood="talk" />
            <g transform="translate(160 44)">
              <rect x="-6" y="0" width="92" height="40" rx="10" fill="#fff" {...S} />
              <path d="M6 20 h68" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
              <path d="M-14 46 L94 -6" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
            </g>
            <path className="sk-turn" d="M170 104 C 200 150, 250 150, 270 112" fill="none" stroke="#7dd3fc" strokeWidth="5" strokeLinecap="round" />
            <g transform="translate(276 92)" className="sk-glow">
              <circle r="16" fill={GOLD} {...S} strokeWidth={2.5} />
              <rect x="-7" y="14" width="14" height="10" rx="2" fill="#cbd5e1" {...S} strokeWidth={2} />
            </g>
          </g>
        );
      if (v === "audit")
        // Two messages side by side; ticks, a cross and a gap.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#0f2233" />
            {[
              { x: 40, c: "#0ea5e9", marks: ["✓", "?", "✓"] },
              { x: 176, c: "#a855f7", marks: ["✓", "✗", "…"] },
            ].map((d, k) => (
              <g key={k} transform={`translate(${d.x} 30)`}>
                <rect width="104" height="132" rx="12" fill="#fff" stroke={d.c} strokeWidth="4" />
                {[0, 1, 2].map((r) => (
                  <g key={r}>
                    <path d={`M14 ${30 + r * 36} h52`} stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
                    <text className="sk-mark" style={{ animationDelay: `${r * 0.5 + k * 0.25}s` }} x="84" y={38 + r * 36} textAnchor="middle" fontSize="22" fontWeight="900" fill={d.marks[r] === "✗" ? "#ef4444" : d.marks[r] === "✓" ? "#16a34a" : "#f59e0b"}>
                      {d.marks[r]}
                    </text>
                  </g>
                ))}
              </g>
            ))}
          </g>
        );
      // A voice note flies from one person to another.
      return (
        <g>
          <rect x="0" y="170" width="320" height="30" fill="#0f2233" />
          <Face x={70} y={118} shirt="#0ea5e9" mood="talk" />
          <Face x={250} y={118} shirt="#a855f7" mood="smile" />
          <path id="sk-arc" d="M98 92 Q160 10 222 92" fill="none" stroke="#7dd3fc" strokeWidth="2.5" strokeDasharray="6 7" />
          <g>
            <animateMotion dur="2.8s" repeatCount="indefinite" path="M98 92 Q160 10 222 92" keyPoints="0;1;1" keyTimes="0;0.8;1" calcMode="linear" />
            <rect x="-24" y="-14" width="48" height="28" rx="14" fill="#fff" {...S} />
            <path d="M-14 0 v0 M-8 -6 v12 M-2 -9 v18 M4 -5 v10 M10 -8 v16 M16 -3 v6" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          </g>
          <circle cx="160" cy="51" r="3" fill={GOLD} />
        </g>
      );
    case "register":
      if (v === "dial")
        // A dial from firm (blue) to warm (amber), the needle swinging between them.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#1d1838" />
            <Face x={80} y={116} shirt="#0ea5e9" mood="smile" />
            <g transform="translate(222 128)">
              <path d="M-74 0 A74 74 0 0 1 0 -74" fill="none" stroke="#60a5fa" strokeWidth="16" />
              <path d="M0 -74 A74 74 0 0 1 74 0" fill="none" stroke="#f59e0b" strokeWidth="16" />
              <path d="M-74 0 A74 74 0 0 1 74 0" fill="none" {...S} strokeWidth={2} />
              <g className="sk-dial">
                <path d="M0 0 L0 -60" {...S} strokeWidth={5} />
              </g>
              <circle r="9" fill="#fff" {...S} />
              <text x="-62" y="26" textAnchor="middle" fontSize="20">🧱</text>
              <text x="62" y="26" textAnchor="middle" fontSize="20">🔆</text>
            </g>
          </g>
        );
      if (v === "no")
        // A warm no: a smile, a raised hand, a softer bubble.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#1d1838" />
            <Face x={110} y={110} shirt="#f59e0b" mood="smile" />
            <g transform="translate(160 120)">
              <g className="sk-wave-hand">
                <path d="M0 20 v-26 q0 -6 5 -6 q5 0 5 6 v-6 q0 -6 5 -6 q5 0 5 6 v4 q0 -5 5 -5 q5 0 5 5 v18 q0 18 -16 18 h-6 q-8 0 -8 -8 z" fill="#f2c9a0" {...S} strokeWidth={2.5} />
              </g>
            </g>
            <rect x="196" y="42" width="104" height="50" rx="20" fill="#fff" {...S} />
            <path d="M206 88 l-14 16 l24 -8 z" fill="#fff" {...S} />
            <path d="M228 67 q12 -14 24 0 q12 14 24 0" fill="none" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
          </g>
        );
      if (v === "wish")
        // Looking up at a shooting star: what isn't real yet.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#17203a" />
            <Face x={100} y={116} shirt="#14b8a6" mood="smile" />
            <g className="sk-shoot">
              <path d="M200 30 L292 60" stroke="#ffffff88" strokeWidth="3" strokeLinecap="round" />
              <path d="M200 30 l6 -14 l6 14 l15 2 l-11 10 l3 15 l-13 -8 l-13 8 l3 -15 l-11 -10 z" fill={GOLD} {...S} strokeWidth={2} />
            </g>
            <path d="M130 92 q30 -40 70 -56" fill="none" stroke="#ffffff55" strokeWidth="2" strokeDasharray="4 6" />
          </g>
        );
      // The same person, three ways: pub, office, email.
      return (
        <g>
          {[
            { x: 6, c: "#f59e0b", prop: "pub" },
            { x: 110, c: "#0ea5e9", prop: "office" },
            { x: 214, c: "#a855f7", prop: "mail" },
          ].map((p, i) => (
            <g key={p.prop} className="sk-panel" style={{ animationDelay: `${i * 1.2}s` }}>
              <rect x={p.x} y="18" width="100" height="168" rx="14" fill="#ffffff14" stroke={p.c} strokeWidth="3" />
              <Face x={p.x + 50} y={98} shirt={p.c} mood={i === 0 ? "talk" : i === 1 ? "flat" : "smile"} s={0.9} />
              {p.prop === "pub" && (
                <g transform={`translate(${p.x + 80} 150)`}>
                  <rect x="-9" y="-22" width="18" height="26" rx="3" fill={GOLD} {...S} strokeWidth={2.5} />
                  <rect x="-9" y="-26" width="18" height="7" rx="3" fill="#fff" {...S} strokeWidth={2.5} />
                </g>
              )}
              {p.prop === "office" && <path d={`M${p.x + 50} 122 l-5 10 l5 22 l5 -22 z`} fill={INK} />}
              {p.prop === "mail" && (
                <g transform={`translate(${p.x + 78} 150)`}>
                  <rect x="-13" y="-10" width="26" height="18" rx="3" fill="#fff" {...S} strokeWidth={2.5} />
                  <path d="M-13 -10 l13 10 l13 -10" fill="none" {...S} strokeWidth={2.5} />
                </g>
              )}
            </g>
          ))}
        </g>
      );
    case "reframe":
      // At a podium; a big arrow swings round.
      return (
        <g>
          <rect x="0" y="172" width="320" height="28" fill="#241838" />
          <Face x={110} y={104} shirt="#a855f7" mood="talk" />
          <path d="M70 140 h80 l-8 36 h-64 z" fill="#5b3a29" {...S} />
          <circle cx="110" cy="156" r="6" fill={GOLD} {...S} strokeWidth={2} />
          {v === "ladder" ? (
            // A ladder, rungs lighting up one by one as the pressure climbs.
            <g transform="translate(232 28)">
              <path d="M-26 0 v150 M26 0 v150" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
              {[0, 1, 2].map((k) => (
                <path key={k} className="sk-rung" style={{ animationDelay: `${k * 0.7}s` }} d={`M-26 ${120 - k * 45} h52`} stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
              ))}
              <path className="sk-bolt" d="M44 6 l-12 20 h9 l-6 17 l16 -23 h-9 l6 -14 z" fill={GOLD} {...S} strokeWidth={2} />
            </g>
          ) : v === "scales" ? (
            <g transform="translate(232 60)" className="sk-tilt">
              <path d="M0 0 v86 M-24 86 h48" {...S} stroke={GOLD} strokeWidth={4} />
              <path d="M-46 8 h92" {...S} stroke={GOLD} strokeWidth={4} />
              <path d="M-46 8 l-14 30 h28 z M46 8 l-14 30 h28 z" fill="#f5c45133" stroke={GOLD} strokeWidth={3} strokeLinejoin="round" />
              <circle r="6" fill={GOLD} />
            </g>
          ) : (
          <g transform="translate(230 92)">
            <path className="sk-turn" d="M-40 30 C-40 -30 30 -36 34 4" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" />
            <path d="M22 0 l14 8 l4 -16" fill="none" stroke={GOLD} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          )}
        </g>
      );
    case "subtext":
      if (v === "radar")
        // A radar sweeping, catching the hidden meaning.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#17203a" />
            <Face x={70} y={118} shirt="#14b8a6" mood="smile" />
            <g transform="translate(220 100)">
              {[66, 46, 26].map((r) => (
                <circle key={r} r={r} fill="none" stroke="#2dd4bf" strokeWidth="2" opacity=".55" />
              ))}
              <g className="sk-radar">
                <path d="M0 0 L0 -66 A66 66 0 0 1 47 -47 Z" fill="#2dd4bf" opacity=".35" />
                <path d="M0 0 L0 -66" stroke="#2dd4bf" strokeWidth="3" />
              </g>
              <circle className="sk-blip" cx="30" cy="-30" r="7" fill="#fda4af" {...S} strokeWidth={2} />
              <circle r="4" fill="#2dd4bf" />
            </g>
          </g>
        );
      // What they say, and the bubble hiding behind it.
      return (
        <g>
          <rect x="0" y="172" width="320" height="28" fill="#17203a" />
          <Face x={80} y={116} shirt="#14b8a6" mood="smile" />
          <g className="sk-peek">
            <rect x="160" y="40" width="120" height="62" rx="22" fill="#fda4af" {...S} />
            <text x="220" y="80" textAnchor="middle" fontSize="28" fontWeight="900" fill={INK}>
              ?!
            </text>
          </g>
          <rect x="128" y="56" width="120" height="62" rx="22" fill="#fff" {...S} />
          <path d="M140 112 l-22 18 l30 -8 z" fill="#fff" {...S} />
          <circle cx="166" cy="87" r="5" fill={INK} />
          <circle cx="188" cy="87" r="5" fill={INK} />
          <circle cx="210" cy="87" r="5" fill={INK} />
          <g transform="translate(266 150)">
            <ellipse rx="22" ry="13" fill="#fff" {...S} />
            <circle r="7" fill={INK} className="sk-eye" />
          </g>
        </g>
      );
    case "adapt":
      if (v === "dialect")
        // Three people, three bubbles, three colours: the same thing in three places.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#1d1838" />
            {[
              { x: 60, c: "#ef4444", st: "#f59e0b" },
              { x: 160, c: "#16a34a", st: "#ef4444" },
              { x: 260, c: "#60a5fa", st: "#f8fafc" },
            ].map((p, k) => (
              <g key={k}>
                <Face x={p.x} y={124} shirt={p.c} mood={k === 1 ? "talk" : "smile"} s={0.85} />
                <g className="sk-bob" style={{ animationDelay: `${k * 0.5}s` }}>
                  <rect x={p.x - 34} y={26} width="68" height="38" rx="16" fill="#fff" stroke={p.c} strokeWidth="4" />
                  <rect x={p.x - 20} y={40} width="40" height="10" rx="5" fill={p.st} stroke={INK} strokeWidth="1.5" />
                </g>
              </g>
            ))}
          </g>
        );
      if (v === "repair")
        // A cracked speech bubble, patched with a plaster: the slip, fixed.
        return (
          <g>
            <rect x="0" y="172" width="320" height="28" fill="#17203a" />
            <Face x={82} y={116} shirt="#14b8a6" mood="talk" />
            <rect x="136" y="40" width="160" height="80" rx="26" fill="#fff" {...S} />
            <path d="M150 112 l-22 22 l34 -12 z" fill="#fff" {...S} />
            <path d="M196 44 l10 20 l-12 14 l14 18 l-8 20" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinejoin="round" />
            <g className="sk-patch" transform="translate(206 80) rotate(-28)">
              <rect x="-34" y="-12" width="68" height="24" rx="12" fill="#f5c9a0" {...S} strokeWidth={2.5} />
              <rect x="-12" y="-12" width="24" height="24" fill="#e9b48a" />
              <circle cx="-4" cy="-4" r="1.6" fill={INK} />
              <circle cx="4" cy="4" r="1.6" fill={INK} />
              <circle cx="4" cy="-4" r="1.6" fill={INK} />
              <circle cx="-4" cy="4" r="1.6" fill={INK} />
            </g>
          </g>
        );
      // Dinner, and the plan changes mid-scene.
      return (
        <g>
          <Face x={80} y={110} shirt="#ef4444" mood="brow" />
          <Face x={240} y={110} shirt="#0ea5e9" mood="talk" />
          <rect x="40" y="160" width="240" height="14" rx="6" fill="#fef3c7" {...S} />
          <rect x="60" y="174" width="12" height="26" fill="#5b3a29" {...S} strokeWidth={2} />
          <rect x="248" y="174" width="12" height="26" fill="#5b3a29" {...S} strokeWidth={2} />
          <ellipse cx="120" cy="158" rx="22" ry="6" fill="#fff" {...S} strokeWidth={2} />
          <ellipse cx="200" cy="158" rx="22" ry="6" fill="#fff" {...S} strokeWidth={2} />
          <rect x="156" y="128" width="8" height="30" rx="2" fill="#fff" {...S} strokeWidth={2} />
          <path className="sk-flame" d="M160 116 q-6 8 0 12 q6 -4 0 -12 z" fill="#f97316" />
          <path className="sk-bolt" d="M168 22 l-24 40 h18 l-12 34 l32 -46 h-18 l12 -28 z" fill={GOLD} {...S} strokeWidth={2.5} />
        </g>
      );
  }
}

export default function SkillCover({ kind, id, v = "base" }: { kind: SkillKey; id: string; v?: Variant }) {
  const [a, b] = BG[kind];
  return (
    <svg viewBox="0 0 320 200" className={`story-cover skill-cover sk-${kind}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`sk-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#sk-${id})`} />
      <Stars />
      <Scene kind={kind} v={v} />
      <rect x="1.5" y="1.5" width="317" height="197" fill="none" stroke={GOLD} strokeWidth="3" opacity=".55" />
    </svg>
  );
}
