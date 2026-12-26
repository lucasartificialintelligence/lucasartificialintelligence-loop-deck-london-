"use client";
import "@/styles/feat-slide.css";
/**
 * The summary deck (the owner, 17 Dec: "one click… a clean deck from a finished lesson or roleplay", for learners and
 * for teachers). Slides you scroll through on screen, one per page when saved as a PDF from the print dialog.
 * The learner's version adds their own results, read from this phone only (scores, the phrases they missed, the
 * roleplay's "your version vs natural", the phrases saved for review). The teacher's version uses the lesson alone:
 * warm-up, formula, traps, practice with answers on the next slide, pair work with the curveball on its own slide.
 * Nothing is sent anywhere; no names appear on any slide.
 */
import { useEffect, useState } from "react";
import type { DeckData, RpKept } from "@/lib/deck";
import { rpKey } from "@/lib/deck";
import { loadAttempts } from "@/lib/store";
import { loadEsAttempts } from "./SpanishPlayer";

type Mine = { avg: number | null; tries: number; misses: { heard: string; target: string }[]; saved: string[]; rp: RpKept | null };

const L = {
  es: { mine: "Mi resumen", teacher: "Versión para profes", pdf: "🖨️ Guardar como PDF", back: "← Volver a la lección", goal: "El objetivo", score: "Tu nota media", tries: "respuestas", noScore: "Aún no hay notas en este móvil: haz la lección y vuelve.", formula: "La fórmula", ojo: "Ojo", practice: "Practica: dilo en inglés", answers: "Las respuestas", warm: "Calentamiento", warmHint: "¿Cómo lo dirías en inglés?", toImprove: "Para mejorar", heard: "Dijiste", natural: "Natural", saved: "Tus frases guardadas", none: "Nada que mejorar aquí. ¡Muy bien!", slips: "Errores típicos", pair: "En parejas", pairA: "A: el camarero", pairB: "B: el cliente", curve: "⚡ Imprevisto", kit: "El kit", end: "¡Listo!", endHint: "Repite la lección en Loop Deck para fijarlo.", rp: "Tu escena", firstOk: (a: number, b: number) => `${a} de ${b} respuestas a la primera`, deckTeacher: "Para el aula: sin datos de ningún alumno." },
  en: { mine: "My summary", teacher: "Teacher's version", pdf: "🖨️ Save as PDF", back: "← Back to the lesson", goal: "The goal", score: "Your average score", tries: "answers", noScore: "No scores on this phone yet: do the lesson and come back.", formula: "The formula", ojo: "Watch out", practice: "Practise: say it in Spanish", answers: "The answers", warm: "Warm-up", warmHint: "How would you say it in Spanish?", toImprove: "To improve", heard: "You said", natural: "Natural", saved: "Your saved phrases", none: "Nothing to improve here. Well done!", slips: "Typical mistakes", pair: "In pairs", pairA: "A: the waiter", pairB: "B: the customer", curve: "⚡ Curveball", kit: "The toolkit", end: "Done!", endHint: "Do the lesson again in Loop Deck to make it stick.", rp: "Your scene", firstOk: (a: number, b: number) => `${a} of ${b} answers first time`, deckTeacher: "For the classroom: no learner's data." },
};

function readMine(d: DeckData): Mine {
  const mine: Mine = { avg: null, tries: 0, misses: [], saved: [], rp: null };
  try {
    if (d.lang === "en") {
      const a = loadAttempts().filter((x) => x.lessonId === d.id);
      mine.tries = a.length;
      if (a.length) mine.avg = Math.round(a.reduce((s, x) => s + x.scores.overall, 0) / a.length);
      const seen = new Set<string>();
      for (const x of [...a].reverse()) {
        if (x.scores.overall >= 70 || seen.has(x.target)) continue;
        seen.add(x.target);
        mine.misses.push({ heard: x.heard, target: x.target });
      }
    } else {
      const a = loadEsAttempts().filter((x) => x.lessonId === d.id);
      mine.tries = a.length;
      if (a.length) mine.avg = Math.round(a.reduce((s, x) => s + x.score, 0) / a.length);
    }
    const q = JSON.parse(localStorage.getItem("loopdeck.recall.v1") || "[]") as { lessonId: string; prompt: { answers: { text: string }[] } }[];
    mine.saved = q.filter((x) => x.lessonId === d.id || x.lessonId === `roleplay-${d.id}`).map((x) => x.prompt.answers[0]?.text ?? "").filter(Boolean);
    const rp = localStorage.getItem(rpKey(d.id));
    if (rp) mine.rp = JSON.parse(rp) as RpKept;
  } catch {
    /* private mode */
  }
  mine.misses = mine.misses.slice(0, 6);
  return mine;
}

function Slide({ n, of, title, color, children }: { n: number; of: number; title: string; color: string; children: React.ReactNode }) {
  return (
    <section className="slide" style={{ ["--c" as string]: color }}>
      <header>
        <strong>{title}</strong>
        <span>
          {n}/{of}
        </span>
      </header>
      <div className="slide-body">{children}</div>
    </section>
  );
}

export default function ResumenDeck({ d, teacher }: { d: DeckData; teacher: boolean }) {
  const t = L[d.ui];
  const [mine, setMine] = useState<Mine | null>(null);
  useEffect(() => setMine(teacher ? null : readMine(d)), [d, teacher]);

  const slides: { title: string; body: React.ReactNode }[] = [];
  slides.push({
    title: d.title,
    body: (
      <div className="slide-cover">
        <span className="slide-icon">{d.icon}</span>
        <h2>{d.title}</h2>
        <p>
          <b>{t.goal}:</b> {d.goal}
        </p>
        {teacher ? (
          <small>{t.deckTeacher}</small>
        ) : mine && mine.avg !== null ? (
          <div className="slide-score">
            <b>{mine.avg}%</b>
            <span>
              {t.score} · {mine.tries} {t.tries}
            </span>
          </div>
        ) : mine?.rp ? (
          <div className="slide-score">
            <b>
              {mine.rp.firstOk}/{mine.rp.of}
            </b>
            <span>{t.firstOk(mine.rp.firstOk, mine.rp.of)}</span>
          </div>
        ) : (
          <small>{t.noScore}</small>
        )}
      </div>
    ),
  });
  if (teacher && d.prompts.length)
    slides.push({
      title: t.warm,
      body: (
        <>
          <p className="slide-hint">{t.warmHint}</p>
          <ol className="slide-list big" lang={d.ui}>
            {d.prompts.slice(0, 6).map((p) => (
              <li key={p.cue}>{p.cue}</li>
            ))}
          </ol>
        </>
      ),
    });
  if (d.card)
    slides.push({
      title: `💡 ${t.formula}: ${d.card.title}`,
      body: (
        <ul className="slide-rows" lang={d.lang}>
          {d.card.rows.map((r) => (
            <li key={r.say}>
              <b>{r.say}</b>
              <span>{r.means}</span>
              {r.then && <em>{r.then}</em>}
            </li>
          ))}
        </ul>
      ),
    });
  if (d.roleplay)
    slides.push({
      title: `🧰 ${t.kit}`,
      body: (
        <ul className="slide-rows" lang={d.lang}>
          {d.roleplay.toolkit.map((r) => (
            <li key={r.say}>
              <b>{r.say}</b>
              <span>{r.means}</span>
            </li>
          ))}
        </ul>
      ),
    });
  const ojo = d.card?.rules ?? [];
  if (ojo.length)
    slides.push({
      title: `⚠️ ${t.ojo}`,
      body: (
        <ul className="slide-list">
          {ojo.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      ),
    });
  if (teacher && d.slips.length)
    slides.push({
      title: `🚫 ${t.slips}`,
      body: (
        <ul className="slide-slips" lang={d.lang}>
          {d.slips.slice(0, 6).map((s) => (
            <li key={s.said}>
              <s>{s.said}</s>
              <span lang={d.ui}>{s.fix}</span>
            </li>
          ))}
        </ul>
      ),
    });
  if (teacher && d.roleplay) {
    slides.push({
      title: `🎭 ${t.pair}`,
      body: (
        <div className="slide-pair" lang={d.lang}>
          <div>
            <b>{t.pairA}</b>
            <ol>
              {d.roleplay.turns.filter((x) => !x.curve).map((x) => (
                <li key={x.say}>{x.say}</li>
              ))}
            </ol>
          </div>
          <div>
            <b>{t.pairB}</b>
            <ol>
              {d.roleplay.toolkit.map((x) => (
                <li key={x.say}>{x.say}</li>
              ))}
            </ol>
          </div>
        </div>
      ),
    });
    slides.push({
      title: t.curve,
      body: (
        <ul className="slide-list big" lang={d.lang}>
          {d.roleplay.turns.filter((x) => x.curve).map((x) => (
            <li key={x.say}>
              {x.say}
              <small lang={d.ui}> · {x.means}</small>
            </li>
          ))}
        </ul>
      ),
    });
  }
  if (d.prompts.length && !d.roleplay) {
    slides.push({
      title: `🗣️ ${t.practice}`,
      body: (
        <ol className="slide-list" lang={d.ui}>
          {d.prompts.slice(0, 8).map((p) => (
            <li key={p.cue}>{p.cue}</li>
          ))}
        </ol>
      ),
    });
    slides.push({
      title: `✅ ${t.answers}`,
      body: (
        <ol className="slide-list" lang={d.lang}>
          {d.prompts.slice(0, 8).map((p) => (
            <li key={p.cue}>
              <b>{p.answer}</b>
            </li>
          ))}
        </ol>
      ),
    });
  }
  if (!teacher && mine) {
    const ups = mine.rp?.upgrades.length ? mine.rp.upgrades.map((u) => ({ heard: u.heard, target: u.natural })) : mine.misses;
    slides.push({
      title: `✨ ${d.roleplay ? t.rp : t.toImprove}`,
      body: ups.length ? (
        <ul className="slide-slips" lang={d.lang}>
          {ups.map((u) => (
            <li key={u.target}>
              {u.heard && (
                <span>
                  {t.heard}: «{u.heard}»
                </span>
              )}
              <b>
                {t.natural}: {u.target}
              </b>
            </li>
          ))}
        </ul>
      ) : (
        <p className="slide-hint">{t.none}</p>
      ),
    });
    if (mine.saved.length)
      slides.push({
        title: `★ ${t.saved}`,
        body: (
          <div className="slide-cards" lang={d.lang}>
            {mine.saved.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        ),
      });
  }
  slides.push({ title: t.end, body: <p className="slide-hint big">🎉 {t.endHint}</p> });

  return (
    <div className="resumen" lang={d.ui}>
      <div className="resumen-bar">
        <a href={d.back}>{t.back}</a>
        <span className="resumen-tabs">
          <a href={`/resumen/${d.id}`} aria-current={!teacher ? "page" : undefined}>
            {t.mine}
          </a>
          <a href={`/resumen/${d.id}?para=profes`} aria-current={teacher ? "page" : undefined}>
            👩‍🏫 {t.teacher}
          </a>
        </span>
        <button className="btn" onClick={() => window.print()}>
          {t.pdf}
        </button>
      </div>
      <div className="slides">
        {slides.map((s, i) => (
          <Slide key={i} n={i + 1} of={slides.length} title={s.title} color={d.color}>
            {s.body}
          </Slide>
        ))}
      </div>
    </div>
  );
}
