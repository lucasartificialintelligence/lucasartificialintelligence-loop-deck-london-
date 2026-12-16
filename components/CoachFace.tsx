"use client";
/**
 * The coach's face: a drawn London AI coach (no photo, no real person, nothing streamed), animated on the phone at no
 * cost and offline. Not a volume meter but a pronunciation mirror:
 *
 *   mouth      shapes from the words being spoken (lib/visemes.ts): th between the teeth, f/v on the lip, round oo,
 *              wide ee, closed m/b/p; a steady talking rhythm for recorded lines
 *   reactions  it nods and its eyes widen the moment your voice comes in; tilts its head while you think; smiles and
 *              raises its brows when you nail one
 *   cue        before a tricky sound, it holds where the sound lives (th, dark l, the London t, h, s)
 *   halo       the London line's pitch curve traced around the ring, so you can match the melody, not just the words
 *   tap        on an x-ray, tap the face to zoom in and hear it again at 0.75×
 */
import { useEffect, useRef, useState } from "react";
import { onMic, onVoice } from "@/lib/audio";
import type { Viseme } from "@/lib/visemes";
import type { Tag } from "@/lib/types";

export type MouthShape = Tag | null;
export type Mood = "neutral" | "happy";

export default function CoachFace({ listening, shape, mood = "neutral", halo, onTap, zoom = false, size = 150 }: { listening: boolean; shape: MouthShape; mood?: Mood; halo?: (number | null)[] | null; onTap?: () => void; zoom?: boolean; size?: number }) {
  const [open, setOpen] = useState(0);
  const [vis, setVis] = useState<Viseme>("rest");
  const [mic, setMic] = useState(0);
  const target = useRef(0);
  const queue = useRef<Viseme[]>([]);
  useEffect(() => {
    const offV = onVoice((lv, _who, shapes) => {
      target.current = lv;
      if (shapes) queue.current = [...shapes];
      if (lv === 0) queue.current = [];
    });
    const offM = onMic((lv) => setMic((m) => (Math.abs(m - lv) > 0.005 ? lv : m)));
    let raf = 0;
    let cur = 0;
    let last = 0;
    const tick = (t: number) => {
      cur += (target.current - cur) * (target.current > cur ? 0.5 : 0.18);
      target.current *= 0.9;
      setOpen((o) => (Math.abs(o - cur) > 0.01 ? cur : o));
      // One mouth shape every ~80 ms through the current word.
      if (t - last > 80) {
        last = t;
        setVis(queue.current.shift() ?? (cur > 0.15 ? "open" : "rest"));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => (offV(), offM(), cancelAnimationFrame(raf));
  }, []);

  const speakingIn = listening && mic > 0.02;
  const thinking = listening && !speakingIn;
  const v: Viseme = shape === "th" ? "th" : shape === "dark-l" || shape === "diphthong" ? "open" : shape === "glottal-t" ? "closed" : vis;
  const jaw = v === "open" ? 0.5 + open * 0.5 : v === "wide" ? 0.3 : v === "round" ? 0.45 : v === "rest" ? open * 0.4 : 0.2;
  const tilt = thinking ? -6 : 0;
  const nod = speakingIn ? 3 : 0;
  const eyeY = mood === "happy" ? 84 : speakingIn ? 86 : 88;

  // The pitch halo: semitones (−12…12) around the ring.
  const haloPath = (() => {
    const xs = (halo || []).filter((x) => x !== null) as number[];
    if (xs.length < 6) return null;
    return xs
      .map((x, i) => {
        const a = -Math.PI / 2 + (i / (xs.length - 1)) * Math.PI * 2 * 0.95;
        const r = 92 + Math.max(-8, Math.min(8, x * 0.7));
        return `${i ? "L" : "M"}${(100 + Math.cos(a) * r).toFixed(1)},${(100 + Math.sin(a) * r).toFixed(1)}`;
      })
      .join(" ");
  })();

  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      role={onTap ? "button" : "img"}
      aria-label={onTap ? "La cara del coach: toca para verlo más despacio" : "La cara del coach"}
      onClick={onTap}
      style={{ display: "block", margin: "0 auto", cursor: onTap ? "pointer" : undefined, transform: zoom ? "scale(1.25)" : undefined, transition: "transform .3s" }}
    >
      <circle cx="100" cy="100" r="92" fill="none" stroke="#8d7bff" strokeWidth="3" opacity={listening ? 0.9 : 0.25}>
        {listening && <animate attributeName="r" values="88;96;88" dur="1.4s" repeatCount="indefinite" />}
      </circle>
      {haloPath && <path d={haloPath} fill="none" stroke="#fbbf24" strokeWidth="3" opacity="0.85" strokeLinecap="round" />}
      <g transform={`rotate(${tilt} 100 110) translate(0 ${nod})`} style={{ transition: "transform .25s" }}>
        <rect x="38" y="36" width="124" height="132" rx="48" fill="#1f1a40" stroke="#332c63" strokeWidth="3" />
        {/* Brows lift when you nail it. */}
        {[72, 128].map((x) => (
          <line key={`b${x}`} x1={x - 12} x2={x + 12} y1={mood === "happy" ? 66 : 72} y2={mood === "happy" ? 64 : 72} stroke="#a9a3d6" strokeWidth="3" strokeLinecap="round" />
        ))}
        {/* Eyes: small glowing waveforms, wider while you speak. */}
        {[72, 128].map((x) => (
          <path key={x} d={`M${x - 14} ${eyeY} q 5 ${-8 - open * 6 - (speakingIn ? 4 : 0)} 10 0 t 10 0 t 8 0`} fill="none" stroke="#b9a7ff" strokeWidth="4" strokeLinecap="round" />
        ))}
        <Mouth v={v} jaw={jaw} happy={mood === "happy" && !open} />
        {shape === "silent-h" && [0, 1, 2].map((k) => <path key={k} d={`M${124 + k * 8} ${126 - k * 4} q 8 4 16 0`} fill="none" stroke="#a9a3d6" strokeWidth="2" opacity={0.8 - k * 0.2} />)}
        {shape === "glottal-t" && <circle cx="100" cy="158" r="5" fill="#fbbf24" />}
        {shape === "e-before-s" && <path d="M120 128 q 6 -3 12 0 q 6 3 12 0" fill="none" stroke="#a9a3d6" strokeWidth="2" />}
      </g>
    </svg>
  );
}

function Mouth({ v, jaw, happy }: { v: Viseme; jaw: number; happy: boolean }) {
  const cy = 132;
  if (happy) return <path d="M78 128 q 22 18 44 0" fill="none" stroke="#f3f1ff" strokeWidth="4" strokeLinecap="round" />;
  if (v === "closed" || (v === "rest" && jaw < 0.08)) return <line x1="80" y1={cy} x2="120" y2={cy} stroke="#f3f1ff" strokeWidth="4" strokeLinecap="round" />;
  if (v === "th")
    return (
      <>
        <ellipse cx="100" cy={cy} rx="20" ry="7" fill="#0e0c20" stroke="#f3f1ff" strokeWidth="3" />
        <rect x="84" y={cy - 7} width="32" height="4" rx="2" fill="#f3f1ff" />
        <ellipse cx="100" cy={cy} rx="11" ry="5" fill="#f87171" />
      </>
    );
  if (v === "fv")
    return (
      <>
        <path d={`M80 ${cy + 3} q 20 6 40 0`} fill="none" stroke="#f3f1ff" strokeWidth="4" strokeLinecap="round" />
        <rect x="88" y={cy - 4} width="24" height="5" rx="2" fill="#f3f1ff" />
      </>
    );
  if (v === "round") return <ellipse cx="100" cy={cy} rx="9" ry={6 + jaw * 10} fill="#0e0c20" stroke="#f3f1ff" strokeWidth="3" />;
  if (v === "wide")
    return (
      <>
        <ellipse cx="100" cy={cy} rx="24" ry={4 + jaw * 8} fill="#0e0c20" stroke="#f3f1ff" strokeWidth="3" />
        <rect x="84" y={cy - 4} width="32" height="3" rx="1" fill="#f3f1ff" />
      </>
    );
  return <ellipse cx="100" cy={cy} rx="20" ry={2 + jaw * 13} fill="#0e0c20" stroke="#f3f1ff" strokeWidth="3" />;
}
