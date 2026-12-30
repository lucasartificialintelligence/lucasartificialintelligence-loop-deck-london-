"use client";
/**
 * Say it at home (30 Dec, #23): the page a take-home card's QR code opens. One phrase, the voice, and a way to say it
 * back. For families: no account, nothing saved, nothing about the pupil.
 */
import { useRef } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";

export default function SayAtHome({ text, course }: { text: string; course: "en" | "es" }) {
  const en = course === "es";
  const ctl = useRef<AbortController | null>(null);
  const say = (rate: number) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang: course, voice: "a", sex: "f", flavour: "spain", rate, signal: c.signal }).catch(() => {});
  };
  return (
    <div className="mk-show">
      <p className="mk-huge" lang={course}>
        {text}
      </p>
      <p className="row">
        <button className="btn" onClick={() => say(0.9)}>
          🔊 {en ? "Hear it" : "Escúchala"}
        </button>
        <button className="btn ghost" onClick={() => say(0.65)}>
          🐢 {en ? "Slowly" : "Despacio"}
        </button>
      </p>
      <p>{en ? "Now say it together, then take turns. The 🎙️ button gives the phone's estimate." : "Ahora decidla juntos y luego por turnos. El botón 🎙️ da la estimación del móvil."}</p>
      <SayCheck target={text} lang={course} ui={en ? "en" : "es"} />
    </div>
  );
}
