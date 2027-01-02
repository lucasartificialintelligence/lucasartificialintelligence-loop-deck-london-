"use client";
/**
 * School subjects in both languages (1 Jan 2027): hear each word and line, then say it. On the English course
 * (Spanish screens) the target is English: a Spanish-speaking pupil following lessons taught in English. On the
 * Spanish course it's Spanish. Nothing about the pupil is kept; Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { SayCheck } from "@/components/MakePlay";
import { subject, type Pair } from "@/content/subjects";
import { BUILDERS } from "@/content/tenth";

type C = "en" | "es";
const pick = (c: C, p: Pair) => ({ say: c === "es" ? p[0] : p[1], means: c === "es" ? p[1] : p[0] });

export function SubjectView({ course, id }: { course: C; id: string }) {
  const s = subject(id)!;
  const en = course === "es";
  const [ks, setKs] = useState<"ks3" | "ks4">("ks3");
  const [open, setOpen] = useState<string | null>(null);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => ctl.current?.abort(), []);
  const hear = (t: string) => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    void speak(t, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.9, signal: ctl.current.signal }).catch(() => {});
  };
  const Word = ({ p }: { p: Pair }) => {
    const w = pick(course, p);
    return (
      <li>
        <button className="btn ghost small" onClick={() => hear(w.say)} aria-label={`🔊 ${w.say}`}>
          🔊 {w.say}
        </button>{" "}
        <span className="muted">{w.means}</span>
      </li>
    );
  };
  return (
    <>
      <div className="chips" role="group" aria-label={en ? "Key stage" : "Etapa"}>
        {(["ks3", "ks4"] as const).map((k) => (
          <button key={k} className={`rp-chip small ${ks === k ? "on" : ""}`} aria-pressed={ks === k} onClick={() => (setKs(k), setOpen(null))}>
            {k === "ks3" ? (en ? "KS3 · Years 7–9 (ages 11–14)" : "KS3 · Years 7–9 (11–14 años)") : en ? "KS4 · Years 10–11 (ages 14–16)" : "KS4 · Years 10–11 (14–16 años)"}
          </button>
        ))}
        <a className="rp-chip small" href={`/subjects/${s.id}/print${course === "es" ? "?c=es" : ""}`}>
          🖨️ {en ? "Word cards" : "Tarjetas de palabras"}
        </a>
      </div>
      <section className="card">
        <h2>🧑‍🏫 {en ? "What the teacher says" : "Lo que dice el profesor"}</h2>
        <ul className="plain">
          {s.teacher.map((p) => (
            <Word key={p[1]} p={p} />
          ))}
        </ul>
      </section>
      <section className="card">
        <h2>🧱 {en ? "Sentence starters for this subject" : "Para empezar frases en esta asignatura"}</h2>
        {(BUILDERS[s.id] ?? []).map(([e, sp]) => {
          const l = course === "es" ? { say: sp, means: e } : { say: e, means: sp };
          return (
            <div key={e} className="big-line">
              <p className="say-big">{l.say}</p>
              <p className="small muted">{l.means}</p>
              <SayCheck target={l.say.replace(/…/g, "").trim()} lang={course} ui={en ? "en" : "es"} />
            </div>
          );
        })}
        <p className="small">
          <a href={`/subjects/command-words${course === "es" ? "?c=es" : ""}`}>{en ? "What do «describe», «explain» and «evaluate» ask for? →" : "¿Qué piden «describe», «explain» y «evaluate»? →"}</a>
        </p>
      </section>
      {s[ks].map((t) => {
        const title = en ? t.title[1] : t.title[0];
        return (
          <section key={t.id} className="card">
            <h2>{title}</h2>
            <ul className="plain">
              {t.words.map((p) => (
                <Word key={p[1]} p={p} />
              ))}
            </ul>
            <button className="btn" aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? null : t.id)}>
              🎙️ {en ? "Say the sentences" : "Di las frases"}
            </button>
            {open === t.id &&
              t.lines.map((p) => {
                const l = pick(course, p);
                return (
                  <div key={p[1]} className="big-line">
                    <p className="say-big">{l.say}</p>
                    <p className="small muted">{l.means}</p>
                    <button className="btn ghost small" onClick={() => hear(l.say)}>
                      🔊 {en ? "Hear it" : "Escúchalo"}
                    </button>
                    <SayCheck target={l.say} lang={course} ui={en ? "en" : "es"} />
                  </div>
                );
              })}
          </section>
        );
      })}
      <p className="small muted">{en ? "Everyday classroom wording, not any exam board's. Your teacher's wording comes first." : "Lenguaje de clase de todos los días, no el de ningún tribunal de examen. Manda lo que diga tu profesor."}</p>
    </>
  );
}
