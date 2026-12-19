"use client";
/**
 * For a tutor or a class: open your learners' backup files (.loopdeck, from Mi progreso → Descargar copia) and get a
 * results deck for each and a summary for the group, ready to print. Everything happens in this browser: the files are
 * read here and nothing is uploaded or kept. Learners are numbered, not named.
 */
import { useState } from "react";
import { CORE_LESSONS } from "@/lib/lessons-list";
import { isBackup } from "@/lib/backup";
import { DEFAULT_GOAL, buckets, results, slidesWithTargets, targets, type Results, type Slide } from "@/lib/results";
import { TAG_ES } from "@/lib/tags-es";
import type { Attempt, PromptSegment, Tag } from "@/lib/types";
import CohortSeats from "@/components/CohortSeats";

type Learner = { n: number; r: Results; deck: Slide[] };
const tagEs = (t: Tag) => TAG_ES[t];

export default function Tutor() {
  const [learners, setLearners] = useState<Learner[]>([]);
  const [pass, setPass] = useState(DEFAULT_GOAL.pass);
  const [msg, setMsg] = useState("");

  const open = async (files: FileList) => {
    const out: Learner[] = [];
    let bad = 0;
    for (const f of Array.from(files)) {
      try {
        const b: unknown = JSON.parse(await f.text());
        if (!isBackup(b)) {
          bad++;
          continue;
        }
        const attempts = (b.local["loopdeck.attempts"] as (Attempt & { tags?: Tag[] })[]) || [];
        const due = ((b.local["loopdeck.recall.v1"] as { prompt: PromptSegment; due: string; lapses?: number }[]) || []).filter((d) => new Date(d.due) <= new Date());
        const r = results(attempts, CORE_LESSONS, { name: "el objetivo del grupo", pass });
        const bk = buckets(attempts, due, tagEs);
        out.push({ n: out.length + 1, r, deck: slidesWithTargets(r, bk, targets(r, bk, tagEs), tagEs) });
      } catch {
        bad++;
      }
    }
    setLearners(out);
    setMsg(bad ? `${bad} archivo(s) no eran copias de Loop Deck.` : "");
  };

  const avg = (xs: (number | null)[]) => {
    const v = xs.filter((x): x is number => x !== null);
    return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
  };
  const tags = new Map<Tag, number>();
  for (const l of learners) for (const t of l.r.weakTags) tags.set(t, (tags.get(t) || 0) + 1);
  const common = [...tags.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const pc = (x: number | null) => (x === null ? "—" : `${x}%`);

  return (
    <>
      <h1>Para profesores</h1>
      {/* A class bought as a cohort (19 Dec): the pupils' seat codes. Shows nothing without a tutor key on this device. */}
      <CohortSeats ui="es" />
      {/* Teacher mode (19 Dec): set calls as class work and read pupils' result codes. No names, no server. */}
      <p className="card">
        <a className="btn" href="/tutor/work">
          🏫 Poner llamadas como tarea de clase
        </a>{" "}
        <span className="note">Tus alumnos usan solo su número de lista y te mandan un código con sus resultados.</span>
      </p>
      {/* Podcasts (19 Dec): only the school-safe episodes are offered here; the money and relationship ones stay out. */}
      <p className="card">
        <a className="btn ghost" href="/podcasts?c=es&school=1">
          🎧 Spanish podcasts for class
        </a>{" "}
        <a className="btn ghost" href="/podcasts?school=1">
          🎧 Pódcasts en inglés para clase
        </a>{" "}
        <span className="note">Solo los episodios aptos para clase.</span>
      </p>
      <p className="note">Abre las copias de tus alumnos (Mi progreso → Descargar copia). Se leen en este navegador: no se sube ni se guarda nada, y los alumnos van numerados, sin nombres.</p>
      <section className="card noprint">
        <label className="row">
          Nota del objetivo del grupo: {pass}%
          <input type="range" min={50} max={100} step={5} value={pass} onChange={(e) => setPass(Number(e.target.value))} />
        </label>
        <label className="btn">
          Abrir copias (.loopdeck)
          <input type="file" accept=".loopdeck,application/json" multiple hidden onChange={(e) => e.target.files && void open(e.target.files)} />
        </label>
        {msg && <p className="flag">{msg}</p>}
      </section>

      {learners.length > 0 && (
        <>
          <section className="card slide">
            <small>Grupo · {learners.length} alumnos</small>
            <h3>Cómo va el grupo</h3>
            <strong className="bigstat">{pc(avg(learners.map((l) => l.r.index)))}</strong>
            <ul>
              <li>Hablar con claridad: {pc(avg(learners.map((l) => l.r.meters.speaking)))}</li>
              <li>Ritmo y fluidez: {pc(avg(learners.map((l) => l.r.meters.rhythm)))}</li>
              <li>Entender inglés rápido: {pc(avg(learners.map((l) => l.r.meters.ear)))}</li>
              <li>Control de hábitos: {pc(avg(learners.map((l) => l.r.meters.habits)))}</li>
              <li>Llegan al {pass}%: {learners.filter((l) => l.r.pointsLeft === 0).length} de {learners.length}</li>
              {common.length > 0 && <li>Lo que más cuesta al grupo: {common.map(([t, n]) => `${tagEs(t)} (${n})`).join(", ")}</li>}
            </ul>
            <p className="note">Estimación de Loop Deck con las respuestas de cada alumno, no una nota oficial.</p>
          </section>
          <div className="row noprint">
            <button className="btn ghost" onClick={() => window.print()}>
              Descargar en PDF / imprimir
            </button>
          </div>
          {learners.map((l) => (
            <section key={l.n}>
              <h2>Alumno {l.n}</h2>
              <div className="deck">
                {l.deck.map((d, i) => (
                  <article key={d.title} className="slide">
                    <small>
                      Alumno {l.n} · {i + 1} / {l.deck.length}
                    </small>
                    <h3>{d.title}</h3>
                    <strong className="bigstat">{d.big}</strong>
                    <ul>
                      {d.lines.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </>
  );
}
