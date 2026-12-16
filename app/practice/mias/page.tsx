"use client";
/**
 * My own phrases: the learner writes the phrases they need (Spanish and English) and practises them as a lesson, with
 * the device's voice. Kept on this phone only.
 */
import { useEffect, useState } from "react";
import Player from "@/components/Player";
import { myPhrasesLesson, type MyPhrase } from "@/lib/growth";

const KEY = "loopdeck.mias";

export default function Mias() {
  const [xs, setXs] = useState<MyPhrase[]>([]);
  const [es, setEs] = useState("");
  const [en, setEn] = useState("");
  const [go, setGo] = useState(false);
  useEffect(() => {
    try {
      setXs(JSON.parse(localStorage.getItem(KEY) || "[]") as MyPhrase[]);
    } catch {
      setXs([]);
    }
  }, []);
  const save = (next: MyPhrase[]) => {
    setXs(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
  };
  if (go)
    return (
      <>
        <h1>Mis frases</h1>
        <Player lesson={myPhrasesLesson(xs)} stems={{}} />
        <button className="btn ghost" onClick={() => setGo(false)}>
          ← Editar mis frases
        </button>
      </>
    );
  return (
    <>
      <h1>Mis frases</h1>
      <p className="note">Las frases que tú necesitas: escribe cómo lo dirías en español y cómo se dice en inglés. Se quedan en este móvil.</p>
      <section className="card">
        <input type="text" value={es} maxLength={160} onChange={(e) => setEs(e.target.value)} placeholder="En español: ¿me cambias esto por una talla más?" />
        <input type="text" value={en} maxLength={160} onChange={(e) => setEn(e.target.value)} placeholder="In English: could I swap this for a size up?" />
        <div className="row">
          <button
            className="btn ghost"
            disabled={!es.trim() || !en.trim() || xs.length >= 20}
            onClick={() => {
              save([...xs, { es: es.trim(), en: en.trim() }]);
              setEs("");
              setEn("");
            }}
          >
            Añadir
          </button>
          <button className="btn" disabled={!xs.length} onClick={() => setGo(true)}>
            ▶ Practicar ({xs.length})
          </button>
        </div>
        <p className="note">Hasta 20 frases. Comprueba el inglés con alguien de confianza: aquí se practica tal cual lo escribas.</p>
      </section>
      {xs.map((x, i) => (
        <div key={`${x.es}${i}`} className="seg">
          <div>
            <div>{x.en}</div>
            <small className="note">{x.es}</small>
          </div>
          <button className="btn ghost" aria-label="Quitar" onClick={() => save(xs.filter((_, k) => k !== i))}>
            ✕
          </button>
        </div>
      ))}
    </>
  );
}
