"use client";
/**
 * Where everyone starts (the owner, 17 Dec): 1. which language; 2. your level (A1–A2, B1–B2, C1–C2); 3. what you want
 * out of it. Then your path (lib/profile.ts), beginning with the alphabet for beginners. One question per screen, in the
 * language you read: Spanish if you're learning English, English if you're learning Spanish. ?learn=en or ?learn=es
 * skips the first question (the buttons on lucasdeck.com).
 */
import { useEffect, useState } from "react";
import { GOALS, LEVELS, PROFILE_KEY, pathFor, type Goal, type Level, type Profile } from "@/lib/profile";
import { DIRECTION_KEY } from "@/lib/spanish";
import type { AlphaLang } from "@/lib/alphabet";
import FoundationPath from "@/components/FoundationPath";

/** Intermediate learners can jump straight into a scene (17 Dec: "start where you fit"). */
const JUMP: Record<"en" | "es", { href: string; label: string }[]> = {
  es: [
    { href: "/roleplay/scene-esh35", label: "🍽️ The wrong dish" },
    { href: "/roleplay/scene-esh34", label: "🎉 Tough questions at a party" },
    { href: "/roleplay/scene-esh33", label: "☕ A waiter who talks too fast" },
    { href: "/roleplay/scene-esh37", label: "📅 Plans change at the last minute" },
    { href: "/roleplay/scene-esh36", label: "🧭 What do you mean?" },
    { href: "/roleplay/dinner-es", label: "🍽️ Dinner, with curveballs" },
  ],
  en: [
    { href: "/roleplay/scene-enh41", label: "🍽️ El plato equivocado" },
    { href: "/roleplay/scene-enh40", label: "🎉 Preguntas difíciles en una fiesta" },
    { href: "/roleplay/scene-enh39", label: "☕ Un camarero que habla rapidísimo" },
    { href: "/roleplay/scene-enh43", label: "📅 Cambio de planes a última hora" },
    { href: "/roleplay/scene-enh42", label: "🧭 ¿Qué quieres decir?" },
    { href: "/roleplay/dinner-en", label: "🍽️ Una cena con imprevistos" },
  ],
};

export default function Start() {
  const [learn, setLearn] = useState<AlphaLang | null>(null);
  const [level, setLevel] = useState<Level | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("learn");
    if (q === "en" || q === "es") setLearn(q);
    setReady(true);
  }, []);
  useEffect(() => {
    if (!learn || !level || !goal) return;
    const p: Profile = { learn, level, goal, at: new Date().toISOString() };
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
      localStorage.setItem(DIRECTION_KEY, learn === "en" ? "es_to_en" : "en_to_es");
    } catch {
      /* private mode */
    }
  }, [learn, level, goal]);

  if (!ready) return null;
  if (!learn)
    return (
      <section>
        <h1>¿Qué quieres aprender? · What do you want to learn?</h1>
        <div className="choices">
          <button className="choice" onClick={() => setLearn("en")} lang="es">
            <strong>🇬🇧 Inglés</strong>
            <small>Hablo español y quiero aprender inglés (el de Londres).</small>
          </button>
          <button className="choice" onClick={() => setLearn("es")}>
            <strong>🇪🇸 Spanish</strong>
            <small>I speak English and want to learn Spanish.</small>
          </button>
        </div>
      </section>
    );

  const es = learn === "en"; // learners of English read Spanish
  if (!level)
    return (
      <section lang={es ? "es" : "en"}>
        <p className="note">{es ? "Paso 2 de 3" : "Step 2 of 3"}</p>
        <h1>{es ? "¿Qué nivel tienes?" : "What's your level?"}</h1>
        <p className="note">{es ? "Una idea aproximada basta. Lo puedes cambiar cuando quieras." : "A rough idea is enough. You can change it any time."}</p>
        <div className="choices">
          {(Object.keys(LEVELS) as Level[]).map((k) => (
            <button key={k} className="choice" onClick={() => setLevel(k)}>
              <strong>
                {es ? LEVELS[k].es : LEVELS[k].en} · {LEVELS[k].cefr}
              </strong>
              <small>{es ? LEVELS[k].esLine : LEVELS[k].enLine}</small>
            </button>
          ))}
        </div>
        <button className="btn ghost" onClick={() => setLearn(null)}>
          ← {es ? "Atrás" : "Back"}
        </button>
      </section>
    );

  if (!goal)
    return (
      <section lang={es ? "es" : "en"}>
        <p className="note">{es ? "Paso 3 de 3" : "Step 3 of 3"}</p>
        <h1>{es ? "¿Qué quieres conseguir?" : "What do you want out of it?"}</h1>
        <div className="choices">
          {(Object.keys(GOALS) as Goal[]).map((k) => (
            <button key={k} className="choice" onClick={() => setGoal(k)}>
              <strong>{es ? GOALS[k].es : GOALS[k].en}</strong>
            </button>
          ))}
        </div>
        <button className="btn ghost" onClick={() => setLevel(null)}>
          ← {es ? "Atrás" : "Back"}
        </button>
      </section>
    );

  const steps = pathFor({ learn, level, goal });
  return (
    <section lang={es ? "es" : "en"}>
      <h1>{es ? "Tu camino" : "Your path"}</h1>
      <p className="note">
        {es ? `${LEVELS[level].es} (${LEVELS[level].cefr}) · ${GOALS[goal].es}. Paso a paso: empieza por el primero.` : `${LEVELS[level].en} (${LEVELS[level].cefr}) · ${GOALS[goal].en}. Step by step: start with the first.`}
      </p>
      {level === "beginner" ? (
        <FoundationPath lang={learn} after={steps.slice(8)} />
      ) : (
        <>
        <ol className="links">
          {steps.map((s, i) => (
            <li key={s.href + s.title}>
              <a href={s.href}>
                <strong>
                  {i + 1}. {s.title}
                </strong>
                <small>{s.note}</small>
                {s.focus && <em className="stepfocus">🎯 {s.focus}</em>}
                {s.meta && <span className="stepmeta">⏱️ {s.meta}</span>}
              </a>
            </li>
          ))}
        </ol>
        {level === "intermediate" && (
          <div className="jumpto">
            <strong>{es ? "¿Prefieres saltar a una situación?" : "Rather jump straight to a situation?"}</strong>
            <div className="jumpto-row">
              {JUMP[learn!].map((j) => (
                <a key={j.href} className="rp-chip" href={j.href}>
                  {j.label}
                </a>
              ))}
            </div>
          </div>
        )}
        <p className="row">
          <a className="btn" href={steps[0]!.href}>
            ▶ {es ? "Empezar" : "Start"}
          </a>
          <button className="btn ghost" onClick={() => (setLearn(null), setLevel(null), setGoal(null))}>
            {es ? "Cambiar" : "Change"}
          </button>
        </p>
        </>
      )}
      {level === "beginner" && (
        <p className="row">
          <button className="btn ghost" onClick={() => (setLearn(null), setLevel(null), setGoal(null))}>
            {es ? "Cambiar" : "Change"}
          </button>
        </p>
      )}
      <p className="note">{es ? "🔒 Se guarda en este dispositivo · Sin cuenta" : "🔒 Saved locally on this device · No account needed"}</p>
    </section>
  );
}
