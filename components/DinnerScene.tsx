"use client";
import "@/styles/feat-ds.css";
/**
 * The illustrated dinner scene for the roleplay (the owner, 17 Dec: "you can see… going for dinner with a man or a
 * woman, and a waiter comes and asks what you want"). Drawn, not realistic people (no generated faces of real-looking
 * people); free, works offline on any phone. The waiter leads: his mouth moves while the phone's voice speaks, he nods
 * at a good answer, tilts his head when he didn't catch it. The companion opposite reacts gently: a smile, a word of
 * encouragement, an aside at the curveballs. The table fills as the meal goes on: drinks, plates, the bill.
 * Mouths move while the matching voice is speaking (onVoice); everything else follows the props.
 */
import { useEffect, useState } from "react";
import { onVoice } from "@/lib/audio";
import { wrap } from "@/lib/roleplay";
import type { Voice } from "@/lib/types";
import type { Setting } from "@/content/roleplays-types";

const WALL: Record<Setting, { london: [string, string]; spain: [string, string] }> = {
  restaurant: { london: ["#3b2a4f", "#24183a"], spain: ["#5a3424", "#3a2018"] },
  cafe: { london: ["#2f5552", "#1f3a38"], spain: ["#7a5a3a", "#523a24"] },
  pub: { london: ["#1f3b2c", "#14261c"], spain: ["#6b3a24", "#45241a"] },
  home: { london: ["#4a5a78", "#323e56"], spain: ["#b07a4a", "#7a5030"] },
  park: { london: ["#7cc0ea", "#bfe6f7"], spain: ["#5fb0f0", "#c9ecff"] },
  party: { london: ["#3a1f5c", "#22103a"], spain: ["#5c1f4a", "#3a1030"] },
};
const SURFACE: Record<Setting, string> = { restaurant: "#f4efe6", cafe: "#e9e4dc", pub: "#6b4426", home: "#c99a63", park: "#d94a4a", party: "#f4efe6" };
const LABEL: Record<Setting, [string, string]> = {
  restaurant: ["Un restaurante en Londres: el camarero junto a tu mesa y tu acompañante enfrente", "A restaurant in Spain: the waiter at your table and your companion opposite"],
  cafe: ["Una cafetería en Londres: tu acompañante enfrente", "A café in Madrid: your companion opposite"],
  pub: ["Un pub en Londres, con el fútbol en la tele", "A bar in Spain, with the football on TV"],
  home: ["En casa de un amigo, en la cocina", "At a friend's place, in the kitchen"],
  park: ["Un pícnic en un parque", "A picnic in a park"],
  party: ["Una fiesta, con banderines y globos", "A party, with bunting and balloons"],
};
const STAFF: Record<Setting, string> = { restaurant: "#1f2230", cafe: "#2f6b4f", pub: "#5a3a22", home: "#1f2230", park: "#1f2230", party: "#1f2230" };

/** idle; happy (a good answer: smile, bob, raise a glass); puzzled (head tilt); nod; listen (leans an ear while you
 *  speak); lean (leans in to say it again); surprised (brows up, at a curveball). */
export type Mood = "idle" | "happy" | "puzzled" | "nod" | "listen" | "lean" | "surprised";


export default function DinnerScene({
  waiterVoice,
  companionVoice,
  companion,
  waiterMood,
  companionMood,
  bubble,
  stage,
  place,
  setting = "restaurant",
  third = true,
  you = null,
}: {
  waiterVoice: Voice;
  companionVoice: Voice;
  companion: "woman" | "man";
  waiterMood: Mood;
  companionMood: Mood;
  /** What's being said, in a speech bubble by the speaker's head (17 Dec: keep the eye on the scene). */
  bubble: { text: string; who: "waiter" | "companion" } | null;
  /** How far the meal has gone: 0 menu, 1 drinks, 2 food, 3 bill, 4 card machine. */
  stage: number;
  place: "london" | "spain";
  /** Where it happens (17 Dec: a scene per hack, each in a place that fits). */
  setting?: Setting;
  /** Whether the waiter / barista / barman is in the scene (scenes with only your companion leave him out). */
  third?: boolean;
  /** What you just said, in your own bubble over the table (17 Dec: cause and effect in the scene). */
  you?: string | null;
}) {
  const [talk, setTalk] = useState<{ w: boolean; c: boolean }>({ w: false, c: false });
  useEffect(
    () =>
      onVoice((level, who) => {
        if (!who) return setTalk({ w: false, c: false });
        if (who === waiterVoice) setTalk({ w: level > 0, c: false });
        else if (who === companionVoice) setTalk({ w: false, c: level > 0 });
      }),
    [waiterVoice, companionVoice],
  );
  const skinW = "#e9b48c";
  const skinC = companion === "woman" ? "#c98b63" : "#f0c9a5";
  const mouth = (open: boolean, mood: Mood) =>
    open ? (
      <ellipse className="ds-mouth talking" cx="0" cy="0" rx="7" ry="5" fill="#5b1f24" />
    ) : mood === "happy" || mood === "nod" ? (
      <path d="M-8,-2 Q0,8 8,-2" stroke="#5b1f24" strokeWidth="3" fill="#7a2a31" strokeLinecap="round" />
    ) : mood === "surprised" ? (
      <ellipse cx="0" cy="1" rx="5" ry="6" fill="#5b1f24" />
    ) : mood === "puzzled" ? (
      <path d="M-6,2 Q0,-2 6,3" stroke="#5b1f24" strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M-6,0 Q0,4 6,0" stroke="#5b1f24" strokeWidth="3" fill="none" strokeLinecap="round" />
    );
  return (
    <svg className="dscene" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label={LABEL[setting][place === "london" ? 0 : 1]}>
      <defs>
        <linearGradient id="ds-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={WALL[setting][place][0]} />
          <stop offset="1" stopColor={WALL[setting][place][1]} />
        </linearGradient>
        <radialGradient id="ds-glow" cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* The room: wall, window, lamps */}
      <rect width="640" height="360" fill="url(#ds-wall)" />
      <rect width="640" height="360" fill="url(#ds-glow)" className="ds-warm" style={{ opacity: 0.55 + Math.min(stage, 4) * 0.12 }} />
      {setting === "restaurant" && (
        <>
      {place === "london" ? (
          <g opacity=".9">
            <rect x="250" y="34" width="150" height="110" rx="8" fill="#1b2140" stroke="#6b4f86" strokeWidth="6" />
            <path d="M260,140 L260,110 L280,110 L280,95 L300,95 L300,118 L318,118 L318,80 L326,70 L334,80 L334,118 L352,118 L352,100 L372,100 L372,124 L390,124 L390,140 Z" fill="#0e1330" />
            <circle cx="370" cy="56" r="10" fill="#f5e6a8" opacity=".8" />
            <line x1="325" y1="34" x2="325" y2="144" stroke="#6b4f86" strokeWidth="4" />
          </g>
        ) : (
          <g opacity=".9">
            <path d="M250,144 L250,74 Q325,14 400,74 L400,144 Z" fill="#2a4a6b" stroke="#c8874f" strokeWidth="6" />
            <circle cx="360" cy="70" r="12" fill="#ffe3a0" opacity=".85" />
            <path d="M262,144 Q300,120 330,132 Q360,118 390,144 Z" fill="#3e6b4a" />
          </g>
        )}
        {[120, 520].map((x, i) => (
          <g key={x} className="ds-sway" style={{ transformOrigin: `${x}px 0px`, animationDelay: `${i * 1.3}s` }}>
            <line x1={x} y1="0" x2={x} y2="40" stroke="#1a1020" strokeWidth="2" />
            <path d={`M${x - 18},52 Q${x},28 ${x + 18},52 Z`} fill="#f3c26b" />
            <circle cx={x} cy="56" r="6" fill="#fff1c9" className="ds-lamp" />
          </g>
        ))}
        </>
      )}
      {setting === "cafe" && (
        <g>
          <rect x="230" y="30" width="180" height="104" rx="6" fill="#20302c" stroke="#a7825a" strokeWidth="6" />
          <text x="320" y="62" textAnchor="middle" fontSize="20" fontWeight="800" fill="#f5efe0">{place === "london" ? "COFFEE" : "CAFÉ"}</text>
          <text x="320" y="88" textAnchor="middle" fontSize="12" fill="#cfe7dc">{place === "london" ? "tea · coffee · scones" : "café con leche · churros"}</text>
          <text x="320" y="110" textAnchor="middle" fontSize="12" fill="#cfe7dc">{place === "london" ? "cakes · toasties" : "tostadas · zumo"}</text>
          {[60, 140, 500, 580].map((x) => (
            <g key={x}>
              <rect x={x - 30} y="96" width="60" height="6" fill="#a7825a" />
              <rect x={x - 22} y="80" width="14" height="16" rx="3" fill="#f5efe0" />
              <rect x={x + 6} y="76" width="14" height="20" rx="3" fill="#e2a65a" />
            </g>
          ))}
          {[120, 520].map((x, i) => (
            <g key={x} className="ds-sway" style={{ transformOrigin: `${x}px 0px`, animationDelay: `${i * 1.1}s` }}>
              <line x1={x} y1="0" x2={x} y2="30" stroke="#111" strokeWidth="2" />
              <circle cx={x} cy="40" r="12" fill="#f3c26b" />
            </g>
          ))}
        </g>
      )}
      {setting === "pub" && (
        <g>
          <rect x="0" y="150" width="640" height="10" fill="#4a2e18" opacity=".7" />
          <rect x="240" y="30" width="170" height="100" rx="6" fill="#111" />
          <rect x="248" y="38" width="154" height="84" fill="#2f8a3e" />
          <line x1="325" y1="38" x2="325" y2="122" stroke="#e8f5e9" strokeWidth="2" />
          <circle cx="325" cy="80" r="14" fill="none" stroke="#e8f5e9" strokeWidth="2" />
          <circle cx="300" cy="70" r="3.5" fill="#fff" className="ds-ball" />
          <circle cx="80" cy="70" r="26" fill="#1b1b1b" />
          <circle cx="80" cy="70" r="18" fill="#d64545" />
          <circle cx="80" cy="70" r="9" fill="#f0e0b0" />
          <circle cx="80" cy="70" r="3" fill="#2f8a3e" />
          {[500, 540, 580].map((x) => (
            <rect key={x} x={x} y="60" width="14" height="40" rx="4" fill={x === 540 ? "#c98b2b" : "#8a5a2b"} opacity=".9" />
          ))}
        </g>
      )}
      {setting === "home" && (
        <g>
          <rect x="250" y="34" width="150" height="110" rx="6" fill={place === "london" ? "#9fc6e8" : "#8fd0ff"} stroke="#f0ece4" strokeWidth="8" />
          <line x1="325" y1="34" x2="325" y2="144" stroke="#f0ece4" strokeWidth="5" />
          <circle cx="370" cy="64" r="12" fill="#ffe08a" />
          <rect x="20" y="40" width="160" height="60" rx="4" fill="#e9e2d6" opacity=".9" />
          <line x1="100" y1="40" x2="100" y2="100" stroke="#c8bba6" strokeWidth="3" />
          <rect x="470" y="40" width="150" height="60" rx="4" fill="#e9e2d6" opacity=".9" />
          <g transform="translate(560,170)">
            <rect x="-14" y="0" width="28" height="30" rx="4" fill="#c46a4a" />
            <ellipse cx="-10" cy="-8" rx="10" ry="16" fill="#3e8f4a" />
            <ellipse cx="10" cy="-10" rx="10" ry="18" fill="#4fa85a" />
          </g>
        </g>
      )}
      {setting === "park" && (
        <g>
          <circle cx="560" cy="60" r="28" fill="#ffe08a" className="ds-lamp" />
          <g className="ds-drift">
            <ellipse cx="200" cy="56" rx="40" ry="14" fill="#ffffff" opacity=".85" />
            <ellipse cx="232" cy="48" rx="28" ry="12" fill="#ffffff" opacity=".85" />
            <ellipse cx="430" cy="34" rx="30" ry="10" fill="#ffffff" opacity=".7" />
          </g>
          <rect x="0" y="180" width="640" height="180" fill={place === "london" ? "#6fbf5a" : "#9bc95a"} />
          {[60, 330, 600].map((x) => (
            <g key={x}>
              <rect x={x - 8} y="110" width="16" height="80" fill="#7a5030" />
              <circle cx={x} cy="100" r="44" fill="#3e8f4a" />
              <circle cx={x - 24} cy="120" r="28" fill="#4fa85a" />
            </g>
          ))}
        </g>
      )}
      {setting === "party" && (
        <g>
          <path d="M0,20 Q160,70 320,20 Q480,70 640,20" stroke="#f5efe0" strokeWidth="2" fill="none" />
          {Array.from({ length: 12 }, (_, i) => {
            const x = 25 + i * 52;
            const y = 20 + (i % 6 < 3 ? (i % 3) * 14 : (2 - (i % 3)) * 14);
            return <path key={i} d={`M${x - 12},${y} L${x + 12},${y} L${x},${y + 22} Z`} fill={["#f472b6", "#fbbf24", "#38bdf8", "#4ade80"][i % 4]} />;
          })}
          {[90, 560].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="150" x2={x + 6} y2="96" stroke="#ddd" strokeWidth="1.5" />
              <ellipse cx={x + 6} cy="80" rx="18" ry="22" fill={i ? "#38bdf8" : "#f472b6"} />
            </g>
          ))}
          <circle cx="320" cy="60" r="16" fill="#cfd8e3" className="ds-lamp" />
          <circle cx="320" cy="60" r="16" fill="url(#ds-glow)" />
        </g>
      )}
      {/* The companion, seated opposite */}
      <g className={`ds-comp ${companionMood}`} transform="translate(470,170)">
        <path d="M-62,110 Q-60,40 0,34 Q60,40 62,110 Z" fill={companion === "woman" ? "#3f8f7a" : "#4e6db5"} />
        <rect x="-11" y="18" width="22" height="20" fill={skinC} />
        <g className="ds-head">
          {companion === "woman" ? <path d="M-40,10 Q-46,-48 0,-50 Q46,-48 40,10 Q44,40 30,52 L-30,52 Q-44,40 -40,10 Z" fill="#2b1a14" /> : null}
          <ellipse cx="0" cy="-6" rx="33" ry="38" fill={skinC} />
          {companion === "woman" ? (
            <path d="M-34,-14 Q-30,-46 0,-46 Q30,-46 34,-14 Q20,-30 0,-28 Q-20,-30 -34,-14 Z" fill="#2b1a14" />
          ) : (
            <>
              <path d="M-33,-16 Q-30,-48 0,-46 Q30,-48 33,-16 Q14,-32 -33,-16 Z" fill="#6b4a2b" />
              <path d="M-22,22 Q0,40 22,22 Q20,32 0,36 Q-20,32 -22,22 Z" fill="#6b4a2b" opacity=".85" />
            </>
          )}
          <g className="ds-cbrows" transform={companionMood === "surprised" || companionMood === "listen" ? "translate(0,-5)" : undefined}>
            <path d="M-20,-20 Q-13,-24 -6,-21" stroke="#2b1a14" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            <path d={companionMood === "puzzled" ? "M6,-25 Q13,-28 20,-23" : "M6,-21 Q13,-24 20,-20"} stroke="#2b1a14" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          </g>
          <g className="ds-eyes">
            <ellipse cx="-12" cy="-8" rx="4" ry={companionMood === "surprised" ? 6 : 5} fill="#2a1b17" />
            <ellipse cx="12" cy="-8" rx="4" ry={companionMood === "surprised" ? 6 : 5} fill="#2a1b17" />
          </g>
          {companionMood === "happy" && (
            <>
              <circle cx="-20" cy="6" r="6" fill="#ff8a8a" opacity=".35" />
              <circle cx="20" cy="6" r="6" fill="#ff8a8a" opacity=".35" />
            </>
          )}
          <g transform="translate(0,14)">{mouth(talk.c, companionMood)}</g>
        </g>
      </g>

      {/* The waiter (barista, barman), standing at your table: only when he speaks in this scene */}
      {third && (
      <g className={`ds-waiter ${waiterMood}`} transform="translate(150,150)">
        <path d="M-58,210 L-52,70 Q-50,40 0,36 Q50,40 52,70 L58,210 Z" fill="#f7f7f7" />
        <path d="M-48,72 Q-44,46 -14,40 L0,96 L14,40 Q44,46 48,72 L50,210 L-50,210 Z" fill={STAFF[setting]} />
        <path d="M-6,42 L0,56 L6,42 Z" fill="#8a1c2b" />
        <rect x="-44" y="140" width="88" height="80" rx="6" fill="#ffffff" opacity=".95" />
        <g transform="translate(54,104) rotate(-12)">
          <rect x="-14" y="-18" width="28" height="36" rx="3" fill="#fffbe8" stroke="#c9bfa5" />
          <line x1="-8" y1="-8" x2="8" y2="-8" stroke="#c9bfa5" strokeWidth="2" />
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#c9bfa5" strokeWidth="2" />
        </g>
        <rect x="-11" y="18" width="22" height="22" fill={skinW} />
        <g className="ds-head">
          <ellipse cx="0" cy="-8" rx="34" ry="39" fill={skinW} />
          <path d="M-34,-14 Q-32,-52 0,-50 Q32,-52 34,-14 Q26,-34 0,-36 Q-26,-34 -34,-14 Z" fill="#1f1714" />
          <path d="M-16,20 Q0,26 16,20 Q8,30 0,30 Q-8,30 -16,20 Z" fill="#1f1714" opacity=".9" />
          <g className="ds-brows">
            <path d="M-21,-21 Q-14,-26 -6,-24" stroke="#1f1714" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d={waiterMood === "puzzled" ? "M6,-30 Q13,-34 21,-29" : "M6,-24 Q14,-26 21,-21"} stroke="#1f1714" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
          <g className="ds-eyes">
            <ellipse cx="-12" cy="-10" rx="4" ry="5" fill="#2a1b17" />
            <ellipse cx="12" cy="-10" rx="4" ry="5" fill="#2a1b17" />
          </g>
          <g transform="translate(0,10)">{mouth(talk.w, waiterMood)}</g>
        </g>
        {waiterMood === "puzzled" && (
          <text x="40" y="-46" fontSize="34" fontWeight="900" fill="#ffd166">
            ?
          </text>
        )}
      </g>
      )}

      {/* Life on the left when there's no waiter (17 Dec: "the left side feels empty") */}
      {!third && setting === "home" && (
        <g transform="translate(110,214)" aria-hidden="true">
          <path className="ds-tail" d="M26,30 Q52,24 48,-4" stroke="#3a3a3a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="22" rx="30" ry="26" fill="#3a3a3a" />
          <circle cx="0" cy="-14" r="20" fill="#3a3a3a" />
          <path d="M-18,-24 L-14,-44 L-4,-30 Z M18,-24 L14,-44 L4,-30 Z" fill="#3a3a3a" />
          <g className="ds-eyes">
            <ellipse cx="-7" cy="-15" rx="3" ry="4" fill="#ffd166" />
            <ellipse cx="7" cy="-15" rx="3" ry="4" fill="#ffd166" />
          </g>
          <path d="M-3,-7 L3,-7 L0,-4 Z" fill="#f9a8d4" />
        </g>
      )}
      {!third && setting === "park" && (
        <g transform="translate(120,212)" aria-hidden="true">
          <path className="ds-tail fast" d="M30,26 Q54,14 50,-6" stroke="#c98b4a" strokeWidth="8" fill="none" strokeLinecap="round" />
          <ellipse cx="4" cy="26" rx="34" ry="24" fill="#c98b4a" />
          <ellipse cx="-8" cy="-12" rx="22" ry="20" fill="#c98b4a" />
          <ellipse cx="-26" cy="-8" rx="9" ry="16" fill="#8a5a2b" />
          <ellipse cx="10" cy="-8" rx="9" ry="16" fill="#8a5a2b" />
          <g className="ds-eyes">
            <circle cx="-15" cy="-14" r="3" fill="#2a1b17" />
            <circle cx="0" cy="-14" r="3" fill="#2a1b17" />
          </g>
          <ellipse cx="-8" cy="-3" rx="5" ry="4" fill="#2a1b17" />
          <path className="ds-pant" d="M-8,4 Q-8,12 -4,12 Q0,12 0,5" fill="#f9a8d4" />
        </g>
      )}
      {!third && setting === "party" && (
        <g transform="translate(130,170)" opacity=".55" aria-hidden="true">
          <g className="ds-dance">
            <circle cx="0" cy="-30" r="22" fill="#1a0f2e" />
            <path d="M-34,90 Q-36,10 0,4 Q36,10 34,90 Z" fill="#1a0f2e" />
            <path d="M-30,20 L-58,-20" stroke="#1a0f2e" strokeWidth="12" strokeLinecap="round" />
            <path d="M30,20 L52,-14" stroke="#1a0f2e" strokeWidth="12" strokeLinecap="round" />
          </g>
        </g>
      )}
      {setting === "party" && (
        <g aria-hidden="true">
          <circle className="ds-disco" cx="320" cy="60" r="70" fill="#f472b6" opacity="0" />
          <circle className="ds-disco" style={{ animationDelay: "1.5s" }} cx="320" cy="60" r="70" fill="#38bdf8" opacity="0" />
        </g>
      )}
      {/* The table (or picnic blanket), from your seat */}
      <path d="M40,268 Q320,232 600,268 L640,360 L0,360 Z" fill={SURFACE[setting]} />
      {setting === "park" && <path d="M40,268 Q320,232 600,268 L640,360 L0,360 Z" fill="none" stroke="#fff" strokeWidth="10" strokeDasharray="22 22" opacity=".55" />}
      <path d="M40,268 Q320,232 600,268" stroke={setting === "pub" ? "#4a2e18" : "#d9cfbf"} strokeWidth="4" fill="none" />
      {/* Your side of the table fills as the scene goes on (17 Dec: props that follow the 4 turns) */}
      {setting !== "restaurant" && (
        <g>
          {setting === "pub" ? (
            <>
              {stage >= 1 && (
                <g className="ds-pop">
                  <path d="M220,300 L224,250 L252,250 L256,300 Z" fill="#c98b2b" />
                  <rect x="224" y="246" width="28" height="10" rx="3" fill="#f5efe0" />
                </g>
              )}
              {stage >= 2 && (
                <g className="ds-pop">
                  <path d="M96,318 L104,286 L146,286 L154,318 Z" fill="#e0453a" />
                  <rect x="112" y="296" width="26" height="10" rx="2" fill="#ffd166" />
                </g>
              )}
              {stage >= 4 && <rect className="ds-pop" x="300" y="300" width="46" height="30" rx="4" fill="#f5efe0" transform="rotate(-6 323 315)" />}
            </>
          ) : setting === "park" ? (
            <>
              <rect x="210" y="286" width="60" height="34" rx="6" fill="#c99a63" />
              <rect x="210" y="286" width="60" height="8" rx="4" fill="#a87a43" />
              {stage >= 1 && <circle className="ds-pop" cx="300" cy="306" r="12" fill="#e05252" />}
              {stage >= 2 && (
                <g className="ds-pop">
                  <path d="M80,330 L90,292 L150,292 L160,330 Z" fill="#b5833f" />
                  <path d="M92,292 Q120,262 148,292" stroke="#8a5a2b" strokeWidth="5" fill="none" />
                </g>
              )}
              {stage >= 3 && <ellipse className="ds-pop" cx="176" cy="320" rx="14" ry="9" fill="#ffd166" />}
            </>
          ) : (
            <>
              {stage >= 1 && (
                <g className="ds-pop">
                  <ellipse cx="230" cy="306" rx="34" ry="10" fill="#ffffff" stroke="#e3dccf" strokeWidth="2" />
                  <rect x="214" y="270" width="32" height="34" rx="6" fill={setting === "party" ? "#f472b6" : "#ffffff"} stroke="#e3dccf" strokeWidth="2" />
                  {setting !== "party" && (
                    <>
                      <path className="ds-steam" d="M224,264 Q218,254 224,244 Q230,234 224,224" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <path className="ds-steam" style={{ animationDelay: "1.2s" }} d="M236,264 Q230,254 236,244 Q242,234 236,224" stroke="#ffffff" strokeWidth="3" fill="none" strokeLinecap="round" />
                    </>
                  )}
                </g>
              )}
              {stage >= 2 && (
                <g className="ds-pop">
                  <ellipse cx="120" cy="318" rx="48" ry="14" fill="#ffffff" stroke="#e3dccf" strokeWidth="2" />
                  {setting === "party" ? (
                    <>
                      <rect x="92" y="280" width="56" height="34" rx="4" fill="#fbcfe8" />
                      <rect x="92" y="280" width="56" height="9" rx="4" fill="#f472b6" />
                      {[104, 120, 136].map((x) => (
                        <g key={x}>
                          <rect x={x - 2} y="264" width="4" height="16" fill="#fde68a" />
                          <path className="ds-flame" d={`M${x},254 Q${x + 4},261 ${x},265 Q${x - 4},261 ${x},254 Z`} fill="#ffb347" />
                        </g>
                      ))}
                    </>
                  ) : setting === "cafe" ? (
                    <>
                      {[0, 1, 2].map((i) => (
                        <rect key={i} x={86 + i * 6} y={300 - i * 8} width="60" height="9" rx="4.5" fill="#d9963f" transform={`rotate(${-8 + i * 6} 116 ${304 - i * 8})`} />
                      ))}
                    </>
                  ) : (
                    <>
                      <circle cx="106" cy="306" r="11" fill="#e05252" />
                      <circle cx="126" cy="302" r="11" fill="#8fd16a" />
                      <circle cx="142" cy="308" r="10" fill="#ffd166" />
                    </>
                  )}
                </g>
              )}
              {stage >= 4 && setting === "cafe" && <rect className="ds-pop" x="300" y="304" width="44" height="26" rx="4" fill="#f5efe0" transform="rotate(-6 322 317)" />}
            </>
          )}
        </g>
      )}
      {setting === "restaurant" && (
      <g transform="translate(320,252)">
        <rect x="-5" y="-30" width="10" height="30" rx="3" fill="#fff6dd" />
        <path className="ds-flame" d="M0,-44 Q7,-34 0,-30 Q-7,-34 0,-44 Z" fill="#ffb347" />
      </g>
      )}
      {/* Your side and theirs fill up as the meal goes on */}
      {setting === "restaurant" && stage >= 1 && (
        <g className="ds-pop">
          <path d="M210,300 L216,262 L236,262 L242,300 Z" fill="#cfe8ff" opacity=".85" />
        </g>
      )}
      {setting === "restaurant" && stage >= 2 && (
        <g className="ds-pop">
          <ellipse cx="320" cy="318" rx="70" ry="22" fill="#ffffff" stroke="#e3dccf" strokeWidth="3" />
          <ellipse cx="320" cy="314" rx="38" ry="11" fill={place === "london" ? "#d98b4a" : "#e0a84a"} />
          <ellipse cx="300" cy="310" rx="12" ry="5" fill="#6fae5a" />
          <ellipse cx="452" cy="268" rx="40" ry="10" fill="#ffffff" stroke="#e3dccf" strokeWidth="2" />
          <ellipse cx="452" cy="266" rx="22" ry="5" fill="#c46a4a" />
        </g>
      )}
      {setting === "restaurant" && stage >= 3 && (
        <g className="ds-pop">
          <rect x="520" y="292" width="70" height="40" rx="6" fill="#2a2a2a" transform="rotate(-8 555 312)" />
          <rect x="530" y="298" width="46" height="26" rx="3" fill="#f4efe6" transform="rotate(-8 555 312)" />
        </g>
      )}
      {setting === "restaurant" && stage >= 4 && (
        <g className="ds-pop">
          <rect x="96" y="300" width="44" height="58" rx="8" fill="#30343b" />
          <rect x="102" y="306" width="32" height="16" rx="2" fill="#8fe3b0" />
        </g>
      )}

      {/* Your companion's glass: raised to you when you nail a line */}
      <g transform={setting === "pub" ? "translate(432,252)" : setting === "restaurant" ? "translate(404,258)" : "translate(432,256)"} aria-hidden="true">
        <g className={`ds-cheers ${companionMood === "happy" ? "up" : ""}`}>
          {setting === "pub" ? (
            <path d="M-12,14 L-9,-22 L9,-22 L12,14 Z" fill="#c98b2b" />
          ) : setting === "cafe" || setting === "home" ? (
            <>
              <rect x="-11" y="-14" width="22" height="26" rx="5" fill="#ffffff" stroke="#e3dccf" strokeWidth="2" />
              <path d="M11,-8 Q19,-4 11,4" stroke="#e3dccf" strokeWidth="3" fill="none" />
            </>
          ) : setting === "park" ? (
            <>
              <rect x="-8" y="-20" width="16" height="32" rx="5" fill="#8fd16a" />
              <rect x="-5" y="-26" width="10" height="7" rx="2" fill="#2f6b4f" />
            </>
          ) : (
            <>
              <path d="M-10,-20 L10,-20 L6,6 L-6,6 Z" fill={setting === "party" ? "#38bdf8" : "#cfe8ff"} opacity=".9" />
              <rect x="-2" y="6" width="4" height="8" fill="#cfe8ff" />
            </>
          )}
          <circle cx="-14" cy="0" r="9" fill={companion === "woman" ? "#c98b63" : "#f0c9a5"} />
        </g>
      </g>

      {/* What's being said, by the speaker's head */}
      {bubble && (() => {
        const lines = wrap(bubble.text, 22, 3);
        const w = Math.max(...lines.map((l) => l.length)) * 8.4 + 30;
        const h = lines.length * 20 + 16;
        const byWaiter = bubble.who === "waiter" && third;
        const cx = byWaiter ? 225 : 462;
        const bottom = byWaiter ? 92 : 114;
        const tipX = byWaiter ? 170 : 470;
        return (
          <g className="ds-pop" key={bubble.text}>
            <rect x={cx - w / 2} y={bottom - h} width={w} height={h} rx="14" fill="#ffffff" opacity=".96" />
            <path d={`M${tipX - 8},${bottom - 1} L${tipX + 8},${bottom - 1} L${tipX},${bottom + 12} Z`} fill="#ffffff" opacity=".96" />
            {lines.map((l, i) => (
              <text key={i} x={cx} y={bottom - h + 26 + i * 20} textAnchor="middle" fontSize="15" fontWeight="700" fill="#2a1b2f">
                {l}
              </text>
            ))}
          </g>
        );
      })()}
      {/* What you just said, in your own bubble over the table */}
      {you &&
        (() => {
          const lines = wrap(you, 30, 2);
          const w = Math.max(...lines.map((l) => l.length)) * 8.2 + 30;
          const h = lines.length * 19 + 14;
          return (
            <g className="ds-pop" key={`you-${you}`}>
              <rect x={320 - w / 2} y={344 - h} width={w} height={h} rx="12" fill="#f472b6" opacity=".95" />
              {lines.map((l, i) => (
                <text key={i} x="320" y={344 - h + 22 + i * 19} textAnchor="middle" fontSize="14" fontWeight="800" fill="#2a0f1f">
                  {l}
                </text>
              ))}
            </g>
          );
        })()}
    </svg>
  );
}
