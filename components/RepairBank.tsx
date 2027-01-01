"use client";
/**
 * The repair phrase bank (1 Jan, review #20), one tap from any lesson: slower, again, I don't understand, can you
 * repeat. Hear each, then say it. Plus the «you are learning» banner (review #9), so nobody drills the wrong course.
 */
import { useState } from "react";
import { speak } from "@/lib/audio";

const BANK = {
  en: [["Sorry, could you say that more slowly?", "¿Puede decirlo más despacio?"], ["Sorry, could you say that again?", "¿Puede repetirlo?"], ["Sorry, I don't understand.", "Perdona, no entiendo."], ["What does that mean?", "¿Qué significa eso?"], ["How do you say … in English?", "¿Cómo se dice … en inglés?"]],
  es: [["¿Puede hablar más despacio, por favor?", "Could you speak more slowly, please?"], ["¿Otra vez, por favor?", "Again, please?"], ["Perdone, no entiendo.", "Sorry, I don't understand."], ["¿Puede repetir?", "Can you repeat?"], ["¿Cómo se dice … en español?", "How do you say … in Spanish?"]],
} as const;

export function LearningBanner({ learn }: { learn: "en" | "es" }) {
  return (
    <p className="learning-banner" lang={learn === "en" ? "es" : "en"}>
      {learn === "en" ? "🇬🇧 Estás aprendiendo inglés" : "🇪🇸 You are learning Spanish"}
    </p>
  );
}

export default function RepairBank({ learn }: { learn: "en" | "es" }) {
  const [open, setOpen] = useState(false);
  const ui = learn === "en" ? "es" : "en";
  return (
    <div className="repair-bank">
      <button className="rp-chip" aria-expanded={open} onClick={() => setOpen(!open)}>
        🆘 {ui === "es" ? "Frases de rescate" : "Repair phrases"}
      </button>
      {open && (
        <ul className="pack-list card">
          {BANK[learn].map(([t, g]) => (
            <li key={t}>
              <b lang={learn}>{t}</b>{" "}
              <button className="linklike small" aria-label={`${ui === "es" ? "Oír" : "Hear"}: ${t}`} onClick={() => void speak(t, { lang: learn, voice: "a", sex: "f", flavour: learn === "es" ? "spain" : "neutral", rate: 0.9, signal: new AbortController().signal }).catch(() => {})}>
                🔊
              </button>{" "}
              <span className="muted small">· {g}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
