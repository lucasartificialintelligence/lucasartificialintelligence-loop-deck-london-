"use client";
/**
 * The daily warm-up of your traps (the owner, 17 Dec): only the sentences you keep missing, from this phone's answers,
 * in the three-step fade-out. Said from memory = off the list until you miss it again. ?c=es for the Spanish course
 * (English labels); the English course by default (Spanish labels).
 */
import { useEffect, useState } from "react";
import FadeOut from "@/components/FadeOut";
import { markFixed, topTags, trapsFor, type Trap } from "@/lib/traps";
import { TRAP_EN } from "@/lib/spanish";

export default function Calentamiento() {
  const [course, setCourse] = useState<"en" | "es" | null>(null);
  const [traps, setTraps] = useState<Trap[]>([]);
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c") === "es" ? "es" : "en";
    setCourse(c);
    setTraps(trapsFor(c, 6));
  }, []);
  if (!course) return null;
  const es = course === "en"; // the English course is for Spanish speakers: Spanish labels
  const tags = topTags(traps).map((g) => (course === "es" ? (TRAP_EN as Record<string, string>)[g] ?? g : g));
  return (
    <div lang={es ? "es" : "en"}>
      <header className="lhero" style={{ ["--c" as string]: "#fb923c" }}>
        <a className="lhero-back" href={course === "es" ? "/spanish" : "/"}>
          ← {es ? "Inicio" : "Spanish"}
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🔥
          </span>
          <div>
            <div className="lhero-kicker">
              <span>{es ? "Calentamiento diario" : "Daily warm-up"}</span>
              <span>~5 min</span>
            </div>
            <h1>{es ? "Tus trampas de hoy" : "Today's traps"}</h1>
            <p>{es ? "Solo las frases que más te cuestan, sacadas de tus respuestas en este móvil. Cuando la dices de memoria, sale de la lista." : "Only the sentences you keep missing, from your answers on this phone. Say one from memory and it leaves the list."}</p>
          </div>
        </div>
      </header>
      {traps.length === 0 ? (
        <section className="card">
          <strong>{es ? "🎉 No tienes trampas pendientes." : "🎉 No traps waiting."}</strong>
          <p className="note">{es ? "O todavía no hay respuestas en este móvil. Haz unos trucos y vuelve mañana." : "Or there are no answers on this phone yet. Do a few hacks and come back tomorrow."}</p>
          <a className="btn" href={course === "es" ? "/spanish#tips" : "/#trucos"}>
            {es ? "Ir a los trucos →" : "Go to the hacks →"}
          </a>
        </section>
      ) : (
        <>
          {tags.length > 0 && (
            <p className="trap-tags">
              {es ? "Lo que más se te resiste:" : "What trips you up most:"}{" "}
              {tags.map((g) => (
                <span key={g}>{g}</span>
              ))}
            </p>
          )}
          <FadeOut
            items={traps.map((x) => ({ key: x.key, cue: x.cue, answer: x.answer, answers: x.answers }))}
            lang={course}
            ui={es ? "es" : "en"}
            title={es ? `${traps.length} trampas, de memoria` : `${traps.length} traps, from memory`}
            onCold={(key) => markFixed(key)}
          />
        </>
      )}
    </div>
  );
}
