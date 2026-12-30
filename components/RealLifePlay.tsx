"use client";
/** One scene with its options (audio only, the speed ladder), and the day-in-the-city journey (30 Dec). */
import { useEffect, useState } from "react";
import SceneRun, { LADDER } from "@/components/SceneRun";
import { swapScene, type Scene } from "@/content/real-life";

export function ScenePage({ scene, course }: { scene: Scene; course: "en" | "es" }) {
  const en = course === "es";
  const [audioOnly, setAudioOnly] = useState(false);
  const [ladder, setLadder] = useState(false);
  const [rung, setRung] = useState(0);
  const [msg, setMsg] = useState("");
  const [swap, setSwap] = useState(false);
  const shown = swap ? swapScene(scene, en ? "en" : "es") : scene;
  return (
    <>
      <p className="row mk-voice">
        <button role="switch" aria-checked={swap} className={`rp-chip small ${swap ? "on" : ""}`} onClick={() => setSwap((v) => !v)}>
          🔄 {en ? "Swap roles: you play the local" : "Cambia los papeles: tú haces de local"}
        </button>
        <button role="switch" aria-checked={audioOnly} className={`rp-chip small ${audioOnly ? "on" : ""}`} onClick={() => setAudioOnly((v) => !v)}>
          🎧 {en ? "Audio only (like a phone call)" : "Solo audio (como una llamada)"}
        </button>
        <button role="switch" aria-checked={ladder} className={`rp-chip small ${ladder ? "on" : ""}`} onClick={() => (setLadder((v) => !v), setRung(0), setMsg(""))}>
          🪜 {en ? "Speed ladder: 70% → 110%" : "Escalera de velocidad: 70 % → 110 %"}
        </button>
      </p>
      {ladder && (
        <p className="rl-ladder" aria-live="polite">
          {LADDER.map((r, k) => (
            <span key={r} className={`mk-level ${k === rung ? "on" : k < rung ? "done" : ""}`}>
              {Math.round(r * 100)}%
            </span>
          ))}{" "}
          {msg}
        </p>
      )}
      <SceneRun
        key={`${ladder}-${rung}-${audioOnly}-${swap}`}
        scene={shown}
        course={course}
        audioOnly={audioOnly}
        rate={ladder ? LADDER[rung]! : 0.92}
        onDone={(avg) => {
          if (!ladder) return;
          if (avg === null || avg >= 85) {
            if (rung + 1 < LADDER.length) {
              setRung(rung + 1);
              setMsg(en ? "Unlocked the next speed." : "Desbloqueada la siguiente velocidad.");
            } else setMsg(en ? "🏆 Top speed, done." : "🏆 Velocidad máxima, hecho.");
          } else setMsg(en ? `Average ${avg}%: get 85% to unlock the next speed.` : `Media ${avg} %: saca un 85 % para desbloquear la siguiente.`);
        }}
      />
    </>
  );
}

export function DayJourney({ scenes, course }: { scenes: Scene[]; course: "en" | "es" }) {
  const en = course === "es";
  const KEY = `loopdeck.day.${course}`;
  const [at, setAt] = useState(0);
  const [done, setDone] = useState<string | null>(null);
  useEffect(() => {
    try {
      setDone(localStorage.getItem(KEY));
    } catch {
      /* private mode */
    }
  }, [KEY]);
  const s = scenes[at];
  return (
    <div className="rl-day">
      <ol className="rl-timeline">
        {scenes.map((x, k) => (
          <li key={x.id} className={k === at ? "on" : k < at ? "done" : ""}>
            {x.icon} {x.title[en ? "en" : "es"]}
          </li>
        ))}
      </ol>
      {done && <p className="muted small">🏅 {en ? `You finished the whole day on ${done}.` : `Terminaste el día entero el ${done}.`}</p>}
      {s ? (
        <section className="card">
          <h2>
            {s.icon} {s.title[en ? "en" : "es"]}
          </h2>
          <SceneRun
            key={s.id}
            scene={s}
            course={course}
            onDone={() => {
              if (at + 1 >= scenes.length) {
                const d = new Date().toISOString().slice(0, 10);
                setDone(d);
                try {
                  localStorage.setItem(KEY, d);
                } catch {
                  /* private mode */
                }
              }
              setTimeout(() => setAt(at + 1), 1200);
            }}
          />
        </section>
      ) : (
        <section className="card">
          <p className="mk-big">🏅 {en ? "The whole day, done!" : "¡El día entero, hecho!"}</p>
          <button className="btn ghost" onClick={() => setAt(0)}>
            🔁 {en ? "Start the day again" : "Empieza el día otra vez"}
          </button>
        </section>
      )}
    </div>
  );
}
