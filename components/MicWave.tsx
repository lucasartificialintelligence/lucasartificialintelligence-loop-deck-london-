"use client";
/**
 * The wave line while you speak (20 Dec, the owner: "some sort of wave line showing your voice is being heard").
 * Bars driven by the mic level the listening code reports: the real sound level where there is one, and on phones and
 * Safari (words-only listening) the recogniser's own events: low while waiting, up when it hears speech, a jump as
 * each word arrives. Nothing is recorded for it. Drawn straight onto the page each update (no re-render).
 */
import { useEffect, useRef } from "react";
import { onMic } from "@/lib/audio";

export default function MicWave({ label, words }: { label: string; words?: string }) {
  const box = useRef<HTMLSpanElement | null>(null);
  useEffect(() => {
    const hist: number[] = Array(24).fill(0);
    return onMic((lv) => {
      const bars = box.current?.children;
      if (!bars) return;
      hist.shift();
      hist.push(Math.min(1, lv * 4));
      for (let k = 0; k < bars.length; k++) {
        const v = hist[k] ?? 0;
        // A little shape across the line, so a steady level still reads as a wave.
        const shape = 0.65 + 0.35 * Math.sin(k * 0.9 + performance.now() / 160);
        (bars[k] as HTMLElement).style.transform = `scaleY(${Math.max(0.08, v * shape)})`;
      }
    });
  }, []);
  return (
    <div className="mw" role="status" aria-live="polite">
      <span className="mw-dot" aria-hidden>
        🎙️
      </span>
      <span className="mw-bars" ref={box} aria-hidden>
        {Array.from({ length: 24 }, (_, k) => (
          <i key={k} />
        ))}
      </span>
      <span className="mw-text">
        <b>{label}</b>
        {words && <small>“{words}”</small>}
      </span>
    </div>
  );
}
