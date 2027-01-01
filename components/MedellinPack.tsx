"use client";
/**
 * The Medellín Life Pack (1 Jan). Every card ends in speech: hear it, say it, hear it fast, say the problem line.
 * Spoken in a Colombian voice where the device has one; checked as Spanish, any accent counts. The 🎙️ listens only
 * when you tap it; Loop Deck keeps no recordings of your voice.
 */
import { useState } from "react";
import { SayCheck } from "@/components/MakePlay";
import { useCountrySay } from "@/components/CountryPack";
import { AREA_ASK, AREA_HEAR, AREAS, COMUNA13, EAT, MOVE, PLACES, SAFETY, type Card } from "@/content/medellin";

const REC = "es-CO";
function Hear({ t, fast }: { t: string; fast?: boolean }) {
  const say = useCountrySay("paisa");
  return (
    <button className="linklike small" aria-label={`${fast ? "Hear it fast" : "Hear it"}: ${t}`} onClick={() => void say(t, fast ? 1.12 : 0.9)}>
      {fast ? "⏩" : "🔊"}
    </button>
  );
}
function Line({ p, fast }: { p: [string, string]; fast?: boolean }) {
  return (
    <>
      <b lang="es">{p[0]}</b> <Hear t={p[0]} fast={fast} /> <span className="muted small">· {p[1]}</span>
    </>
  );
}

/** One card: four steps, always ending in the learner speaking. */
export function SpeakCard({ card }: { card: Card }) {
  const [step, setStep] = useState(0);
  const steps: { label: string; p: [string, string]; speak: boolean; fast?: boolean }[] = [
    { label: "1 · Hear it", p: card.hear, speak: false },
    { label: "2 · Say it", p: card.say, speak: true },
    { label: "3 · Hear it fast", p: card.fast, speak: false, fast: true },
    { label: "4 · Say it", p: card.problem, speak: true },
  ];
  return (
    <article className="card med-card" id={card.id}>
      <h3>{card.title}</h3>
      {card.note && <p className="small muted">{card.note}</p>}
      <ol className="med-steps">
        {steps.slice(0, step + 1).map((s, k) => (
          <li key={s.label}>
            <span className="small muted">{s.label}</span>
            <br />
            <Line p={s.p} fast={s.fast} />
            {s.speak && <SayCheck key={`${card.id}-${k}`} target={s.p[0]} lang="es" ui="en" rec={REC} />}
          </li>
        ))}
      </ol>
      {step < 3 ? (
        <button className="btn small" onClick={() => setStep(step + 1)}>
          Next →
        </button>
      ) : (
        <button className="linklike small" onClick={() => setStep(0)}>
          Again
        </button>
      )}
    </article>
  );
}

export function Eat() {
  return <div className="mk-grid">{EAT.map((c) => <SpeakCard key={c.id} card={c} />)}</div>;
}

export function Areas() {
  const [pick, setPick] = useState(AREAS[0]!.name);
  const a = AREAS.find((x) => x.name === pick)!;
  return (
    <>
      <p className="small">Names you&apos;ll hear from drivers and friends. Tap one, hear it in a line, then ask about it.</p>
      <div className="row">
        {AREAS.map((x) => (
          <button key={x.name} className={`rp-chip small ${x.name === pick ? "on" : ""}`} onClick={() => setPick(x.name)} lang="es">
            {x.name}
          </button>
        ))}
      </div>
      <div className="card">
        <h3 lang="es">
          {a.name} <Hear t={a.name} />
        </h3>
        <p>
          {a.known} <span className="small muted">({a.kind === "visitors" ? "many visitors go" : "an everyday area"})</span>
        </p>
        <p className="small muted">Hear it</p>
        <p>
          <Line p={AREA_HEAR(a.name)} fast />
        </p>
        <p className="small muted">Ask about it</p>
        <ul className="pack-list">
          {AREA_ASK.map(([es, en]) => {
            const t = es.replace("{x}", a.name);
            return (
              <li key={es}>
                <Line p={[t, en.replace("{x}", a.name)]} />
                <SayCheck key={`${a.name}-${t}`} target={t} lang="es" ui="en" rec={REC} />
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export function Comuna13() {
  return (
    <>
      <p className="card">{COMUNA13.facts}</p>
      <h3>Say it</h3>
      <ul className="pack-list">
        {COMUNA13.say.map((p) => (
          <li key={p[0]}>
            <Line p={p} />
            <SayCheck target={p[0]} lang="es" ui="en" rec={REC} />
          </li>
        ))}
      </ul>
      <h3>Hear it fast</h3>
      <ul className="pack-list">
        {COMUNA13.fast.map((p) => (
          <li key={p[0]}>
            <Line p={p} fast />
          </li>
        ))}
      </ul>
    </>
  );
}

export function Move() {
  return (
    <div className="mk-grid">
      {MOVE.map((g) => (
        <section key={g.title} className="card">
          <h3>{g.title}</h3>
          <ul className="pack-list">
            {g.lines.map((p) => (
              <li key={p[0]}>
                <Line p={p} />
                <SayCheck target={p[0]} lang="es" ui="en" rec={REC} />
              </li>
            ))}
          </ul>
          {g.fast && (
            <>
              <p className="small muted">Hear it fast</p>
              <ul className="pack-list">
                {g.fast.map((p) => (
                  <li key={p[0]}>
                    <Line p={p} fast />
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      ))}
    </div>
  );
}

export function Places() {
  return <div className="mk-grid">{PLACES.map((c) => <SpeakCard key={c.id} card={c} />)}</div>;
}

export function Safety() {
  return (
    <>
      <ul className="pack-list">
        {SAFETY.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
      <ul className="pack-list">
        {SAFETY.lines.map((p) => (
          <li key={p[0]}>
            <Line p={p} />
            <SayCheck target={p[0]} lang="es" ui="en" rec={REC} />
          </li>
        ))}
      </ul>
    </>
  );
}
