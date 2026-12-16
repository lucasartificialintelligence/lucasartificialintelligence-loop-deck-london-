"use client";
/**
 * Tap mode (lib/tap.ts): ten quick screen-on activities for when you can't speak out loud. Ear picks, chunk order and
 * spot-the-habit, from the course's own lines, saved into progress like any answer. A booster; speaking stays the core.
 */
import { useEffect, useState } from "react";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { gradeTap, shuffle, tapItems, type TapItem } from "@/lib/tap";
import { speak } from "@/lib/audio";
import { loadSettings, saveAttempt } from "@/lib/store";
import type { Tag } from "@/lib/types";

const HABIT_TAGS: Tag[] = ["age", "e-before-s", "final-s", "th", "silent-h", "tense"];

export default function Tap() {
  const [items, setItems] = useState<TapItem[]>([]);
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [placed, setPlaced] = useState<string[]>([]);
  const [pool, setPool] = useState<string[]>([]);
  const [done, setDone] = useState<{ score: number; right: boolean } | null>(null);
  const [total, setTotal] = useState<number[]>([]);
  useEffect(() => setItems(tapItems(ALL_LESSONS, Date.now() % 100_000)), []);
  const it = items[k];
  useEffect(() => {
    if (it?.kind === "order") {
      setPool(shuffle(it.chunks, k + 3));
      setPlaced([]);
    }
  }, [it, k]);

  const save = (item: TapItem, score: number, right: boolean, said: string) => {
    const flagTag = item.kind === "habit" && !right ? item.tags.find((t) => HABIT_TAGS.includes(t)) ?? item.tags[0] : undefined;
    saveAttempt({
      lessonId: "tap",
      segmentId: item.id.slice(0, 30),
      at: new Date().toISOString(),
      target: item.kind === "order" ? item.explain : item.options[item.answer]!,
      heard: said,
      matched: right ? said : null,
      street: false,
      scores: { accuracy: score, completeness: score, flow: score, rhythm: null, overall: score },
      timing: { ms: 0, wordsPerSec: 0, pauses: 0 },
      flags: flagTag ? [{ tag: flagTag, note: item.explain }] : [],
      words: [],
      engine: "device",
      kind: item.kind === "ear" ? "tap-ear" : "tap",
      tags: item.tags,
    });
    setTotal((t) => [...t, score]);
  };
  const choose = (i: number) => {
    if (!it || it.kind === "order" || done) return;
    setPicked(i);
    const g = gradeTap(it, i);
    setDone(g);
    save(it, g.score, g.right, it.options[i]!);
  };
  const check = () => {
    if (!it || it.kind !== "order") return;
    const g = gradeTap(it, placed);
    setDone(g);
    save(it, g.score, g.right, placed.join(" "));
  };
  const next = () => {
    setK((x) => x + 1);
    setPicked(null);
    setDone(null);
  };
  const hear = (text: string) => {
    const s = loadSettings();
    void speak(text, { lang: "en", voice: "local", flavour: s.flavour, rate: 1.15, signal: new AbortController().signal }).catch(() => {});
  };

  if (!items.length) return <p className="note">Preparando…</p>;
  if (k >= items.length) {
    const avg = Math.round(total.reduce((a, b) => a + b, 0) / Math.max(1, total.length));
    return (
      <>
        <h1>Modo tocar</h1>
        <section className="card">
          <h3>{avg}% en {total.length} actividades</h3>
          <p className="note">Guardado en tu progreso. Cuando puedas hablar, lo que más fija el inglés es decirlo en voz alta: vuelve a una lección.</p>
          <div className="row">
            <button className="btn" onClick={() => (setItems(tapItems(ALL_LESSONS, Date.now() % 100_000)), setK(0), setTotal([]))}>
              Otras diez
            </button>
            <a className="btn ghost" href="/results">
              Mis resultados
            </a>
          </div>
        </section>
      </>
    );
  }
  const cur: TapItem = items[k]!;
  return (
    <>
      <h1>Modo tocar</h1>
      <p className="note">
        Para cuando no puedes hablar en voz alta. {k + 1} / {items.length}
      </p>
      <section className="card">
        {cur.kind === "ear" && (
          <>
            <h3>¿Qué ha dicho?</h3>
            <button className="btn" onClick={() => cur.kind === "ear" && hear(cur.play)}>
              ▶ Escuchar
            </button>
          </>
        )}
        {cur.kind === "habit" && (
          <>
            <h3>¿Cuál tiene el error típico del español?</h3>
            <p className="note">{cur.es}</p>
          </>
        )}
        {cur.kind !== "order" && (
          <div className="choices">
            {cur.options.map((o, i) => (
              <button key={o} className={`btn ghost ${done ? (i === cur.answer ? "right" : i === picked ? "wrong" : "") : ""}`} onClick={() => choose(i)} disabled={!!done}>
                {o}
              </button>
            ))}
          </div>
        )}
        {cur.kind === "order" && (
          <>
            <h3>Ordena la frase</h3>
            <p className="note">{cur.es}</p>
            <div className="chunks placed">
              {placed.map((c, i) => (
                <button key={`${c}${i}`} className="btn" disabled={!!done} onClick={() => (setPlaced(placed.filter((_, j) => j !== i)), setPool([...pool, c]))}>
                  {c}
                </button>
              ))}
              {!placed.length && <span className="note">Toca los bloques en orden</span>}
            </div>
            <div className="chunks">
              {pool.map((c, i) => (
                <button key={`${c}${i}`} className="btn ghost" disabled={!!done} onClick={() => (setPool(pool.filter((_, j) => j !== i)), setPlaced([...placed, c]))}>
                  {c}
                </button>
              ))}
            </div>
            {!done && (
              <button className="btn" disabled={pool.length > 0} onClick={check}>
                Comprobar
              </button>
            )}
          </>
        )}
        {done && (
          <>
            <p className="flag">
              <strong>{done.right ? "¡Bien!" : `${done.score}%`}</strong> {cur.explain}
            </p>
            {cur.kind === "order" && (
              <button className="btn ghost" onClick={() => hear(cur.explain)}>
                ▶ Oírla
              </button>
            )}
            <button className="btn" onClick={next}>
              Siguiente
            </button>
          </>
        )}
      </section>
    </>
  );
}
