"use client";
/**
 * The storyteller (18 Dec, the owner: "I want it to look like this", a bilingual picture book): a warm, flat drawing of
 * the narrator facing you, in the story's place. Our own drawing: two narrators, five places. The mouth moves with the
 * device's voice, the eyes blink, and a small wave says hello. No photos, no borrowed artwork.
 */
import { useEffect, useState } from "react";
import { onVoice } from "@/lib/audio";
import type { Setting } from "@/content/roleplays-types";

const WALL: Record<Setting, [string, string]> = {
  home: ["#fbe3b8", "#f3c98a"],
  cafe: ["#f6d6b3", "#e9b98c"],
  restaurant: ["#f4d2c2", "#e7ad98"],
  pub: ["#ecd4b0", "#d9b383"],
  park: ["#cfe8f6", "#a9d4ee"],
  party: ["#f3d4ef", "#ddb2e6"],
};

function Backdrop({ setting }: { setting: Setting }) {
  if (setting === "park")
    return (
      <g>
        <rect x="0" y="230" width="600" height="90" fill="#9fd28a" />
        <circle cx="520" cy="60" r="30" fill="#fde68a" />
        {[70, 170, 450].map((x, i) => (
          <g key={x} transform={`translate(${x} ${120 + (i % 2) * 14})`}>
            <rect x="-7" y="40" width="14" height="80" rx="4" fill="#8b5e34" />
            <circle cx="0" cy="30" r="46" fill="#6cbf6a" />
            <circle cx="-26" cy="48" r="28" fill="#5aae5a" />
          </g>
        ))}
        <rect x="380" y="232" width="120" height="10" rx="4" fill="#a16207" />
        <rect x="390" y="242" width="8" height="26" fill="#7c4a12" />
        <rect x="482" y="242" width="8" height="26" fill="#7c4a12" />
      </g>
    );
  const wood = "#c98b4a";
  return (
    <g>
      <rect x="0" y="250" width="600" height="70" fill="#e7b77a" />
      {/* window */}
      <g transform="translate(150 70)">
        <rect width="170" height="120" rx="6" fill="#fff3d6" stroke={wood} strokeWidth="8" />
        <rect x="8" y="8" width="154" height="104" fill="#bfe3f5" />
        <circle cx="50" cy="80" r="30" fill="#8ccf7e" />
        <circle cx="120" cy="86" r="24" fill="#7cc06e" />
        <line x1="85" y1="0" x2="85" y2="120" stroke={wood} strokeWidth="6" />
      </g>
      {/* shelf */}
      <rect x="30" y="60" width="100" height="8" rx="3" fill={wood} />
      {["#ef8a6b", "#7aa7d9", "#f2c14e", "#8fbf7f"].map((c, i) => (
        <rect key={c} x={38 + i * 16} y={28 - (i % 2) * 6} width="12" height={32 + (i % 2) * 6} rx="2" fill={c} />
      ))}
      {setting === "cafe" && (
        <g>
          <rect x="400" y="190" width="200" height="70" fill="#a8693a" />
          <rect x="400" y="182" width="200" height="12" rx="4" fill="#7c4a12" />
          {[430, 470, 510].map((x) => (
            <g key={x}>
              <rect x={x} y="160" width="22" height="24" rx="4" fill="#fff" />
              <path d={`M${x + 22} 166 q10 6 0 12`} stroke="#fff" strokeWidth="3" fill="none" />
            </g>
          ))}
        </g>
      )}
      {setting === "restaurant" && (
        <g>
          <line x1="470" y1="0" x2="470" y2="60" stroke="#7c4a12" strokeWidth="3" />
          <path d="M440 60 h60 l-12 26 h-36 z" fill="#f59e0b" />
          <rect x="400" y="215" width="190" height="14" rx="4" fill="#fff" />
          <rect x="420" y="229" width="10" height="40" fill="#7c4a12" />
          <rect x="560" y="229" width="10" height="40" fill="#7c4a12" />
        </g>
      )}
      {setting === "party" && (
        <g>
          <path d="M0 20 Q150 60 300 20 T600 20" stroke="#7c3aed" strokeWidth="2" fill="none" />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M${i * 50 + 10} ${24 + Math.sin(i) * 6} l14 0 l-7 18 z`} fill={["#f472b6", "#34d399", "#fbbf24", "#60a5fa"][i % 4]} />
          ))}
          <circle cx="500" cy="140" r="22" fill="#f472b6" />
          <circle cx="540" cy="120" r="20" fill="#60a5fa" />
          <line x1="500" y1="162" x2="510" y2="250" stroke="#999" />
          <line x1="540" y1="140" x2="520" y2="250" stroke="#999" />
        </g>
      )}
      {(setting === "home" || setting === "pub") && (
        <g>
          <rect x="420" y="160" width="140" height="100" rx="6" fill={wood} />
          <rect x="430" y="172" width="56" height="36" rx="3" fill="#d9a066" />
          <rect x="494" y="172" width="56" height="36" rx="3" fill="#d9a066" />
          <path d="M470 150 q-14 -40 6 -50 q10 22 -6 50" fill="#6cbf6a" />
          <rect x="458" y="146" width="24" height="16" rx="3" fill="#c2410c" />
        </g>
      )}
    </g>
  );
}

export default function StoryScene({ setting, look, talking: forced }: { setting: Setting; look: 0 | 1; talking?: boolean }) {
  const [open, setOpen] = useState(0);
  const [blink, setBlink] = useState(false);
  useEffect(() => onVoice((level) => setOpen(level)), []);
  useEffect(() => {
    const id = setInterval(() => (setBlink(true), setTimeout(() => setBlink(false), 140)), 3800);
    return () => clearInterval(id);
  }, []);
  const talking = (forced ?? false) || open > 0;
  const [w1, w2] = WALL[setting];
  const shirt = look === 0 ? "#f59e0b" : "#14b8a6";
  const hair = look === 0 ? "#5b3a29" : "#2f2a26";
  const skin = look === 0 ? "#f2c9a0" : "#d9a77c";
  return (
    <svg viewBox="0 0 600 320" className="story-scene" role="img" aria-label="The storyteller">
      <defs>
        <linearGradient id={`wall-${setting}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={w1} />
          <stop offset="1" stopColor={w2} />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#fff8e7" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff8e7" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="320" fill={`url(#wall-${setting})`} />
      <Backdrop setting={setting} />
      <rect width="600" height="320" fill="url(#glow)" />
      {/* the narrator, facing you */}
      <g transform="translate(300 -44) scale(1.26)" className={talking ? "story-teller talking" : "story-teller"}>
        <path d="M-70 320 q0 -92 70 -100 q70 8 70 100 z" fill={shirt} stroke="#3b2a1f" strokeWidth="3" />
        <path d="M-58 250 q-26 30 -20 70" stroke="#3b2a1f" strokeWidth="3" fill="none" />
        {/* the waving arm */}
        <g className="story-wave">
          <path d="M58 248 q34 -10 44 -52" stroke={shirt} strokeWidth="18" strokeLinecap="round" fill="none" />
          <circle cx="104" cy="190" r="13" fill={skin} stroke="#3b2a1f" strokeWidth="3" />
        </g>
        <rect x="-12" y="196" width="24" height="26" fill={skin} />
        {look === 0 ? (
          <g>
            <circle cx="0" cy="68" r="26" fill={hair} />
            <ellipse cx="0" cy="140" rx="70" ry="74" fill={hair} />
          </g>
        ) : (
          <ellipse cx="0" cy="128" rx="68" ry="72" fill={hair} />
        )}
        <ellipse cx="0" cy="146" rx="60" ry="64" fill={skin} stroke="#3b2a1f" strokeWidth="3" />
        {look === 0 ? <path d="M-60 132 q20 -50 60 -46 q40 -4 60 46 q-30 -24 -60 -22 q-30 -2 -60 22" fill={hair} /> : <path d="M-62 128 q10 -48 62 -48 q52 0 62 48 q-24 -20 -62 -20 q-38 0 -62 20" fill={hair} />}
        {/* eyes: smiling arcs, closed for a blink */}
        {blink ? (
          <g stroke="#3b2a1f" strokeWidth="4" strokeLinecap="round">
            <line x1="-30" y1="146" x2="-14" y2="146" />
            <line x1="14" y1="146" x2="30" y2="146" />
          </g>
        ) : (
          <g fill="#3b2a1f">
            <ellipse cx="-22" cy="144" rx="6" ry="8" />
            <ellipse cx="22" cy="144" rx="6" ry="8" />
            <circle cx="-20" cy="141" r="2" fill="#fff" />
            <circle cx="24" cy="141" r="2" fill="#fff" />
          </g>
        )}
        <circle cx="-38" cy="166" r="8" fill="#f9a8a8" opacity=".6" />
        <circle cx="38" cy="166" r="8" fill="#f9a8a8" opacity=".6" />
        {talking ? <ellipse cx="0" cy="178" rx="13" ry={6 + 6 * Math.min(1, open || 0.6)} fill="#7f1d1d" stroke="#3b2a1f" strokeWidth="3" /> : <path d="M-16 172 q16 14 32 0" stroke="#3b2a1f" strokeWidth="4" fill="none" strokeLinecap="round" />}
      </g>
    </svg>
  );
}
