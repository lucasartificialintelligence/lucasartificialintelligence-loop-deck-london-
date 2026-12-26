"use client";
import "@/styles/feat-rev.css";
/**
 * Revision timetable (19 Dec). Set it up once (the exam in your own words, its date, minutes a day, free days, your
 * level and, if you like, your topics); get a day-by-day plan of speaking and listening practice up to the exam, with
 * today's session on top, ticks, a calendar file and a print view. All on this device.
 */
import { useEffect, useMemo, useState } from "react";
import PrintButton from "./PrintButton";
import { LEVELS, PROFILE_KEY, type Level, type Profile } from "@/lib/profile";
import { DAY_ORDER, MINUTES, buildPlan, clearPlan, daysBetween, fromYmd, icsFor, loadDone, loadSettings, poolsFor, saveDone, saveSettings, ymd, type Kind, type Settings } from "@/lib/revision";
import { LEVEL_ICON, LEVEL_ORDER } from "@/lib/where";

type Item = { hack: string; title: string; lang: string };
type Pod = { id: string; title: string; lang: string };
const ICON = { listen: "🎧", speak: "🗣️", learn: "🧭", facts: "🏛️" } as const;

const T = {
  en: {
    h: "📅 Revision timetable",
    intro: "Tell Loop Deck when your exam is and how much time you have. It plans every day up to it: listening and speaking practice from the app, a run-through two sessions before, and a light day before the exam.",
    kind: "What's the exam?",
    kinds: { speaking: "A Spanish speaking exam (school, college or work)", citizenship: "Spanish nationality: CCSE + DELE A2", other: "Another Spanish exam" } as Record<Kind, string>,
    name: "Its name, in your words (optional)",
    namePh: "e.g. GCSE Spanish speaking, or my oral exam",
    date: "Exam date",
    mins: "Minutes a day",
    days: "Days you can practise",
    dayNames: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    level: "Your level",
    topics: "Your topics (optional): one per line, in your own or your teacher's words. Each becomes a 60-second talk.",
    topicsPh: "My family\nMy town\nHolidays\nFuture plans",
    time: "Reminder time (for the calendar)",
    make: "Make my timetable",
    needDate: "Pick an exam date after today.",
    needDays: "Pick at least one day.",
    toGo: (n: number) => (n === 1 ? "1 day to go" : `${n} days to go`),
    sessions: (d: number, n: number) => `${d} of ${n} sessions done`,
    today: "Today",
    noToday: "No session today. Next one:",
    start: "▶ Start",
    done: "✓ Done",
    mock: "🎯 Run-through",
    light: "🌿 Light day: nothing new",
    examDay: "🍀 Exam day. Good luck!",
    ics: "📆 Add to my calendar",
    edit: "✏️ Change the plan",
    del: "🗑️ Delete the plan",
    delSure: "Delete this timetable and its ticks?",
    total: (m: number) => `about ${m} min`,
    honest: "A plan for practice, not a prediction of your result. For the exam's own rules, dates and format, check with your teacher or the official exam site. Saved on this device only.",
    week: (d: string) => `Week of ${d}`,
    empty: "There are no practice days between today and the exam on the days you picked.",
    // 20 Dec (Gemini's review): a live summary, the run-up, a rest day, topics to tap.
    sum: (d: number, n: number, m: number) => `${d} days to go · ${n} sessions · about ${m >= 90 ? `${Math.round(m / 6) / 10} hours` : `${m} min`} in all`,
    runUp: "The last days",
    build: "Practice",
    mockS: "Run-through",
    lightS: "Light day",
    exam: "Exam",
    rest: "Every day picked: most people keep one day off. Tap a day to free it.",
    tapTopics: "Tap to add:",
    topicIdeas: ["My family", "My town", "Holidays", "School", "Free time", "Future plans", "The environment", "Food and health"],
  },
  es: {
    h: "📅 Plan de repaso",
    intro: "Dile a Loop Deck cuándo es tu examen y cuánto tiempo tienes. Te planifica cada día hasta entonces: práctica de escuchar y hablar de la app, un simulacro dos sesiones antes y un día suave antes del examen.",
    kind: "¿Qué examen es?",
    kinds: { speaking: "Un examen oral de inglés (instituto, universidad o trabajo)", citizenship: "Reino Unido: Life in the UK + inglés B1", other: "Otro examen de inglés" } as Record<Kind, string>,
    name: "Su nombre, con tus palabras (opcional)",
    namePh: "p. ej. B1 oral, o mi examen de Cambridge",
    date: "Fecha del examen",
    mins: "Minutos al día",
    days: "Días que puedes practicar",
    dayNames: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
    level: "Tu nivel",
    topics: "Tus temas (opcional): uno por línea, con tus palabras o las de tu profe. Cada uno se convierte en una charla de 60 segundos.",
    topicsPh: "Mi familia\nMi ciudad\nLas vacaciones\nPlanes de futuro",
    time: "Hora del aviso (para el calendario)",
    make: "Hacer mi plan",
    needDate: "Elige una fecha de examen posterior a hoy.",
    needDays: "Elige al menos un día.",
    toGo: (n: number) => (n === 1 ? "Queda 1 día" : `Quedan ${n} días`),
    sessions: (d: number, n: number) => `${d} de ${n} sesiones hechas`,
    today: "Hoy",
    noToday: "Hoy no toca. La próxima:",
    start: "▶ Empezar",
    done: "✓ Hecho",
    mock: "🎯 Simulacro",
    light: "🌿 Día suave: nada nuevo",
    examDay: "🍀 Día del examen. ¡Mucha suerte!",
    ics: "📆 Añadir a mi calendario",
    edit: "✏️ Cambiar el plan",
    sum: (d: number, n: number, m: number) => `Faltan ${d} días · ${n} sesiones · unos ${m >= 90 ? `${String(Math.round(m / 6) / 10).replace(".", ",")} horas` : `${m} min`} en total`,
    runUp: "Los últimos días",
    build: "Práctica",
    mockS: "Simulacro",
    lightS: "Día suave",
    exam: "Examen",
    rest: "Has marcado todos los días: casi todo el mundo deja uno libre. Toca un día para liberarlo.",
    tapTopics: "Toca para añadir:",
    topicIdeas: ["Mi familia", "Mi ciudad", "Las vacaciones", "El trabajo", "El tiempo libre", "Planes de futuro", "El medio ambiente", "La comida y la salud"],
    del: "🗑️ Borrar el plan",
    delSure: "¿Borrar este plan y lo que has marcado?",
    total: (m: number) => `unos ${m} min`,
    honest: "Un plan para practicar, no una predicción de tu nota. Para las normas, fechas y formato del examen, consulta a tu profe o la web oficial del examen. Se guarda solo en este dispositivo.",
    week: (d: string) => `Semana del ${d}`,
    empty: "No hay días de práctica entre hoy y el examen en los días que has elegido.",
  },
};

export default function Revision({ c, calls, podcasts, kind0 }: { c: "es" | "en"; calls: Item[]; podcasts: Pod[]; kind0?: Kind }) {
  const ui = c === "es" ? "en" : "es";
  const t = T[ui];
  const [ready, setReady] = useState(false);
  const [s, setS] = useState<Settings | null>(null);
  const [editing, setEditing] = useState(false);
  const [done, setDone] = useState<Record<string, true>>({});
  const [today, setToday] = useState(() => ymd(new Date()));
  const [err, setErr] = useState("");
  // The form.
  const inAMonth = ymd(new Date(Date.now() + 28 * 86_400_000));
  const [f, setF] = useState<Settings>({ c, kind: kind0 ?? "speaking", name: "", date: inAMonth, mins: 15, days: [1, 2, 3, 4, 5, 6], topics: [], time: "18:00", level: "intermediate" });
  const [topicsText, setTopicsText] = useState("");

  useEffect(() => {
    setToday(ymd(new Date()));
    const saved = loadSettings(c);
    setS(saved);
    setDone(loadDone(c));
    try {
      const p = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
      if (p?.learn === c) setF((x) => ({ ...x, level: p.level }));
    } catch {
      /* private mode */
    }
    if (saved) {
      setF(saved);
      setTopicsText(saved.topics.join("\n"));
    }
    setReady(true);
  }, [c]);

  const plan = useMemo(() => (s ? buildPlan(s, poolsFor(s, calls, podcasts), today) : []), [s, calls, podcasts, today]);
  // The same plan, live, while the form is being filled in (20 Dec): nothing is saved until "Make my timetable".
  const preview = useMemo(() => {
    if (daysBetween(today, f.date) < 1 || !f.days.length) return [];
    const draft: Settings = { ...f, topics: topicsText.split("\n").map((x) => x.trim()).filter(Boolean) };
    return buildPlan(draft, poolsFor(draft, calls, podcasts), today);
  }, [f, topicsText, calls, podcasts, today]);
  if (!ready) return null;

  const make = () => {
    if (daysBetween(today, f.date) < 1) return setErr(t.needDate);
    if (!f.days.length) return setErr(t.needDays);
    setErr("");
    const next: Settings = { ...f, c, name: f.name.trim().slice(0, 80), topics: topicsText.split("\n").map((x) => x.trim().slice(0, 120)).filter(Boolean).slice(0, 20) };
    saveSettings(next);
    setS(next);
    setEditing(false);
    window.scrollTo({ top: 0 });
  };
  const tick = (key: string, on = true) => {
    const d = { ...done };
    if (on) d[key] = true;
    else delete d[key];
    setDone(d);
    saveDone(c, d);
  };
  const download = () => {
    if (!s) return;
    const blob = new Blob([icsFor(s, plan, location.origin)], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `loop-deck-${ui === "es" ? "repaso" : "revision"}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const fmt = (d: string, long = false) => fromYmd(d).toLocaleDateString(ui === "es" ? "es-ES" : "en-GB", long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" });

  // The form.
  if (!s || editing)
    return (
      <section className="rev card" lang={ui}>
        <h1>{t.h}</h1>
        <p className="note">{t.intro}</p>
        <fieldset className="rev-field">
          <legend>{t.kind}</legend>
          {(["speaking", "citizenship", "other"] as Kind[]).map((k) => (
            <label key={k} className={`rev-opt ${f.kind === k ? "on" : ""}`}>
              <input type="radio" name="kind" checked={f.kind === k} onChange={() => setF((x) => ({ ...x, kind: k }))} /> {t.kinds[k]}
            </label>
          ))}
        </fieldset>
        <label className="rev-field">
          {t.name}
          <input value={f.name} onChange={(e) => setF((x) => ({ ...x, name: e.target.value }))} placeholder={t.namePh} maxLength={80} />
        </label>
        <div className="rev-row">
          <label className="rev-field">
            {t.date}
            <input type="date" value={f.date} min={ymd(new Date(fromYmd(today).getTime() + 86_400_000))} onChange={(e) => setF((x) => ({ ...x, date: e.target.value }))} />
          </label>
          <label className="rev-field">
            {t.time}
            <input type="time" value={f.time} onChange={(e) => setF((x) => ({ ...x, time: e.target.value || "18:00" }))} />
          </label>
        </div>
        {preview.length > 0 && (
          <div className="rev-live" aria-live="polite">
            <b>{t.sum(daysBetween(today, f.date), preview.length, preview.reduce((a, p) => a + p.blocks.reduce((x, b) => x + b.mins, 0), 0))}</b>
            <ol className="rev-runup" aria-label={t.runUp}>
              {preview.slice(-4).map((p) => (
                <li key={p.date} className={p.mock ? "rev-ru-mock" : p.light ? "rev-ru-light" : ""}>
                  <span>{p.mock ? "🎯" : p.light ? "🌿" : "▫️"}</span>
                  <small>{p.mock ? t.mockS : p.light ? t.lightS : t.build}</small>
                  <small>{fmt(p.date)}</small>
                </li>
              ))}
              <li className="rev-ru-exam">
                <span>🍀</span>
                <small>{t.exam}</small>
                <small>{fmt(f.date)}</small>
              </li>
            </ol>
          </div>
        )}
        <fieldset className="rev-field">
          <legend>{t.mins}</legend>
          <div className="row">
            {MINUTES.map((m) => (
              <button key={m} type="button" className={`rp-chip small ${f.mins === m ? "on" : ""}`} aria-pressed={f.mins === m} onClick={() => setF((x) => ({ ...x, mins: m }))}>
                {m}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="rev-field">
          <legend>{t.days}</legend>
          <div className="row">
            {DAY_ORDER.map((d) => {
              const on = f.days.includes(d);
              return (
                <button key={d} type="button" className={`rp-chip small ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setF((x) => ({ ...x, days: x.days.includes(d) ? x.days.filter((y) => y !== d) : [...x.days, d] }))}>
                  {t.dayNames[d]}
                </button>
              );
            })}
          </div>
          {f.days.length === 7 && <p className="note">{t.rest}</p>}
        </fieldset>
        <fieldset className="rev-field">
          <legend>{t.level}</legend>
          <div className="row">
            {LEVEL_ORDER.map((l: Level) => (
              <button key={l} type="button" className={`rp-chip small ${f.level === l ? "on" : ""}`} aria-pressed={f.level === l} onClick={() => setF((x) => ({ ...x, level: l }))}>
                {LEVEL_ICON[l]} {ui === "es" ? LEVELS[l].es : LEVELS[l].en} · {LEVELS[l].cefr}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="rev-field">
          {t.topics}
          <textarea rows={4} value={topicsText} onChange={(e) => setTopicsText(e.target.value)} placeholder={t.topicsPh} />
        </label>
        {f.kind !== "citizenship" && (
          <div className="rev-ideas">
            <small>{t.tapTopics}</small>
            {t.topicIdeas.map((x) => {
              const lines = topicsText.split("\n").map((y) => y.trim()).filter(Boolean);
              const on = lines.includes(x);
              return (
                <button key={x} type="button" className={`rp-chip small ${on ? "on" : ""}`} aria-pressed={on} onClick={() => setTopicsText((on ? lines.filter((y) => y !== x) : [...lines, x]).join("\n"))}>
                  {on ? "✓ " : "+ "}
                  {x}
                </button>
              );
            })}
          </div>
        )}
        {err && (
          <p className="rev-err" role="alert">
            {err}
          </p>
        )}
        <p className="row">
          <button className="btn" onClick={make}>
            {t.make}
          </button>
          {editing && (
            <button className="btn ghost" onClick={() => setEditing(false)}>
              ✕
            </button>
          )}
        </p>
        <p className="note">{t.honest}</p>
      </section>
    );

  // The timetable.
  const left = daysBetween(today, s.date);
  const finished = plan.filter((p) => p.blocks.every((b) => done[b.key])).length;
  const now = plan.find((p) => p.date === today);
  const next = now ?? plan.find((p) => p.date > today);
  const title = s.name || t.kinds[s.kind];
  const weeks: { start: string; days: typeof plan }[] = [];
  for (const p of plan) {
    const d = fromYmd(p.date);
    const monday = new Date(d);
    monday.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const k = ymd(monday);
    const w = weeks.find((x) => x.start === k);
    if (w) w.days.push(p);
    else weeks.push({ start: k, days: [p] });
  }

  const sessionCard = (p: (typeof plan)[number], big = false) => (
    <div className={`rev-session ${big ? "rev-big" : ""} ${p.mock ? "rev-mock" : ""} ${p.light ? "rev-light" : ""}`} id={`d-${p.date}`}>
      <p className="rev-day">
        <b>{fmt(p.date, big)}</b> · {t.total(p.blocks.reduce((a, b) => a + b.mins, 0))}
        {p.mock && <span className="rev-tag">{t.mock}</span>}
        {p.light && <span className="rev-tag">{t.light}</span>}
      </p>
      <ul>
        {p.blocks.map((b) => (
          <li key={b.key} className={done[b.key] ? "ticked" : ""}>
            <label className="rev-tick">
              <input type="checkbox" checked={!!done[b.key]} onChange={(e) => tick(b.key, e.target.checked)} aria-label={b.title} />
            </label>
            <span className="rev-b">
              <span aria-hidden="true">{ICON[b.type]}</span> {b.title} <small>· {b.mins} min</small>
            </span>
            {big && (
              <a className="btn small" href={b.href} onClick={() => tick(b.key)}>
                {done[b.key] ? t.done : t.start}
              </a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="rev" lang={ui}>
      <h1>{t.h}</h1>
      <div className="rev-head card">
        <p className="rev-exam">
          <b>{title}</b> · {fmt(s.date, true)}
        </p>
        <p className="rev-count">
          <span>{left <= 0 ? t.examDay : t.toGo(left)}</span> · <span>{t.sessions(finished, plan.length)}</span> · {LEVEL_ICON[s.level]} {LEVELS[s.level].cefr}
        </p>
        <div className="rev-bar" aria-hidden="true">
          <span style={{ width: `${plan.length ? Math.round((finished / plan.length) * 100) : 0}%` }} />
        </div>
        <p className="row noprint">
          <button className="btn ghost small" onClick={download}>
            {t.ics}
          </button>
          <PrintButton label={ui === "es" ? "🖨️ Imprimir" : "🖨️ Print"} />
          <button className="btn ghost small" onClick={() => setEditing(true)}>
            {t.edit}
          </button>
          <button
            className="btn ghost small"
            onClick={() => {
              if (!confirmDelete(t.delSure)) return;
              clearPlan(c);
              setS(null);
              setDone({});
            }}
          >
            {t.del}
          </button>
        </p>
      </div>

      {!plan.length && <p className="note">{t.empty}</p>}
      {next && (
        <section className="rev-today">
          <h2>{now ? t.today : t.noToday}</h2>
          {sessionCard(next, true)}
        </section>
      )}

      {weeks.map((w) => (
        <section key={w.start} className="rev-week">
          <h3>{t.week(fromYmd(w.start).toLocaleDateString(ui === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long" }))}</h3>
          {w.days.map((p) => (
            <details key={p.date} open={p.date === next?.date} className={p.date < today ? "past" : ""}>
              <summary>
                {p.blocks.every((b) => done[b.key]) ? "✅" : p.mock ? "🎯" : p.light ? "🌿" : "▫️"} {fmt(p.date)} · {t.total(p.blocks.reduce((a, b) => a + b.mins, 0))}
              </summary>
              {sessionCard(p, p.date >= today)}
            </details>
          ))}
        </section>
      ))}
      <p className="rev-examday">
        {t.examDay} · {fmt(s.date, true)}
      </p>
      <p className="note">{t.honest}</p>
    </section>
  );
}

/** A plain confirm for deleting the plan: the only thing on the page that can't be undone. */
function confirmDelete(q: string) {
  return typeof window !== "undefined" ? window.confirm(q) : false;
}
