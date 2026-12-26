"use client";
/** The one-minute teacher intro on each advanced skill (26 Dec, #10): a woman's voice, the text alongside. */
import { useEffect, useRef, useState } from "react";
import { INTROS } from "@/content/advanced-intros";
import { speak } from "@/lib/audio";

export default function AdvIntro({ href, course }: { href: string; course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const text = INTROS[href]?.[ui];
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  if (!text) return null;
  const play = () => {
    ctl.current?.abort();
    if (on) return setOn(false);
    const a = new AbortController();
    ctl.current = a;
    setOpen(true);
    setOn(true);
    // The intro is in the learner's own language, said by the teacher (a woman's voice), at a calm pace.
    void speak(text.replace(/[«»]/g, ""), { lang: ui, voice: "a", sex: "f", flavour: ui === "es" ? "spain" : "neutral", rate: 0.92, signal: a.signal })
      .catch(() => {})
      .finally(() => setOn(false));
  };
  return (
    <div className="advintro">
      <button type="button" className="btn ghost small" onClick={play} aria-pressed={on}>
        {on ? "⏹" : "▶"} {ui === "en" ? "1-minute intro from your teacher" : "Introducción de 1 minuto de tu profesora"}
      </button>
      <button type="button" className="linkish small" onClick={() => setOpen(!open)} aria-expanded={open}>
        {open ? (ui === "en" ? "Hide text" : "Ocultar texto") : ui === "en" ? "Read it" : "Leerla"}
      </button>
      {open && <p className="advintro-text">{text}</p>}
    </div>
  );
}
