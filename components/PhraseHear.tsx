"use client";
/** Hear a phrase (27 Dec, phrase pages): the course's own woman's voice, at a calm and a slow speed. */
import { useRef } from "react";
import { speak } from "@/lib/audio";

export default function PhraseHear({ text, lang, ui }: { text: string; lang: "en" | "es"; ui: "en" | "es" }) {
  const ctl = useRef<AbortController | null>(null);
  const go = (rate: number) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang, voice: "a", flavour: "spain", rate, signal: c.signal, sex: "f" }).catch(() => {});
  };
  return (
    <div className="row">
      <button className="btn" onClick={() => go(0.95)}>
        🔊 {ui === "en" ? "Hear it" : "Escúchala"}
      </button>
      <button className="btn ghost" onClick={() => go(0.7)}>
        🐢 {ui === "en" ? "Slowly" : "Despacio"}
      </button>
    </div>
  );
}
