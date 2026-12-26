"use client";
import "@/styles/feat-gc.css";
/** The picture cards for GCSE practice (19 Dec): drawn scenes, never photos of real people. */
import { memo } from "react";
import type { Look } from "@/content/films";
import { Person } from "./FilmStage";

const P: Record<string, Look> = {
  mum: { name: "", skin: "#e3a77c", hair: "#3b2416", hairStyle: "bob", jacket: "#2a9d8f", trousers: "#264653" },
  dad: { name: "", skin: "#b9825a", hair: "#1c1414", hairStyle: "short", jacket: "#e76f51", trousers: "#3d5a80", beard: true },
  kid: { name: "", skin: "#f2c9a6", hair: "#c4622d", hairStyle: "ponytail", jacket: "#e9c46a", trousers: "#264653" },
  teen: { name: "", skin: "#8d5a3b", hair: "#1a120d", hairStyle: "curly", jacket: "#7c3aed", trousers: "#111827", glasses: true },
  teacher: { name: "", skin: "#d9a066", hair: "#2a1a10", hairStyle: "bob", jacket: "#9d2449", trousers: "#2b2d42", glasses: true },
  pupil2: { name: "", skin: "#f1c9a5", hair: "#c9963f", hairStyle: "short", jacket: "#1d4ed8", trousers: "#334155" },
};

function Picnic() {
  return (
    <>
      <rect width="800" height="420" fill="#a7d3ef" />
      <circle cx="680" cy="70" r="36" fill="#ffd166" />
      <ellipse cx="200" cy="80" rx="60" ry="18" fill="#fff" opacity=".9" />
      <rect y="250" width="800" height="170" fill="#7cb518" />
      {[90, 720].map((x) => (
        <g key={x}>
          <rect x={x - 8} y="150" width="16" height="110" fill="#6b4f3a" />
          <circle cx={x} cy="140" r="56" fill="#3f8f3a" />
        </g>
      ))}
      <path d="M240 330 L560 330 L600 400 L200 400 Z" fill="#e63946" />
      <path d="M280 330 v70 M360 330 v70 M440 330 v70 M520 330 v70" stroke="#fff" strokeWidth="6" opacity=".6" />
      <rect x="360" y="318" width="70" height="40" rx="6" fill="#8a5a3c" />
      <circle cx="470" cy="350" r="14" fill="#fff" />
      <circle cx="330" cy="355" r="12" fill="#ffd166" />
      <Person look={P.mum!} a={{ x: 230, facing: 1, pose: "laugh", talking: false, walking: false }} />
      <Person look={P.kid!} a={{ x: 400, facing: 1, pose: "wave", talking: false, walking: false }} />
      <Person look={P.dad!} a={{ x: 600, facing: -1, pose: "point-left", talking: false, walking: false }} />
    </>
  );
}

function Station() {
  return (
    <>
      <rect width="800" height="420" fill="#dbe4ee" />
      {Array.from({ length: 9 }, (_, k) => (
        <path key={k} d={`M${k * 100 - 50} 110 q50 -80 100 0`} stroke="#475569" strokeWidth="6" fill="none" />
      ))}
      <rect y="108" width="800" height="8" fill="#475569" />
      <rect x="40" y="190" width="460" height="100" rx="16" fill="#1d4ed8" />
      <rect x="40" y="262" width="460" height="10" fill="#fbbf24" />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <rect key={k} x={58 + k * 62} y="208" width="44" height="34" rx="4" fill="#dbeafe" />
      ))}
      <rect x="540" y="140" width="200" height="60" rx="6" fill="#111827" />
      {[0, 1, 2].map((r) => (
        <rect key={r} x="552" y={150 + r * 16} width={120 + (r % 2) * 40} height="8" fill="#fbbf24" />
      ))}
      <rect y="300" width="800" height="120" fill="#9ca3af" />
      <rect y="300" width="800" height="6" fill="#fbbf24" />
      <rect x="350" y="330" width="44" height="46" rx="6" fill="#b45309" />
      <rect x="364" y="322" width="16" height="10" rx="3" fill="#7c2d12" />
      <rect x="560" y="320" width="50" height="56" rx="6" fill="#0f766e" />
      <rect x="576" y="312" width="18" height="10" rx="3" fill="#134e4a" />
      <Person look={P.teen!} a={{ x: 300, facing: 1, pose: "point-ahead", talking: false, walking: false }} />
      <Person look={P.mum!} a={{ x: 500, facing: -1, pose: "think", talking: false, walking: false }} />
    </>
  );
}

function Classroom() {
  return (
    <>
      <rect width="800" height="420" fill="#f1e4c9" />
      <rect x="60" y="40" width="380" height="190" rx="8" fill="#7a5a3c" />
      <rect x="70" y="50" width="360" height="170" rx="4" fill="#fbfbf7" />
      <path d="M100 90 h200 M100 130 h260 M100 170 h150" stroke="#1e3a8a" strokeWidth="6" strokeLinecap="round" opacity=".5" />
      <rect x="560" y="50" width="160" height="120" rx="6" fill="#fff" />
      <rect x="568" y="58" width="144" height="104" fill="#a7d3ef" />
      <rect y="330" width="800" height="90" fill="#c89f74" />
      <rect x="430" y="300" width="260" height="16" rx="4" fill="#8a5a3c" />
      <rect x="450" y="316" width="10" height="60" fill="#6b4f3a" />
      <rect x="660" y="316" width="10" height="60" fill="#6b4f3a" />
      <rect x="480" y="288" width="60" height="12" fill="#fff" />
      <rect x="580" y="288" width="50" height="12" fill="#ffd166" />
      <Person look={P.teacher!} a={{ x: 180, facing: -1, pose: "point-left", talking: false, walking: false }} />
      <Person look={P.pupil2!} a={{ x: 470, facing: 1, pose: "think", talking: false, walking: false }} />
      <Person look={P.teen!} a={{ x: 650, facing: -1, pose: "wave", talking: false, walking: false }} />
    </>
  );
}

function GcseScene({ scene, label }: { scene: "picnic" | "station" | "classroom"; label: string }) {
  return (
    <svg viewBox="0 0 800 420" preserveAspectRatio="xMidYMax slice" className="gc-scene" role="img" aria-label={label}>
      {scene === "picnic" ? <Picnic /> : scene === "station" ? <Station /> : <Classroom />}
    </svg>
  );
}
export default memo(GcseScene);
