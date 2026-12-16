"use client";
/**
 * The coach's face: a drawn London AI coach (no photo, no real person, nothing streamed), animated on the phone at no
 * cost and offline. The mouth moves while a voice speaks (lib/audio.ts onVoice); the ring pulses while it listens;
 * and before a tricky sound it shows where the sound lives: the tongue between the teeth for th, the jaw dropped for
 * the dark l and the sliding vowels, the throat stop for the London t, a breath for h.
 */
import { useEffect, useRef, useState } from "react";
import { onVoice } from "@/lib/audio";
import type { Tag } from "@/lib/types";

export type MouthShape = Tag | null;

export default function CoachFace({ listening, shape, size = 150 }: { listening: boolean; shape: MouthShape; size?: number }) {
  const [open, setOpen] = useState(0);
  const target = useRef(0);
  useEffect(() => {
    const off = onVoice((lv) => (target.current = lv));
    let raf = 0;
    let cur = 0;
    const tick = () => {
      // Quick to open, slower to close, so the mouth reads as speech rather than a flicker.
      cur += (target.current - cur) * (target.current > cur ? 0.5 : 0.18);
      target.current *= 0.9;
      setOpen((o) => (Math.abs(o - cur) > 0.01 ? cur : o));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => (off(), cancelAnimationFrame(raf));
  }, []);

  const jaw = shape === "dark-l" || shape === "diphthong" ? 0.9 : shape === "schwa" ? 0.35 : open;
  const mouthH = 3 + jaw * 22;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label="La cara del coach" style={{ display: "block", margin: "0 auto" }}>
      <circle cx="100" cy="100" r="92" fill="none" stroke="#8d7bff" strokeWidth="4" opacity={listening ? 0.9 : 0.3}>
        {listening && <animate attributeName="r" values="88;96;88" dur="1.4s" repeatCount="indefinite" />}
      </circle>
      <rect x="38" y="36" width="124" height="132" rx="48" fill="#1f1a40" stroke="#332c63" strokeWidth="3" />
      {/* Eyes: two small glowing waveforms. */}
      {[72, 128].map((x) => (
        <path key={x} d={`M${x - 14} 88 q 5 ${-8 - open * 6} 10 0 t 10 0 t 8 0`} fill="none" stroke="#b9a7ff" strokeWidth="4" strokeLinecap="round" />
      ))}
      {shape === "glottal-t" ? (
        <>
          <line x1="78" y1="132" x2="122" y2="132" stroke="#f3f1ff" strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="158" r="5" fill="#fbbf24" />
        </>
      ) : shape === "e-before-s" ? (
        <rect x="76" y="126" width="48" height="10" rx="4" fill="#f3f1ff" />
      ) : (
        <ellipse cx="100" cy="132" rx={shape === "schwa" ? 16 : 22 - jaw * 4} ry={mouthH / 2} fill="#0e0c20" stroke="#f3f1ff" strokeWidth="3" />
      )}
      {shape === "th" && (
        <>
          <rect x="80" y="124" width="40" height="5" rx="2" fill="#f3f1ff" />
          <ellipse cx="100" cy="131" rx="12" ry="5" fill="#f87171" />
        </>
      )}
      {shape === "silent-h" && [0, 1, 2].map((k) => <path key={k} d={`M${124 + k * 8} ${126 - k * 4} q 8 4 16 0`} fill="none" stroke="#a9a3d6" strokeWidth="2" opacity={0.8 - k * 0.2} />)}
    </svg>
  );
}
