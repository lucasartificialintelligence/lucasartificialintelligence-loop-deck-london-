"use client";
/**
 * My clutch phrases (17 Dec): the ones you starred in the scenes, as a personal field guide. Hear them, practise them
 * from memory, or take them off. ?c=es for the Spanish course; kept on this device only.
 */
import { useEffect, useState } from "react";
import FadeOut from "@/components/FadeOut";
import { loadClutch, toggleClutch, type Clutch } from "@/lib/clutch";
import { speak } from "@/lib/audio";

export default function Frases() {
  const [course, setCourse] = useState<"en" | "es" | null>(null);
  const [xs, setXs] = useState<Clutch[]>([]);
  useEffect(() => {
    setCourse(new URLSearchParams(location.search).get("c") === "es" ? "es" : "en");
    setXs(loadClutch());
  }, []);
  if (!course) return null;
  const es = course === "en"; // English course: Spanish labels
  const mine = xs.filter((x) => x.lang === course);
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#fbbf24" }}>
        <a className="lhero-back" href={course === "es" ? "/spanish" : "/"}>
          ← {es ? "Inicio" : "Spanish"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            ⭐
          </span>
          <div>
            <div className="lhero-kicker">
              <span>{es ? "Tu guía de bolsillo" : "Your field guide"}</span>
              <span>{mine.length}</span>
            </div>
            <h1>{es ? "Mis frases clave" : "My clutch phrases"}</h1>
            <p>{es ? "Las frases que marcaste con ☆ en las escenas: las que sabes que vas a necesitar. Repásalas antes de un viaje, una llamada o una cena." : "The phrases you starred ☆ in the scenes: the ones you know you'll need. Run through them before a trip, a call or a dinner."}</p>
          </div>
        </div>
      </header>
      {mine.length === 0 ? (
        <section className="card">
          <p>{es ? "Aún no tienes frases guardadas. En cualquier escena, toca ☆ junto a una frase para guardarla aquí." : "No phrases saved yet. In any scene, tap ☆ next to a phrase to keep it here."}</p>
          <a className="btn" href={course === "es" ? "/escenas?c=es" : "/escenas"}>
            🎬 {es ? "Ir a las escenas" : "Go to the scenes"}
          </a>
        </section>
      ) : (
        <>
          <ul className="clutch">
            {mine.map((x) => (
              <li key={x.say}>
                <button className="rp-chip rp-idea" onClick={() => void speak(x.say, { lang: course, voice: "a", flavour: "spain", rate: 0.85, signal: new AbortController().signal }).catch(() => {})}>
                  <span lang={course}>🔊 {x.say}</span>
                  {x.means && <small className="rp-idea-means">{x.means}</small>}
                  {x.from && <small className="clutch-from">{x.from}</small>}
                </button>
                <button className="rp-pin on" onClick={() => setXs(toggleClutch(x))} aria-label={es ? "Quitar" : "Remove"} title={es ? "Quitar" : "Remove"}>
                  ★
                </button>
              </li>
            ))}
          </ul>
          <FadeOut
            items={mine.filter((x) => x.means).map((x) => ({ key: `clutch:${x.say}`, cue: x.means, answer: x.say }))}
            lang={course}
            ui={es ? "es" : "en"}
            title={es ? "Practícalas de memoria" : "Practise them from memory"}
          />
        </>
      )}
      <p className="note">{es ? "🔒 Se guarda en este dispositivo · Sin cuenta" : "🔒 Saved locally on this device · No account needed"}</p>
    </div>
  );
}
