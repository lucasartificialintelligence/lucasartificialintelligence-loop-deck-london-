"use client";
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
import type { Voice } from "@/lib/types";

export type Mood = "idle" | "happy" | "puzzled" | "nod";

export default function DinnerScene({
  waiterVoice,
  companionVoice,
  companion,
  waiterMood,
  companionMood,
  bubble,
  stage,
  place,
}: {
  waiterVoice: Voice;
  companionVoice: Voice;
  companion: "woman" | "man";
  waiterMood: Mood;
  companionMood: Mood;
  bubble: string | null;
  /** How far the meal has gone: 0 menu, 1 drinks, 2 food, 3 bill, 4 card machine. */
  stage: number;
  place: "london" | "spain";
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
    ) : mood === "puzzled" ? (
      <path d="M-6,2 Q0,-2 6,3" stroke="#5b1f24" strokeWidth="3" fill="none" strokeLinecap="round" />
    ) : (
      <path d="M-6,0 Q0,4 6,0" stroke="#5b1f24" strokeWidth="3" fill="none" strokeLinecap="round" />
    );
  return (
    <svg className="dscene" viewBox="0 0 640 360" role="img" aria-label={place === "london" ? "Un restaurante en Londres: el camarero junto a tu mesa y tu acompañante enfrente" : "A restaurant in Spain: the waiter at your table and your companion opposite"}>
      <defs>
        <linearGradient id="ds-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={place === "london" ? "#3b2a4f" : "#5a3424"} />
          <stop offset="1" stopColor={place === "london" ? "#24183a" : "#3a2018"} />
        </linearGradient>
        <radialGradient id="ds-glow" cx="0.5" cy="0.3" r="0.6">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* The room: wall, window, lamps */}
      <rect width="640" height="360" fill="url(#ds-wall)" />
      <rect width="640" height="360" fill="url(#ds-glow)" />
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
      {[120, 520].map((x) => (
        <g key={x}>
          <line x1={x} y1="0" x2={x} y2="40" stroke="#1a1020" strokeWidth="2" />
          <path d={`M${x - 18},52 Q${x},28 ${x + 18},52 Z`} fill="#f3c26b" />
          <circle cx={x} cy="56" r="6" fill="#fff1c9" className="ds-lamp" />
        </g>
      ))}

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
          <g className="ds-eyes">
            <ellipse cx="-12" cy="-8" rx="4" ry="5" fill="#2a1b17" />
            <ellipse cx="12" cy="-8" rx="4" ry="5" fill="#2a1b17" />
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

      {/* The waiter, standing at your table */}
      <g className={`ds-waiter ${waiterMood}`} transform="translate(150,150)">
        <path d="M-58,210 L-52,70 Q-50,40 0,36 Q50,40 52,70 L58,210 Z" fill="#f7f7f7" />
        <path d="M-48,72 Q-44,46 -14,40 L0,96 L14,40 Q44,46 48,72 L50,210 L-50,210 Z" fill="#1f2230" />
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

      {/* The table, from your seat */}
      <path d="M40,268 Q320,232 600,268 L640,360 L0,360 Z" fill="#f4efe6" />
      <path d="M40,268 Q320,232 600,268" stroke="#d9cfbf" strokeWidth="4" fill="none" />
      <g transform="translate(320,252)">
        <rect x="-5" y="-30" width="10" height="30" rx="3" fill="#fff6dd" />
        <path className="ds-flame" d="M0,-44 Q7,-34 0,-30 Q-7,-34 0,-44 Z" fill="#ffb347" />
      </g>
      {/* Your side and theirs fill up as the meal goes on */}
      {stage >= 1 && (
        <g className="ds-pop">
          <path d="M210,300 L216,262 L236,262 L242,300 Z" fill="#cfe8ff" opacity=".85" />
          <path d="M410,262 L414,240 L428,240 L432,262 Z" fill="#cfe8ff" opacity=".8" />
        </g>
      )}
      {stage >= 2 && (
        <g className="ds-pop">
          <ellipse cx="320" cy="318" rx="70" ry="22" fill="#ffffff" stroke="#e3dccf" strokeWidth="3" />
          <ellipse cx="320" cy="314" rx="38" ry="11" fill={place === "london" ? "#d98b4a" : "#e0a84a"} />
          <ellipse cx="300" cy="310" rx="12" ry="5" fill="#6fae5a" />
          <ellipse cx="452" cy="268" rx="40" ry="10" fill="#ffffff" stroke="#e3dccf" strokeWidth="2" />
          <ellipse cx="452" cy="266" rx="22" ry="5" fill="#c46a4a" />
        </g>
      )}
      {stage >= 3 && (
        <g className="ds-pop">
          <rect x="520" y="292" width="70" height="40" rx="6" fill="#2a2a2a" transform="rotate(-8 555 312)" />
          <rect x="530" y="298" width="46" height="26" rx="3" fill="#f4efe6" transform="rotate(-8 555 312)" />
        </g>
      )}
      {stage >= 4 && (
        <g className="ds-pop">
          <rect x="96" y="300" width="44" height="58" rx="8" fill="#30343b" />
          <rect x="102" y="306" width="32" height="16" rx="2" fill="#8fe3b0" />
        </g>
      )}

      {/* The companion's gentle word */}
      {bubble && (
        <g className="ds-pop" transform="translate(470,64)">
          <rect x="-110" y="-30" width="220" height="44" rx="14" fill="#ffffff" />
          <path d="M-6,14 L6,14 L0,26 Z" fill="#ffffff" />
          <text x="0" y="-2" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2a1b2f">
            {bubble.length > 30 ? bubble.slice(0, 29) + "…" : bubble}
          </text>
        </g>
      )}
    </svg>
  );
}
