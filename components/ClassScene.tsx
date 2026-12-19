"use client";
/**
 * The classroom, drawn (19 Dec, the owner's mock-up): the teacher stands by the whiteboard and points at it while she
 * talks about a line on it; she thinks while you ask and nods when she answers. The board itself is real text laid
 * over the drawn whiteboard on wide screens (tap a line to hear it), and sits under the picture on phones. Static
 * drawing plus CSS movement only (no blur, no per-frame JavaScript).
 */
import type { ReactNode } from "react";
import type { Look, Pose } from "@/content/films";
import { Person } from "./FilmStage";

export const TEACHERS: Record<"es" | "en", Look> = {
  es: { name: "Marta", skin: "#8d5a3b", hair: "#1a120d", hairStyle: "curly", jacket: "#b45309", trousers: "#1f2937", glasses: true },
  en: { name: "Ellie", skin: "#f1c9a5", hair: "#c9963f", hairStyle: "ponytail", jacket: "#0f766e", trousers: "#334155" },
};

export default function ClassScene({ lang, pose, talking, board, label }: { lang: "es" | "en"; pose: Pose; talking: boolean; board: ReactNode; label: string }) {
  const look = TEACHERS[lang];
  return (
    <div className="cls-scene">
      <svg viewBox="0 0 800 420" className="cls-scene-svg" role="img" aria-label={label}>
        {/* the room */}
        <rect width="800" height="420" fill="#f1e4c9" />
        <rect y="330" width="800" height="90" fill="#c89f74" />
        <rect y="326" width="800" height="6" fill="#a87f55" />
        {/* window */}
        <rect x="24" y="40" width="150" height="120" rx="6" fill="#ffffff" />
        <rect x="32" y="48" width="134" height="104" fill="#a7d3ef" />
        <path d="M99 48 V152 M32 100 H166" stroke="#ffffff" strokeWidth="6" />
        <ellipse cx="70" cy="80" rx="22" ry="7" fill="#ffffff" opacity=".85" />
        {/* shelf with books */}
        <rect x="24" y="200" width="150" height="8" fill="#8a5a3c" />
        {["#e76f51", "#2a9d8f", "#e9c46a", "#264653", "#f4a261"].map((c, k) => (
          <rect key={c} x={34 + k * 22} y={162 + (k % 2) * 6} width="16" height={38 - (k % 2) * 6} rx="2" fill={c} />
        ))}
        {/* the whiteboard */}
        <rect x="262" y="30" width="520" height="292" rx="10" fill="#7a5a3c" />
        <rect x="272" y="40" width="500" height="272" rx="6" fill="#fbfbf7" />
        <rect x="420" y="312" width="200" height="8" rx="3" fill="#9ca3af" />
        <rect x="436" y="306" width="30" height="7" rx="2" fill="#2563eb" />
        <rect x="474" y="306" width="30" height="7" rx="2" fill="#dc2626" />
        {/* plant */}
        <path d="M735 330 h40 l-6 -38 h-28 z" fill="#b45309" />
        <path d="M755 292 q-24 -40 -6 -70 q8 30 6 70 q14 -44 36 -54 q-12 30 -36 54" fill="#3f8f3a" />
        {/* the teacher */}
        <Person look={look} a={{ x: 190, facing: 1, pose, talking, walking: false }} />
      </svg>
      <div className="cls-scene-board">{board}</div>
    </div>
  );
}
