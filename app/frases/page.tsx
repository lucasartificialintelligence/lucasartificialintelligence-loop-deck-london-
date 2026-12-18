"use client";
/**
 * My clutch phrases (17 Dec): the ones you starred in the scenes, as a personal field guide. Hear them, practise them
 * from memory, or take them off. ?c=es for the Spanish course; kept on this device only.
 */
import { useEffect, useState } from "react";
import FadeOut from "@/components/FadeOut";
import { loadClutch, toggleClutch, type Clutch } from "@/lib/clutch";
import { speak } from "@/lib/audio";
import { GuideCover, PhraseBand } from "@/components/ClutchCover";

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
        <section className="clutch-empty">
          <GuideCover title={es ? "Mis frases" : "My phrases"} />
          <div className="clutch-empty-body">
            <h2>{es ? "Tu guía está vacía, por ahora" : "Your guide is empty, for now"}</h2>
            <p>{es ? "Cada vez que oigas una frase que vas a necesitar de verdad, guárdala con ☆. Aquí la oyes, la repasas de memoria y la llevas contigo." : "Whenever you hear a phrase you'll really need, keep it with a ☆. Here you can hear it, practise it from memory and take it with you."}</p>
            <ol className="howread">
              <li>
                <b>1</b> {es ? "Juega una escena" : "Play a scene"}
              </li>
              <li>
                <b>2</b> {es ? "Toca ☆ en una frase" : "Tap ☆ on a phrase"}
              </li>
              <li>
                <b>3</b> {es ? "Repásala aquí" : "Practise it here"}
              </li>
            </ol>
            <a className="btn fgo" href={course === "es" ? "/escenas?c=es" : "/escenas"}>
              🎬 {es ? "Ir a las escenas" : "Go to the scenes"}
            </a>
          </div>
        </section>
      ) : (
        <>
          <ul className="phrasecards">
            {mine.map((x) => (
              <li key={x.say} className="phrasecard">
                <PhraseBand from={x.from} />
                <button className="phrasecard-star" onClick={() => setXs(toggleClutch(x))} aria-label={es ? "Quitar" : "Remove"} title={es ? "Quitar" : "Remove"}>
                  ★
                </button>
                <button className="phrasecard-body" onClick={() => void speak(x.say, { lang: course, voice: "a", flavour: "spain", rate: 0.85, signal: new AbortController().signal }).catch(() => {})}>
                  <strong lang={course}>{x.say}</strong>
                  {x.means && <span className="phrasecard-means">{x.means}</span>}
                  <span className="phrasecard-meta">
                    🔊 {es ? "Escuchar" : "Hear it"}
                    {x.from && <> · 🎬 {x.from}</>}
                  </span>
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
