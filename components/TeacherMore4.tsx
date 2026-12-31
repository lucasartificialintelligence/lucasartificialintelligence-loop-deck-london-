"use client";
/**
 * The fourth set (31 Dec), for teachers and the owner: the Years 7–9 plan (#17), stage workbooks (#18), the head of
 * department pack (#19), cover-teacher mode (#20), language week (#21), calendar reminders (#23), the native review
 * kit (#26) and the voice-actor kit (#27). No pupil names; nothing a teacher types here is sent anywhere.
 */
import { useEffect, useMemo, useState } from "react";
import { COURSE_MAP } from "@/content/course-map";
import { PRINTABLES, TOPICS, phrasesOf } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { CHANTS, SERIES } from "@/content/more-2";
import { HOD, KS3, WEEK } from "@/content/more-4";
import { courseLessons } from "@/components/ProductExtras";
import { lessonLines } from "@/components/TeacherExtras";
import { SITE_URL } from "@/lib/site";
import { OUT_RATE, PEAK_CEILING_DB, TARGET_RMS_DB } from "@/lib/studio-audio";
import { useSay } from "@/components/More2";

type C = "en" | "es";
const q = (c: C) => (c === "es" ? "?c=es" : "");
const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
const csvHref = (s: string) => `data:text/csv;charset=utf-8,${encodeURIComponent("\uFEFF" + s)}`;

/* ---------- Lessons in a stage (shared by workbooks, slides and the audio lesson) ---------- */
export function stageLessons(course: C, stageId: string) {
  const st = COURSE_MAP[course].find((s) => s.id === stageId);
  if (!st) return [];
  const hrefs = new Set(st.cando.flatMap((d) => d.links.map((x) => x.href.split("?")[0])));
  return courseLessons(course).filter((l) => hrefs.has(l.href.split("?")[0]));
}
export function lessonById(course: C, id: string) {
  return courseLessons(course).find((l) => l.id === id);
}

/* ---------- #17 Years 7–9 ---------- */
export function ks3Csv(): string {
  const rows = ["year,half-term,focus,pieces,scenes"];
  for (const y of KS3)
    for (const t of y.terms) {
      const pieces = PRINTABLES.es.filter((p) => t.topics.includes(p.topic)).map((p) => p.title.en);
      rows.push([`Year ${y.year}`, t.title, t.focus, pieces.join("; "), t.scenes.join("; ")].map(esc).join(","));
    }
  return rows.join("\n");
}
export function Ks3() {
  const [href, setHref] = useState("");
  useEffect(() => setHref(csvHref(ks3Csv())), []);
  return (
    <>
      {KS3.map((y) => (
        <section key={y.year} className="ks3-year">
          <h2>Year {y.year}</h2>
          <div className="mk-grid">
            {y.terms.map((t) => (
              <section key={t.title} className="card">
                <h3>{t.title}</h3>
                <p className="muted">{t.focus}</p>
                <ul className="small">
                  {PRINTABLES.es
                    .filter((p) => t.topics.includes(p.topic))
                    .slice(0, 6)
                    .map((p) => (
                      <li key={p.id}>
                        <a href={`/make/${p.id}?c=es`}>
                          {p.icon} {p.title.en}
                        </a>
                      </li>
                    ))}
                  {t.scenes.map((s) => {
                    const sc = SCENES.es.find((x) => x.id === s);
                    return sc ? (
                      <li key={s}>
                        <a href={`/real-life/${s}?c=es`}>
                          {sc.icon} {sc.title.en}
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>
      ))}
      <p className="row noprint">
        <a className="btn" download="loop-deck-years-7-9.csv" href={href || undefined}>
          ⬇️ Download as a spreadsheet
        </a>
        <button className="btn ghost" onClick={() => print()}>
          🖨️ Print
        </button>
      </p>
      <p className="note">A suggested sequence for Spanish in Years 7–9 in England, built from Loop Deck&apos;s own pieces. Adapt it to your school&apos;s curriculum; it isn&apos;t tied to any exam board.</p>
    </>
  );
}

/* ---------- #18 Stage workbooks ---------- */
export function Workbook({ course, stage }: { course: C; stage: string }) {
  const en = course === "es";
  const st = COURSE_MAP[course].find((s) => s.id === stage);
  const lessons = useMemo(() => stageLessons(course, stage).map((l) => ({ ...l, lines: lessonLines(course, l.id).slice(0, 10) })).filter((l) => l.lines.length), [course, stage]);
  if (!st) return null;
  return (
    <>
      <p className="row noprint">
        {COURSE_MAP[course].map((s) => (
          <a key={s.id} className={`rp-chip small ${s.id === stage ? "on" : ""}`} href={`/workbook/${s.id}${q(course)}`}>
            {s.cefr} · {s.title[en ? "en" : "es"]}
          </a>
        ))}
      </p>
      <section className="wb">
        <div className="wb-cover">
          <p className="mk-huge">📗</p>
          <h2>
            {st.cefr} · {st.title[en ? "en" : "es"]}
          </h2>
          <p>{en ? "Loop Deck workbook · say every line out loud" : "Cuaderno de Loop Deck · di cada frase en voz alta"}</p>
          <p className="small">{en ? "Seat number: ____" : "Número de puesto: ____"}</p>
        </div>
        {lessons.map((l, k) => (
          <article key={l.id} className="wb-lesson">
            <h3>
              {k + 1}. {l.label[en ? "en" : "es"]}
            </h3>
            <table className="wb-table">
              <thead>
                <tr>
                  <th>{en ? "Say it" : "Dila"}</th>
                  <th>{en ? "What it means" : "Qué significa"}</th>
                  <th>{en ? "Cover and say ✓" : "Tapa y dila ✓"}</th>
                </tr>
              </thead>
              <tbody>
                {l.lines.map((line) => (
                  <tr key={line}>
                    <td lang={course}>{line}</td>
                    <td />
                    <td>☐ ☐ ☐</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="small">{en ? "Your turn: write one line of your own using this lesson, then say it." : "Tu turno: escribe una frase tuya con esta lección y dila."}</p>
            <div className="trial-lines" />
            <p className="small muted">
              {SITE_URL.replace(/^https?:\/\//, "")}
              {l.href}
            </p>
          </article>
        ))}
      </section>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print or save as PDF" : "Imprimir o guardar como PDF"}
      </button>
      <p className="note noprint">{en ? `${lessons.length} lessons. For classes without devices: the teacher plays each line from Loop Deck on the board, the class says it, then fills in the meaning.` : `${lessons.length} lecciones. Para clases sin dispositivos: el profesor pone cada frase de Loop Deck en la pizarra, la clase la dice y luego escribe qué significa.`}</p>
    </>
  );
}

/* ---------- #19 Head of department ---------- */
export function HodPack() {
  return (
    <>
      <div className="mk-grid">
        {HOD.map((h) => (
          <section key={h.head} className="card">
            <h2>{h.head}</h2>
            <ul>
              {h.items.map((x) => (
                <li key={x}>
                  {h.head.startsWith("Never") ? "🚫 " : "☐ "}
                  {x}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <section className="card">
        <h2>Observation note (print and fill in by hand)</h2>
        <table className="trial-table">
          <tbody>
            {["Date and group code", "Minutes of pupil speaking", "Strength", "One thing to try", "Loop Deck piece to use", "Look again on"].map((r) => (
              <tr key={r}>
                <th>{r}</th>
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ Print the pack
      </button>
    </>
  );
}

/* ---------- #20 Cover-teacher mode: a whole lesson from one screen ---------- */
export function coverSteps(course: C, topic: string) {
  const en = course === "es";
  const ps = PRINTABLES[course].filter((p) => p.topic === topic);
  const lines = ps.flatMap(phrasesOf).slice(0, 8);
  const chant = CHANTS[course][0]!;
  return [
    { mins: 5, title: en ? "Warm-up: chant" : "Calentamiento: ritmo", say: en ? "Play the chant. The class repeats each line." : "Pon el ritmo. La clase repite cada frase.", lines: chant.lines, href: `/chants${q(course)}` },
    { mins: 10, title: en ? "Hear and say" : "Escucha y di", say: en ? "Tap 🔊 on each line. Whole class repeats, then rows, then one seat number." : "Pulsa 🔊 en cada frase. Repite toda la clase, luego por filas y luego un número de puesto.", lines, href: "" },
    { mins: 15, title: en ? "Play the piece" : "Juega la pieza", say: en ? `Open ${ps[0]?.title.en ?? "the piece"} and play it on the board, or hand out the printouts.` : `Abre ${ps[0]?.title.es ?? "la pieza"} y jugadla en la pizarra, o reparte las copias.`, lines: [], href: ps[0] ? `/make/${ps[0].id}${q(course)}#play` : "" },
    { mins: 5, title: en ? "Exit: seat check" : "Salida: por puestos", say: en ? "Call five seat numbers. Each says one line from memory." : "Llama a cinco números de puesto. Cada uno dice una frase de memoria.", lines: [], href: `/whiteboard${q(course)}` },
  ];
}
export function CoverRun({ course, topic }: { course: C; topic: string }) {
  const en = course === "es";
  const say = useSay(course);
  const steps = useMemo(() => coverSteps(course, topic), [course, topic]);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(steps[0]!.mins * 60);
  const [run, setRun] = useState(false);
  useEffect(() => {
    if (!run || left <= 0) return;
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
  }, [run, left]);
  const s = steps[i]!;
  const t = TOPICS.find((x) => x.id === topic);
  return (
    <div className="mk-show cover-run">
      <p className="muted">
        {t?.icon} {t?.title[en ? "en" : "es"]} · {en ? "step" : "paso"} {i + 1}/{steps.length}
      </p>
      <h2>{s.title}</h2>
      <p className="gym-timer">
        ⏱️ {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}{" "}
        <button className="btn ghost small" onClick={() => setRun((r) => !r)}>
          {run ? "⏸" : "▶"}
        </button>
      </p>
      <p className="mk-big">{s.say}</p>
      {s.lines.length > 0 && (
        <ul className="cover-lines" lang={course}>
          {s.lines.map((l) => (
            <li key={l}>
              <button className="linklike" onClick={() => void say(l)}>
                🔊
              </button>{" "}
              {l}
            </li>
          ))}
        </ul>
      )}
      {s.href && (
        <p>
          <a className="btn ghost" href={s.href}>
            {en ? "Open it →" : "Ábrelo →"}
          </a>
        </p>
      )}
      <p className="row">
        <button className="btn ghost" disabled={i === 0} onClick={() => (setI(i - 1), setLeft(steps[i - 1]!.mins * 60), setRun(false))}>
          ← {en ? "Back" : "Atrás"}
        </button>
        <button className="btn" disabled={i === steps.length - 1} onClick={() => (setI(i + 1), setLeft(steps[i + 1]!.mins * 60), setRun(true))}>
          {en ? "Next step →" : "Siguiente paso →"}
        </button>
      </p>
      <p className="note">{en ? "For a non-specialist: everything you need is on this screen. Pupils are called by seat number, never by name." : "Para quien no es especialista: todo lo que necesitas está en esta pantalla. Se llama a los alumnos por número de puesto, nunca por su nombre."}</p>
    </div>
  );
}

/* ---------- #21 Language week ---------- */
export function LanguageWeek() {
  return (
    <>
      <table className="log lw">
        <thead>
          <tr>
            <th>Day</th>
            <th>Assembly</th>
            <th>Staff phrase of the day</th>
            <th>Challenge</th>
          </tr>
        </thead>
        <tbody>
          {WEEK.map((d) => (
            <tr key={d.day}>
              <td>
                <b>{d.day}</b>
              </td>
              <td>{d.assembly}</td>
              <td>
                <span lang="es">🇪🇸 {d.staff.es}</span>
                <br />
                <span lang="en">🇬🇧 {d.staff.en}</span>
              </td>
              <td>{d.challenge}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <section className="lw-posters">
        {WEEK.map((d) => (
          <div key={d.day} className="lw-poster">
            <p className="small">{d.day} · phrase of the day</p>
            <p className="mk-huge" lang="es">
              {d.staff.es}
            </p>
            <p lang="en">{d.staff.en}</p>
          </div>
        ))}
      </section>
      <p className="row noprint">
        <a className="btn ghost" href="/chants?c=es">🥁 Chants</a>
        <a className="btn ghost" href="/taboo?c=es">🚫 Taboo game</a>
        <a className="btn ghost" href="/make/es-cube-food?c=es">🎲 Food cube</a>
        <button className="btn" onClick={() => print()}>
          🖨️ Print the plan and the five posters
        </button>
      </p>
      <p className="note">Prizes and stickers are for taking part, not for marks. Photos of pupils aren&apos;t part of this kit.</p>
    </>
  );
}

/* ---------- #23 Calendar reminders for My week ---------- */
export function weekIcs(plan: { day: number; label: string; href: string }[], hour: number, origin: string, now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const monday = new Date(now);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const days = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"];
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Loop Deck//My week//EN", "CALSCALE:GREGORIAN"];
  for (const p of plan) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + p.day);
    const stamp = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hour)}0000`;
    const end = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(hour)}1500`;
    lines.push("BEGIN:VEVENT", `UID:loopdeck-week-${p.day}@loopdeck`, `DTSTAMP:${stamp}`, `DTSTART:${stamp}`, `DTEND:${end}`, `RRULE:FREQ=WEEKLY;BYDAY=${days[p.day]}`, `SUMMARY:Loop Deck: ${p.label.replace(/[,;\\]/g, " ")}`, `URL:${origin}${p.href}`, "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:Loop Deck", "END:VALARM", "END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

/* ---------- #26 Native review kit ---------- */
export const REVIEW_KIT_KEY = "loopdeck.reviewkit";
export function reviewLines(course: C): { id: string; text: string; where: string }[] {
  const out: { id: string; text: string; where: string }[] = [];
  for (const p of PRINTABLES[course]) phrasesOf(p).forEach((t, k) => out.push({ id: `${p.id}#${k}`, text: t, where: `/make/${p.id}` }));
  for (const s of SCENES[course]) s.steps.forEach((st, k) => out.push({ id: `${s.id}#${k}`, text: st.you, where: `/real-life/${s.id}` }));
  for (const e of SERIES[course].episodes) e.lines.forEach(([, l], k) => out.push({ id: `series-${e.n}#${k}`, text: l, where: "/series" }));
  return out;
}
export function ReviewKit({ course }: { course: C }) {
  const en = course === "es";
  const lines = useMemo(() => reviewLines(course), [course]);
  const key = `${REVIEW_KIT_KEY}.${course}`;
  const [marks, setMarks] = useState<Record<string, { ok: boolean; fix?: string }>>({});
  const [from, setFrom] = useState(0);
  useEffect(() => {
    try {
      setMarks(JSON.parse(localStorage.getItem(key) || "{}"));
    } catch {
      /* none */
    }
  }, [key]);
  const save = (m: typeof marks) => {
    setMarks(m);
    try {
      localStorage.setItem(key, JSON.stringify(m));
    } catch {
      /* full */
    }
  };
  const done = Object.keys(marks).length;
  const csv = ["id,line,where,ok,suggested fix", ...lines.filter((l) => marks[l.id]).map((l) => [l.id, l.text, l.where, marks[l.id]!.ok ? "yes" : "no", marks[l.id]!.fix ?? ""].map(esc).join(","))].join("\n");
  const page = lines.slice(from, from + 25);
  return (
    <>
      <p>
        {done}/{lines.length} {en ? "lines checked on this device." : "frases revisadas en este aparato."}
      </p>
      <ol className="rk" start={from + 1}>
        {page.map((l) => {
          const m = marks[l.id];
          return (
            <li key={l.id} className={m ? (m.ok ? "ok" : "fix") : ""}>
              <span lang={course}>{l.text}</span> <span className="muted small">· {l.where}</span>
              <span className="row">
                <button className={`rp-chip small ${m?.ok ? "on" : ""}`} onClick={() => save({ ...marks, [l.id]: { ok: true } })}>
                  ✓ {en ? "Natural" : "Natural"}
                </button>
                <input aria-label={en ? "Suggested fix" : "Corrección sugerida"} placeholder={en ? "Better wording…" : "Mejor así…"} defaultValue={m?.fix ?? ""} onBlur={(e) => e.target.value.trim() && save({ ...marks, [l.id]: { ok: false, fix: e.target.value.trim().slice(0, 200) } })} lang={course} />
              </span>
            </li>
          );
        })}
      </ol>
      <p className="row">
        <button className="btn ghost small" disabled={from === 0} onClick={() => setFrom(Math.max(0, from - 25))}>
          ←
        </button>
        <span className="small">
          {from + 1}–{Math.min(lines.length, from + 25)}
        </span>
        <button className="btn ghost small" disabled={from + 25 >= lines.length} onClick={() => setFrom(from + 25)}>
          →
        </button>
        <a className="btn" download={`loop-deck-review-${course}.csv`} href={csvHref(csv)}>
          ⬇️ {en ? "Download my checks to send" : "Descarga mis revisiones para enviarlas"}
        </a>
      </p>
    </>
  );
}

/* ---------- #27 Voice-actor kit ---------- */
export function voiceScript(course: C): string {
  const rows = ["file,line,where,notes"];
  let n = 0;
  const add = (text: string, where: string, notes = "") => rows.push([`${course}-${String(++n).padStart(4, "0")}.wav`, text, where, notes].map(esc).join(","));
  for (const s of SCENES[course])
    for (const st of s.steps) {
      if (st.them) add(st.them, `/real-life/${s.id}`, "the local: natural pace");
      add(st.you, `/real-life/${s.id}`, "the learner's line: clear, slightly slower");
    }
  for (const c of CHANTS[course]) for (const l of c.lines) add(l, "/chants", "on the beat, 80 bpm");
  for (const e of SERIES[course].episodes) for (const [who, l] of e.lines) add(l, `/series (episode ${e.n})`, `as ${who}`);
  return rows.join("\n");
}
export function VoiceKit() {
  const [es, setEs] = useState("");
  const [en, setEn] = useState("");
  useEffect(() => {
    setEs(csvHref(voiceScript("es")));
    setEn(csvHref(voiceScript("en")));
  }, []);
  const n = (c: C) => voiceScript(c).split("\n").length - 1;
  return (
    <>
      <section className="card">
        <h2>Scripts</h2>
        <p className="row">
          <a className="btn" download="loop-deck-voice-script-spain-spanish.csv" href={es || undefined}>
            ⬇️ Spain Spanish ({n("es")} lines)
          </a>
          <a className="btn" download="loop-deck-voice-script-london-english.csv" href={en || undefined}>
            ⬇️ London English ({n("en")} lines)
          </a>
        </p>
        <p className="small">Each row has the file name to save it as, the line, where it&apos;s used and a direction.</p>
      </section>
      <div className="mk-grid">
        <section className="card">
          <h2>The session (about 2 hours for 300 lines)</h2>
          <ol>
            <li>10 minutes: warm up, record 30 seconds of the room with nobody speaking.</li>
            <li>Record in blocks of 25 lines, a short break between blocks.</li>
            <li>Say each line twice; keep the better one.</li>
            <li>The learner&apos;s lines a little slower and clearer than the local&apos;s.</li>
            <li>Same distance from the mic all session (a fist&apos;s width plus a hand).</li>
          </ol>
        </section>
        <section className="card">
          <h2>Technical</h2>
          <ul>
            <li>WAV, mono. The studio converts to {OUT_RATE / 1000} kHz.</li>
            <li>Level around {TARGET_RMS_DB} dB RMS, peaks below {PEAK_CEILING_DB} dB. The studio checks and evens it out.</li>
            <li>A quiet room with soft furnishings; no fridge, no traffic.</li>
            <li>Upload through the record-first studio or a guest link from the owner.</li>
          </ul>
        </section>
        <section className="card">
          <h2>Consent and credit</h2>
          <ul>
            <li>Voice actors are adults (18+) and sign the owner&apos;s release before recording.</li>
            <li>Credited by name on the credits page only if they want to be.</li>
            <li>Teacher characters are voiced by women.</li>
          </ul>
        </section>
      </div>
      <p>
        <a href="/studio/record-first">Open the record-first studio →</a>
      </p>
    </>
  );
}
