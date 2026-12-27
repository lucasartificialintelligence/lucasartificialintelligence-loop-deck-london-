"use client";
/**
 * Same thing, other places (26 Dec, late; 27 Dec after Gemini's look): the home word and the words people use for it
 * elsewhere. Tap a word to hear it. The home word is read by the course's own voice; the other place's word by a Latin
 * American (or American English) voice when the device has one, and the page says honestly which it is.
 */
import { useEffect, useRef, useState } from "react";
import { otherPlaceVoice, speak, speakOther } from "@/lib/audio";
import { REGIONAL } from "@/content/regional";
import "@/styles/feat-cold.css";

export default function RegionalWords({ course }: { course: "en" | "es" }) {
  const ui = course === "en" ? "es" : "en";
  const en = ui === "en";
  const ctl = useRef<AbortController | null>(null);
  const [other, setOther] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    if (typeof speechSynthesis === "undefined") return setOther(null);
    const look = () => setOther(otherPlaceVoice(course)?.name ?? null);
    look();
    speechSynthesis.addEventListener?.("voiceschanged", look);
    return () => speechSynthesis.removeEventListener?.("voiceschanged", look);
  }, [course]);
  const fresh = () => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return c.signal;
  };
  const hearHome = (w: string) => void speak(w, { lang: course, voice: "a", flavour: "spain", rate: 0.85, signal: fresh(), sex: "f" }).catch(() => {});
  const hearOther = (w: string) => void speakOther(w, course, 0.85, fresh()).catch(() => {});
  const home = course === "es" ? (en ? "Spain" : "España") : en ? "London" : "Londres";
  const away = course === "es" ? (en ? "Latin America" : "Latinoamérica") : en ? "American English" : "Inglés americano";
  const voiceNote =
    other === undefined
      ? ""
      : other
        ? en
          ? `The Latin American words are read by a Latin American voice from your device (${other}).`
          : `Las palabras americanas las lee una voz estadounidense de tu dispositivo (${other}).`
        : en
          ? "Your device has no Latin American voice, so the course's Spain voice reads every word here: listen for the word, not the accent."
          : "Tu dispositivo no tiene una voz estadounidense, así que la voz británica del curso lee todas las palabras: fíjate en la palabra, no en el acento.";
  return (
    <section className="card">
      <p className="note">
        {en
          ? "Loop Deck teaches Spain Spanish. If you say the Latin American word in an answer, it still counts, and the scene tells you the Spain one. Tap a word to hear it."
          : "Loop Deck enseña el inglés de Londres. Si en una respuesta dices la palabra americana, te vale igual, y la escena te dice la de Londres. Toca una palabra para oírla."}{" "}
        {voiceNote}
      </p>
      <div className="reg-grid">
        {REGIONAL[course].map((p) => (
          <div className="reg-card" key={p.home + p.other[0]}>
            <small>{en ? p.means.en : p.means.es}</small>
            <div className="reg-row">
              <span className="reg-place">{home}</span>
              <button className="reg-word home" lang={course} onClick={() => hearHome(p.home)} aria-label={`${en ? "Hear" : "Oír"} ${p.home}`}>
                {p.home} <span aria-hidden="true">🔊</span>
              </button>
            </div>
            <div className="reg-row">
              <span className="reg-place">{away}</span>
              <span className="reg-others">
                {p.other.map((o) => (
                  <button key={o} className="reg-word" lang={course} onClick={() => hearOther(o)} aria-label={`${en ? "Hear" : "Oír"} ${o}`}>
                    {o}
                  </button>
                ))}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
