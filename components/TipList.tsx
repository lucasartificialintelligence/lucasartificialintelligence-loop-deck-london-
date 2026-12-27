"use client";
/**
 * The hints & tips as a learning map (the owner's Gemini review, 17 Dec: "a vertical wall of identical blue cards";
 * then "it's not eye-catching enough"). Each chapter has its own colour and icon and is a row you swipe sideways, so
 * the page is short and every chapter looks different.
 * A progress bar; chapters you can fold; your next one lit up with a Start button; done ones ticked and quieter, with
 * Repeat; a two-column grid on wide screens. Progress is read from this phone (3 answers in a lesson = done), as the
 * start path does. Both tracks: `ui` is the learner's language (en on the Spanish track, es on the English one).
 */
import { useEffect, useState } from "react";
import { readProgress } from "./FoundationPath";
import { TIP_ICONS } from "@/lib/tip-icons";
import SceneCover from "./SceneCover";
import { stepLook } from "@/lib/step-look";

export type TipItem = {
  id: string;
  n: number;
  href: string;
  title: string;
  summary: string;
  minutes: number;
  scene?: boolean;
};
export type TipChapter = {
  title: string;
  tag: string;
  icon: string;
  color: string;
  items: TipItem[];
};

const W = {
  en: {
    done: "done",
    of: "of",
    left: "min left",
    next: "Next up",
    start: "Start",
    repeat: "Repeat",
    open: "Open",
    all: "All done. Pick any to repeat.",
    progress: "Your hints & tips",
  },
  es: {
    done: "hechos",
    of: "de",
    left: "min por hacer",
    next: "Lo siguiente",
    start: "Empezar",
    repeat: "Repetir",
    open: "Abrir",
    all: "Todos hechos. Repite el que quieras.",
    progress: "Tus trucos",
  },
};

export default function TipList({ chapters, order, ui }: { chapters: TipChapter[]; order: string[]; ui: "en" | "es" }) {
  const w = W[ui];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  useEffect(() => setAnswers(readProgress().answers), []);
  const isDone = (id: string) => (answers[id] ?? 0) >= 3;
  const all = chapters.flatMap((c) => c.items);
  const doneN = all.filter((i) => isDone(i.id)).length;
  const nextId = order.find((id) => !isDone(id)) ?? null;
  const left = all.filter((i) => !isDone(i.id)).reduce((a, i) => a + i.minutes, 0);
  const pct = all.length ? Math.round((doneN / all.length) * 100) : 0;
  return (
    <div className="tiplist">
      <div className="tipprog" aria-label={`${w.progress}: ${doneN} ${w.of} ${all.length}`}>
        <div className="tipprog-top">
          <strong>
            {doneN} {w.of} {all.length} {w.done}
          </strong>
          <small>{nextId ? `~${left} ${w.left}` : w.all}</small>
        </div>
        <div className="tipprog-bar">
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>
      {(() => {
        // 27 Dec: covers vary by the order cards are shown, so cards side by side never look alike.
        const seq = new Map<string, number>();
        chapters.flatMap((c) => c.items).forEach((i, k) => seq.set(i.id, k + 1));
        return chapters.map((c) => {
          const cDone = c.items.filter((i) => isDone(i.id)).length;
          return (
            <section key={c.title} className="tipch" style={{ ["--c" as string]: c.color }}>
              <div className="tipch-head">
                <span className="tipch-icon" aria-hidden="true">
                  {c.icon}
                </span>
                <span className="tipch-title">{c.title}</span>
                <span className="tipch-count">
                  {cDone}/{c.items.length}
                </span>
              </div>
              <div className="tiprow" role="list">
                {c.items.map((i) => {
                  const state = isDone(i.id) ? "done" : i.id === nextId ? "next" : "later";
                  return (
                    <a key={i.id} role="listitem" href={i.href} className={`tipcard2 pic ${state}`} aria-current={state === "next" ? "step" : undefined}>
                      <span className="tipcard2-cover">
                        <SceneCover setting={stepLook(i.href).setting} icon={TIP_ICONS[i.id] ?? c.icon} n={seq.get(i.id) ?? i.n} id={`t${i.id}`} title={`${i.title} ${i.summary}`} />
                        <span className="scene-play" aria-hidden="true">
                          ▶
                        </span>
                      </span>
                      <div className="tipcard2-top">
                        <span className="tipicon" aria-hidden="true">
                          {TIP_ICONS[i.id] ?? c.icon}
                          {state === "done" && <span className="tipcheck">✓</span>}
                        </span>
                        <span className="tipcard2-right">
                          {i.scene && (
                            <span className="tipscene" title={ui === "es" ? "Tiene escena para practicar" : "Has a scene to practise in"}>
                              🎬
                            </span>
                          )}
                          {state === "next" ? <span className="tipnext">{w.next}</span> : <span className="tipnum">#{i.n}</span>}
                        </span>
                      </div>
                      <strong>{i.title}</strong>
                      <small>{i.summary}</small>
                      <span className="tipgo">
                        <span>~{i.minutes} min</span>
                        <b>{state === "done" ? `↺ ${w.repeat}` : state === "next" ? `▶ ${w.start}` : `${w.open} →`}</b>
                      </span>
                    </a>
                  );
                })}
              </div>
            </section>
          );
        });
      })()}
    </div>
  );
}
