"use client";
/**
 * Same thing, other places (26 Dec, late; 27 Dec after Gemini's look): the home word and the words people use for it
 * elsewhere. Tap a word to hear it. The home word is read by the course's own voice; the other place's word by a Latin
 * American (or American English) voice when the device has one, and the page says honestly which it is.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { otherPlaceVoice, speak, speakOther } from "@/lib/audio";
import { REGIONAL } from "@/content/regional";
import "@/styles/feat-cold.css";

export default function RegionalWords({ course }: { course: "en" | "es" }) {
  const ui = course === "en" ? "es" : "en";
  const en = ui === "en";
  const ctl = useRef<AbortController | null>(null);
  const [other, setOther] = useState<string | null | undefined>(undefined);
  const [q, setQ] = useState("");
  const fold = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const shown = useMemo(() => {
    const f = fold(q.trim());
    const all = REGIONAL[course].filter((p) => !p.quiet);
    return f ? all.filter((p) => fold([p.home, ...p.other, p.means.en, p.means.es].join(" ")).includes(f)) : all;
  }, [q, course]);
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
  // Says what this browser offers, once its voices have loaded (voiceschanged keeps it right).
  const voiceNote =
    other === undefined
      ? ""
      : other
        ? en
          ? `Latin American words are read by a Latin American voice (${other}).`
          : `Las palabras americanas las lee una voz estadounidense (${other}).`
        : en
          ? "This browser offers no Latin American voice, so every word here is read in a Spain accent. The words are what matter."
          : "Este navegador no ofrece una voz estadounidense, así que todas las palabras suenan con acento británico. Lo que importa es la palabra."
  return (
    <section className="card">
      <p className="note">
        {en
          ? "Say the Latin American word in an answer and it still counts. Tap a word to hear it."
          : "Si dices la palabra americana en una respuesta, te vale igual. Toca una palabra para oírla."}{" "}
        {voiceNote}
      </p>
      <label className="reg-find">
        <span>🔎</span>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={en ? "Find a word (car, coche, carro…)" : "Busca una palabra (piso, flat…)"} aria-label={en ? "Find a word" : "Busca una palabra"} />
      </label>
      {shown.length === 0 && <p className="note">{en ? "No card has that word yet." : "Ninguna tarjeta tiene esa palabra todavía."}</p>}
      <div className="reg-grid">
        {shown.map((p) => (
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
                {p.other.map((o, k) => (
                  <span key={o}>
                    <button className="reg-word" lang={course} onClick={() => hearOther(o)} aria-label={`${en ? "Hear" : "Oír"} ${o}`}>
                      {o}
                    </button>
                    {k < p.other.length - 1 && <span aria-hidden="true">,</span>}
                  </span>
                ))}
              </span>
            </div>
            {p.tip && <p className="reg-tip">⚠️ {en ? p.tip.en : p.tip.es}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
