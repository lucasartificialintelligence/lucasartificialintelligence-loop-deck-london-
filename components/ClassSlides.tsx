"use client";
/**
 * The class-work deck (19 Dec): title with the short link, one slide per task, phrases for asking for help, and how
 * to send the result. ← → or click to move; T for the teacher view (answers); Print makes a PDF, one slide per page.
 * Pupils appear only as "your number in the class"; there are no names.
 */
import { useEffect, useState } from "react";
import { classLink, type Work } from "@/lib/class-work";

export type SlideTask =
  | { kind: "call"; title: string; goal: string; lines: { say: string; means: string; start: string; answer: string }[] }
  | { kind: "dictation"; title: string; lines: string[] }
  | { kind: "street"; title: string; places: string[] };

const T = {
  en: {
    practice: "Speaking practice",
    minutes: (m: number) => `${m} minutes`,
    steps: ["Open the link on a phone, tablet or computer.", "Type your number in the class (never your name).", "Do each task out loud. Earphones help.", "Copy your message and send it to your teacher."],
    call: "📞 Call",
    dict: "✍️ Dictation",
    dictHow: (n: number) => `Listen and write what you hear: ${n} lines.`,
    starters: "Start with:",
    memory: "From memory this time: no starters.",
    help: "Stuck? Ask:",
    helpEs: ["¿Puedes repetir, por favor?", "Más despacio, por favor.", "¿Qué significa…?"],
    helpEn: ["Sorry, could you say that again?", "Could you slow down, please?", "What does … mean?"],
    helpNote: "Asking for a repeat is a real skill, and it counts in your favour.",
    end: "Finished?",
    endSteps: ["Copy your message (the button under your code).", "Send it to your teacher the way your class usually does."],
    teacher: "Teacher view (T)",
    pupils: "Pupil view (T)",
    print: "🖨️ Print / PDF",
    answers: "Answers",
    streetHow: "Walk along the street and talk to the three characters. Each conversation stamps your passport.",
    of: (i: number, n: number) => `${i} / ${n}`,
  },
  es: {
    practice: "Práctica oral",
    minutes: (m: number) => `${m} minutos`,
    steps: ["Abre el enlace en un móvil, tableta u ordenador.", "Escribe tu número de lista (nunca tu nombre).", "Haz cada tarea en voz alta. Con auriculares, mejor.", "Copia tu mensaje y mándaselo a tu profesor."],
    call: "📞 Llamada",
    dict: "✍️ Dictado",
    dictHow: (n: number) => `Escucha y escribe lo que oyes: ${n} frases.`,
    starters: "Empieza con:",
    memory: "Esta vez de memoria: sin ayudas.",
    help: "¿Te atascas? Pregunta:",
    helpEs: ["¿Puedes repetir, por favor?", "Más despacio, por favor.", "¿Qué significa…?"],
    helpEn: ["Sorry, could you say that again?", "Could you slow down, please?", "What does … mean?"],
    helpNote: "Pedir que te lo repitan es saber hablar, y cuenta a tu favor.",
    end: "¿Has terminado?",
    endSteps: ["Copia tu mensaje (el botón bajo tu código).", "Mándaselo a tu profesor como se haga en tu clase."],
    teacher: "Vista del profesor (T)",
    pupils: "Vista de alumnos (T)",
    print: "🖨️ Imprimir / PDF",
    answers: "Respuestas",
    streetHow: "Pasea por la calle y habla con los tres personajes. Cada conversación sella tu pasaporte.",
    of: (i: number, n: number) => `${i} / ${n}`,
  },
};

export default function ClassSlides({ work, code, tasks }: { work: Work; code: string; tasks: SlideTask[] }) {
  const ui = work.c === "es" ? "en" : "es";
  const t = T[ui];
  const [i, setI] = useState(0);
  const [teacher, setTeacher] = useState(false);
  const [link, setLink] = useState("");
  useEffect(() => setLink(classLink(location.origin, code, work.c)), [work.c, code]);
  const total = tasks.length + 3;
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") setI((x) => Math.min(total - 1, x + 1));
      if (e.key === "ArrowLeft") setI((x) => Math.max(0, x - 1));
      if (e.key.toLowerCase() === "t") setTeacher((x) => !x);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [total]);
  const lang = work.c;
  const help = lang === "es" ? t.helpEs : t.helpEn;

  const slides = [
    <section key="title" className="slide s-title">
      <h1>
        {work.l ? `${work.l} · ` : ""}
        {t.practice}
      </h1>
      {(work.n || work.m) && <p className="s-sub">{[work.n, work.m ? t.minutes(work.m) : ""].filter(Boolean).join(" · ")}</p>}
      <p className="s-link">{link.replace(/^https?:\/\//, "")}</p>
      <ol className="s-steps">
        {t.steps.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
    </section>,
    ...tasks.map((tk, k) =>
      tk.kind === "street" ? (
        <section key={k} className="slide">
          <h2>🏙️ {tk.title}</h2>
          <p className="s-goal">{t.streetHow}</p>
          <ul className="s-help">
            {tk.places.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>
      ) : tk.kind === "call" ? (
        <section key={k} className="slide">
          <h2>
            {t.call} · {tk.title}
          </h2>
          <p className="s-goal">{tk.goal}</p>
          <ul className="s-lines">
            {tk.lines.map((l) => (
              <li key={l.say}>
                <span lang={lang} className="s-say">
                  «{l.say}»
                </span>
                <small>{l.means}</small>
                {teacher ? (
                  <span className="s-ans" lang={lang}>
                    → {l.answer}
                  </span>
                ) : work.x !== "stretch" ? (
                  <span className="s-start" lang={lang}>
                    {t.starters} {l.start}
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          {work.x === "stretch" && !teacher && <p className="s-goal">{t.memory}</p>}
        </section>
      ) : (
        <section key={k} className="slide">
          <h2>
            {t.dict} · {tk.title}
          </h2>
          <p className="s-goal">{t.dictHow(tk.lines.length)}</p>
          {teacher && (
            <>
              <h3>{t.answers}</h3>
              <ol className="s-lines" lang={lang}>
                {tk.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ol>
            </>
          )}
        </section>
      ),
    ),
    <section key="help" className="slide">
      <h2>{t.help}</h2>
      <ul className="s-help" lang={lang}>
        {help.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <p className="s-goal">{t.helpNote}</p>
    </section>,
    <section key="end" className="slide s-title">
      <h2>{t.end}</h2>
      <ol className="s-steps">
        {t.endSteps.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
      <p className="s-link">{link.replace(/^https?:\/\//, "")}</p>
    </section>,
  ];

  return (
    <div className={`slides ${teacher ? "teacher" : ""}`} lang={ui}>
      <div className="s-bar noprint">
        <button className="btn ghost small" onClick={() => setI(Math.max(0, i - 1))} aria-label="←">
          ←
        </button>
        <span>{t.of(i + 1, total)}</span>
        <button className="btn ghost small" onClick={() => setI(Math.min(total - 1, i + 1))} aria-label="→">
          →
        </button>
        <button className="btn ghost small" onClick={() => setTeacher(!teacher)}>
          {teacher ? t.pupils : t.teacher}
        </button>
        <button className="btn small" onClick={() => window.print()}>
          {t.print}
        </button>
      </div>
      <div className="s-stage" onClick={() => setI(Math.min(total - 1, i + 1))}>
        {slides[i]}
      </div>
      <div className="s-all">{slides}</div>
    </div>
  );
}
