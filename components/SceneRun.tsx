"use client";
/**
 * Runs one real-life scene (30 Dec, #5 #6 #8 #9 #11 #12): the voice says their line, a hint says what you need to say,
 * you say it out loud and get the phone's estimate. On an interrupt step the voice cuts in («¿Perdona, cómo?») and
 * you say it again, clearly. The speed ladder plays the same scene at 70% → 85% → 100% → 110%.
 */
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { SORRY, type Scene } from "@/content/real-life";
import { saveMine } from "@/components/LearnerExtras";

type Ui = "en" | "es";
export const LADDER = [0.7, 0.85, 1, 1.1];

export default function SceneRun({ scene, course, rate = 0.92, audioOnly = false, onDone }: { scene: Scene; course: "en" | "es"; rate?: number; audioOnly?: boolean; onDone?: (avg: number | null) => void }) {
  const ui: Ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [i, setI] = useState(-1);
  const [phase, setPhase] = useState<"you" | "again">("you");
  const [show, setShow] = useState(false);
  const [scores, setScores] = useState<number[]>([]);
  const [sorry, setSorry] = useState("");
  const ctl = useRef<AbortController | null>(null);
  const step = scene.steps[i];
  const say = (t: string, r = rate) => {
    ctl.current?.abort();
    const c = new AbortController();
    ctl.current = c;
    return speak(t, { lang: course, voice: "a", sex: "f", flavour: "spain", rate: r, signal: c.signal }).catch(() => {});
  };
  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => {
    if (step?.them) void say(step.them);
    setPhase("you");
    setShow(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);
  const next = () => {
    if (step?.interrupt && phase === "you") {
      const s = SORRY[course][Math.floor(Math.random() * SORRY[course].length)]!;
      setSorry(s);
      setPhase("again");
      void say(s, rate);
      return;
    }
    if (i + 1 >= scene.steps.length) {
      setI(scene.steps.length);
      const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
      onDone?.(avg);
      return;
    }
    setI(i + 1);
  };
  if (i < 0)
    return (
      <button className="btn" onClick={() => setI(0)}>
        ▶ {en ? "Start the scene" : "Empieza la escena"}
      </button>
    );
  if (i >= scene.steps.length) {
    const avg = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return (
      <div className="rl-done" aria-live="polite">
        <p className="mk-big">🎉 {en ? "Scene done." : "Escena terminada."}</p>
        {avg !== null && <p>{en ? `Average ${avg}% · the phone's estimate` : `Media ${avg} % · la estimación del móvil`}</p>}
        <button className="btn ghost" onClick={() => (setScores([]), setI(0))}>
          🔁 {en ? "Again" : "Otra vez"}
        </button>
      </div>
    );
  }
  return (
    <div className="rl-step">
      <p className="muted small">
        {en ? `Step ${i + 1} of ${scene.steps.length}` : `Paso ${i + 1} de ${scene.steps.length}`}
      </p>
      {step!.them && (
        <p className="rl-them" lang={course}>
          🗣️ {audioOnly ? (en ? "(listen)" : "(escucha)") : step!.them}{" "}
          <button className="linklike small" onClick={() => void say(step!.them!, 0.7)}>
            🐢 {en ? "again, slowly" : "otra vez, despacio"}
          </button>
        </p>
      )}
      {phase === "again" ? (
        <p className="rl-sorry" aria-live="polite" lang={course}>
          ✋ {sorry} <span className="muted small">{en ? "They didn't catch it: say it again, clearly." : "No te han oído: dilo otra vez, claro."}</span>
        </p>
      ) : (
        <p className="rl-hint">👉 {step!.hint}</p>
      )}
      {show ? (
        <p className="rl-model" lang={course}>
          <b>{step!.you}</b>{" "}
          <button className="linklike small" onClick={() => void say(step!.you)}>
            🔊
          </button>{" "}
          <button className="linklike small" onClick={(e) => (saveMine(course, step!.you, step!.hint), ((e.target as HTMLButtonElement).textContent = en ? "⭐ Saved" : "⭐ Guardada"))}>
            ⭐ {en ? "Save to my phrases" : "Guardar en mis frases"}
          </button>
        </p>
      ) : (
        <button className="linklike small" onClick={() => setShow(true)}>
          {en ? "Show me the line" : "Enséñame la frase"}
        </button>
      )}
      <SayCheck key={`${i}-${phase}`} target={step!.you} lang={course} ui={ui} onScore={(n) => setScores((s) => [...s, n])} />
      <p className="row">
        <button className="btn small" onClick={next}>
          {en ? "Next →" : "Siguiente →"}
        </button>
      </p>
    </div>
  );
}
