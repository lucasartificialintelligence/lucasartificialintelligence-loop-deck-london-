"use client";
/**
 * Same thing, other places (26 Dec, late): the home word and the words people use for it elsewhere, each with a
 * button to hear it. Spanish course: Spain and Latin America. English course: London and American English.
 */
import { useRef } from "react";
import { speak } from "@/lib/audio";
import { REGIONAL } from "@/content/regional";
import "@/styles/feat-cold.css";

export default function RegionalWords({ course }: { course: "en" | "es" }) {
  const ui = course === "en" ? "es" : "en";
  const ctl = useRef<AbortController | null>(null);
  const hear = (text: string) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    void speak(text, { lang: course, voice: "a", flavour: "spain", rate: 0.85, signal: c.signal, sex: "f" }).catch(() => {});
  };
  const home = course === "es" ? (ui === "en" ? "In Spain" : "En España") : ui === "es" ? "En Londres" : "In London";
  const away = course === "es" ? (ui === "en" ? "Often in Latin America" : "A menudo en Latinoamérica") : ui === "es" ? "En inglés americano" : "In American English";
  return (
    <section className="card">
      <p className="note">
        {ui === "en"
          ? "Loop Deck teaches Spain Spanish. If you say the Latin American word in an answer, it still counts, and the scene tells you the Spain one. The other words are heard by a Spain voice here: the accent is not the point, the word is."
          : "Loop Deck enseña el inglés de Londres. Si en una respuesta dices la palabra americana, te vale igual, y la escena te dice la de Londres. Las otras palabras las lee aquí una voz británica: lo que importa es la palabra, no el acento."}
      </p>
      <div className="reg-grid">
        {REGIONAL[course].map((p) => (
          <div className="reg-card" key={p.home + p.other[0]}>
            <small>{ui === "en" ? p.means.en : p.means.es}</small>
            <span>
              {home}: <b lang={course}>{p.home}</b>{" "}
              <button className="rp-chip small" onClick={() => hear(p.home)} aria-label={`${ui === "en" ? "Hear" : "Oír"} ${p.home}`}>
                🔊
              </button>
            </span>
            <span>
              {away}: <i lang={course}>{p.other.join(", ")}</i>{" "}
              <button className="rp-chip small" onClick={() => hear(p.other[0]!)} aria-label={`${ui === "en" ? "Hear" : "Oír"} ${p.other[0]}`}>
                🔊
              </button>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
