"use client";
/**
 * Civics practice (19 Dec): Life in the UK (English course) or the CCSE (Spanish course). Practice one question at a
 * time with the reason straight away, or a timed practice test the length of the real one. The question can be shown
 * in your own language too. Our own questions, not official ones. Best score kept on this device only.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { MOCK, quizFor } from "@/content/citizenship";
import { loadBest, mark, pickTest, saveBest, type Best, type Marked } from "@/lib/quiz";
import { chime, ding } from "@/lib/audio";

const T = {
  es: { practice: "📚 Practicar", test: "⏱️ Examen de práctica", all: "Todos los temas", show: "Ver en español", hide: "Ocultar", right: "✓ Correcto.", wrong: "✗ No.", next: "Siguiente →", startTest: (n: number, m: number) => `Empezar: ${n} preguntas, ${m} minutos`, finish: "Terminar y corregir", left: "Quedan", answered: (a: number, n: number) => `${a} de ${n} contestadas`, result: (r: number, n: number) => `${r} de ${n} bien`, passLine: (p: number, n: number) => `Para aprobar el examen de verdad hacen falta ${p} de ${n}.`, over: "✓ Por encima de esa nota en esta práctica.", under: "Todavía por debajo de esa nota. Repasa los temas de abajo y vuelve a intentarlo.", review: "Para repasar:", again: "↺ Otro examen de práctica", best: (r: number, n: number) => `Tu mejor examen de práctica: ${r} de ${n}.`, timeUp: "Se acabó el tiempo.", honest: "Preguntas escritas por Loop Deck con datos del material oficial: no son preguntas oficiales, y una nota aquí no predice la del examen.", yourAnswer: "Tu respuesta:", answer: "Respuesta:", none: "(sin contestar)" },
  en: { practice: "📚 Practise", test: "⏱️ Practice test", all: "All topics", show: "Show in English", hide: "Hide", right: "✓ Right.", wrong: "✗ Not quite.", next: "Next →", startTest: (n: number, m: number) => `Start: ${n} questions, ${m} minutes`, finish: "Finish and mark", left: "Left", answered: (a: number, n: number) => `${a} of ${n} answered`, result: (r: number, n: number) => `${r} of ${n} right`, passLine: (p: number, n: number) => `The real test needs ${p} of ${n} to pass.`, over: "✓ Above that mark in this practice.", under: "Not there yet. Go over the topics below and try again.", review: "To go over:", again: "↺ Another practice test", best: (r: number, n: number) => `Your best practice test: ${r} of ${n}.`, timeUp: "Time's up.", honest: "Questions written by Loop Deck from facts in the official material: not official questions, and a score here doesn't predict your result.", yourAnswer: "Your answer:", answer: "Answer:", none: "(not answered)" },
};

export default function CivicsQuiz({ c }: { c: "en" | "es" }) {
  const ui = c === "en" ? "es" : "en";
  const t = T[ui];
  const bank = quizFor(c);
  const mock = MOCK[c];
  const topics = useMemo(() => [...new Set(bank.map((q) => q.topic))], [bank]);
  const [mode, setMode] = useState<"practice" | "test">("practice");
  const [topic, setTopic] = useState("");
  const [k, setK] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [showX, setShowX] = useState(false);
  const [order, setOrder] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [ends, setEnds] = useState(0);
  const [now, setNow] = useState(0);
  const [marked, setMarked] = useState<Marked | null>(null);
  const [best, setBest] = useState<Best | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  // The timer marks the test from a ref, so it sees the latest answers.
  const ansRef = useRef(answers);
  ansRef.current = answers;
  useEffect(() => setBest(loadBest(c)), [c]);

  const pool = useMemo(() => bank.map((_, i) => i).filter((i) => !topic || bank[i]!.topic === topic), [bank, topic]);
  const qi = pool[k % Math.max(1, pool.length)] ?? 0;
  const q = bank[qi]!;

  const finish = (out = false) => {
    setTimedOut(out);
    const m = mark(bank, order, ansRef.current, mock.pass);
    setMarked(m);
    setEnds(0);
    setBest(saveBest(c, m));
    chime();
  };
  useEffect(() => {
    if (!ends) return;
    const id = setInterval(() => {
      setNow(Date.now());
      if (Date.now() >= ends) finish(true);
    }, 500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ends]);
  const startTest = () => {
    setOrder(pickTest(bank, mock.n, Date.now()));
    setAnswers({});
    setMarked(null);
    setTimedOut(false);
    setEnds(Date.now() + mock.mins * 60_000);
    setNow(Date.now());
  };
  const leftS = Math.max(0, Math.round((ends - now) / 1000));

  return (
    <section className="civics card" lang={ui}>
      <div className="row" role="tablist">
        <button role="tab" aria-selected={mode === "practice"} className={`rp-chip ${mode === "practice" ? "on" : ""}`} onClick={() => setMode("practice")}>
          {t.practice}
        </button>
        <button role="tab" aria-selected={mode === "test"} className={`rp-chip ${mode === "test" ? "on" : ""}`} onClick={() => setMode("test")}>
          {t.test}
        </button>
      </div>

      {mode === "practice" && (
        <>
          <div className="row civ-topics">
            {["", ...topics].map((x) => (
              <button key={x || "all"} className={`rp-chip small ${topic === x ? "on" : ""}`} onClick={() => (setTopic(x), setK(0), setChosen(null), setShowX(false))}>
                {x || t.all}
              </button>
            ))}
          </div>
          <p className="civ-count">
            {(k % pool.length) + 1} / {pool.length}
          </p>
          <p className="civ-q" lang={c}>
            <b>{q.q}</b>
          </p>
          {showX ? <p className="note">{q.qx}</p> : null}
          <button className="btn ghost small" onClick={() => setShowX((v) => !v)}>
            {showX ? t.hide : t.show}
          </button>
          <div className="civ-opts" lang={c}>
            {q.o.map((o, i) => (
              <button
                key={i}
                className={`civ-opt ${chosen !== null && i === q.a ? "good" : ""} ${chosen === i && i !== q.a ? "bad" : ""}`}
                disabled={chosen !== null}
                onClick={() => (setChosen(i), i === q.a && ding())}
              >
                {o}
              </button>
            ))}
          </div>
          {chosen !== null && (
            <p className="civ-why" role="status">
              <b>{chosen === q.a ? t.right : t.wrong}</b> {q.why}
            </p>
          )}
          {chosen !== null && (
            <button className="btn" onClick={() => (setK((x) => x + 1), setChosen(null), setShowX(false))}>
              {t.next}
            </button>
          )}
        </>
      )}

      {mode === "test" && (
        <>
          {best && <p className="note">🏅 {t.best(best.right, best.of)}</p>}
          {!ends && !marked && (
            <button className="btn" onClick={startTest}>
              {t.startTest(mock.n, mock.mins)}
            </button>
          )}
          {ends > 0 && (
            <>
              <p className="civ-timer" aria-live="off">
                ⏱️ {t.left} {Math.floor(leftS / 60)}:{String(leftS % 60).padStart(2, "0")} · {t.answered(Object.keys(answers).length, order.length)}
              </p>
              <ol className="civ-test" lang={c}>
                {order.map((i) => (
                  <li key={i}>
                    <p>
                      <b>{bank[i]!.q}</b>
                    </p>
                    <div className="civ-opts">
                      {bank[i]!.o.map((o, j) => (
                        <button key={j} className={`civ-opt ${answers[i] === j ? "picked" : ""}`} aria-pressed={answers[i] === j} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}>
                          {o}
                        </button>
                      ))}
                    </div>
                  </li>
                ))}
              </ol>
              <button className="btn" onClick={() => finish()}>
                {t.finish}
              </button>
            </>
          )}
          {marked && (
            <div className="civ-result" role="status">
              {timedOut && <p className="note">{t.timeUp}</p>}
              <p className="civ-score">{t.result(marked.right, marked.of)}</p>
              <p>{t.passLine(mock.pass, mock.n)}</p>
              <p>
                <b>{marked.passed ? t.over : t.under}</b>
              </p>
              {marked.review.length > 0 && (
                <p>
                  {t.review} {marked.review.join(" · ")}
                </p>
              )}
              <ol className="civ-test">
                {order
                  .filter((i) => answers[i] !== bank[i]!.a)
                  .map((i) => (
                    <li key={i}>
                      <span lang={c}>
                        <b>{bank[i]!.q}</b>
                      </span>
                      <br />
                      <small>
                        {t.yourAnswer} <span lang={c}>{answers[i] === undefined ? t.none : bank[i]!.o[answers[i]!]}</span> · {t.answer} <b lang={c}>{bank[i]!.o[bank[i]!.a]}</b>
                      </small>
                      <br />
                      <small>{bank[i]!.why}</small>
                    </li>
                  ))}
              </ol>
              <button className="btn" onClick={startTest}>
                {t.again}
              </button>
            </div>
          )}
        </>
      )}
      <p className="note">{t.honest}</p>
    </section>
  );
}
