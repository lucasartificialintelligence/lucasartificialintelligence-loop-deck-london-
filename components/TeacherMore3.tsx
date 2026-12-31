"use client";
/**
 * Teacher tools from the third 30 (30 Dec, evening): three-level cards for every printable (#18), QR homework sheets
 * (#19), parent letters (#20), a mock speaking test (#21), class playlists (#22) and the scheme of work as a
 * spreadsheet (#24). No pupil names and no accounts: seat numbers only, and nothing a teacher types here is sent.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { qrPath } from "@/lib/qr";
import { SITE_URL } from "@/lib/site";
import { blocksFor, type Block } from "@/components/TeacherMore";
import { PRINTABLES, TOPICS, phrasesOf, type Printable } from "@/content/printables";
import { TERM_PLAN } from "@/content/teachers";
import { STRETCH } from "@/content/more-3";

type C = "en" | "es";

export function Qr({ text, size = 96, label }: { text: string; size?: number; label: string }) {
  const { d, size: n } = useMemo(() => qrPath(text), [text]);
  return (
    <svg className="qr" width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label={label}>
      <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

/* ---------- #18 Three levels for a printable ---------- */
export function LevelsCard({ p, ui }: { p: Printable; ui: C }) {
  const en = ui === "en";
  const course: C = p.id.startsWith("es-") ? "es" : "en";
  const bank = phrasesOf(p).slice(0, 12);
  const go = () => {
    document.body.classList.add("mk-print-levels");
    window.print();
    setTimeout(() => document.body.classList.remove("mk-print-levels"), 500);
  };
  return (
    <details className="card mk-levels">
      <summary>
        <b>🪜 {en ? "Three levels: support, core, stretch" : "Tres niveles: apoyo, base, reto"}</b>
      </summary>
      <div className="levels">
        <section>
          <h3>🟢 {en ? "Support" : "Apoyo"}</h3>
          <p className="small">{en ? "Keep this word bank on the table while you play." : "Deja este banco de frases en la mesa mientras jugáis."}</p>
          <ul lang={course}>
            {bank.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>🟡 {en ? "Core" : "Base"}</h3>
          <p className="small">{en ? "Play the piece as printed: say every line out loud." : "Jugad la pieza tal cual: cada frase en voz alta."}</p>
        </section>
        <section>
          <h3>🔴 {en ? "Stretch" : "Reto"}</h3>
          <p className="small">{en ? "Each turn, add one of these:" : "En cada turno, añade una de estas:"}</p>
          <ul lang={course}>
            {STRETCH[course].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>
      </div>
      <button className="btn ghost small noprint" onClick={go}>
        🖨️ {en ? "Print the three level cards" : "Imprime las tres tarjetas de nivel"}
      </button>
    </details>
  );
}

/* ---------- A picker of activities, shared by playlists and homework ---------- */
function Picker({ course, ids, setIds, max }: { course: C; ids: string[]; setIds: (x: string[]) => void; max: number }) {
  const en = course === "es";
  const all = useMemo(() => blocksFor(course).filter((b) => b.href), [course]);
  const [q, setQ] = useState("");
  const shown = all.filter((b) => !ids.includes(b.id) && (!q || b.label.toLowerCase().includes(q.toLowerCase()))).slice(0, 12);
  return (
    <div className="picker noprint">
      <label>
        {en ? "Find an activity" : "Busca una actividad"} <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={en ? "e.g. café, numbers, chant" : "p. ej. cafetería, números, ritmo"} />
      </label>
      <ul className="pick-list">
        {shown.map((b) => (
          <li key={b.id}>
            <button className="linklike" disabled={ids.length >= max} onClick={() => setIds([...ids, b.id])}>
              ＋ {b.icon} {b.label} <span className="muted small">· {b.mins} min</span>
            </button>
          </li>
        ))}
      </ul>
      {ids.length >= max && <p className="muted small">{en ? `That's the most: ${max}.` : `Es el máximo: ${max}.`}</p>}
    </div>
  );
}
export const PLAY_MAX = 8;
export function playlistUrl(course: C, ids: string[]) {
  return `${SITE_URL}/class?${course === "es" ? "c=es&" : ""}p=${ids.map(encodeURIComponent).join(",")}`;
}
export function resolvePlaylist(course: C, p: string): Block[] {
  const all = blocksFor(course);
  return p
    .split(",")
    .map((id) => all.find((b) => b.id === decodeURIComponent(id)))
    .filter((b): b is Block => !!b && !!b.href)
    .slice(0, PLAY_MAX);
}

/* ---------- #22 Class playlists ---------- */
export function PlaylistMaker({ course }: { course: C }) {
  const en = course === "es";
  const [ids, setIds] = useState<string[]>([]);
  const all = useMemo(() => blocksFor(course), [course]);
  const url = playlistUrl(course, ids);
  return (
    <>
      <Picker course={course} ids={ids} setIds={setIds} max={PLAY_MAX} />
      {ids.length > 0 && (
        <section className="card">
          <h2>📋 {en ? "Your playlist" : "Tu lista"}</h2>
          <ol>
            {ids.map((id) => {
              const b = all.find((x) => x.id === id)!;
              return (
                <li key={id}>
                  {b.icon} {b.label}{" "}
                  <button className="linklike small noprint" aria-label={en ? "Remove" : "Quitar"} onClick={() => setIds(ids.filter((x) => x !== id))}>
                    ✕
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="row">
            <Qr text={url} size={160} label={en ? "QR code for the playlist" : "Código QR de la lista"} />
            <p className="small break">
              {url}
              <br />
              <button className="btn ghost small noprint" onClick={() => void navigator.clipboard?.writeText(url)}>
                📋 {en ? "Copy the link" : "Copia el enlace"}
              </button>{" "}
              {/* 31 Dec, #19: the services' own share pages; the teacher picks the class there. No script loaded. */}
              <a className="btn ghost small noprint" href={`https://classroom.google.com/share?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">
                {en ? "Share to Google Classroom" : "Compartir en Google Classroom"}
              </a>{" "}
              <a className="btn ghost small noprint" href={`https://teams.microsoft.com/share?href=${encodeURIComponent(url)}&msgText=${encodeURIComponent(en ? "This week's Spanish practice" : "La práctica de inglés de esta semana")}`} target="_blank" rel="noopener noreferrer">
                {en ? "Share to Teams" : "Compartir en Teams"}
              </a>
            </p>
          </div>
          <p className="note">{en ? "The list lives in the link itself: no accounts, nothing stored. Put the QR on the board or in your class page." : "La lista va en el propio enlace: sin cuentas, sin guardar nada. Pon el QR en la pizarra o en la página de tu clase."}</p>
        </section>
      )}
    </>
  );
}
export function PlaylistView({ course, p }: { course: C; p: string }) {
  const en = course === "es";
  const list = resolvePlaylist(course, p);
  const [done, setDone] = useState<string[]>([]);
  if (!list.length) return <p>{en ? "This playlist link is empty or out of date. Ask your teacher for a new one." : "Este enlace está vacío o caducado. Pide uno nuevo a tu profesor."}</p>;
  return (
    <ol className="track">
      {list.map((b) => (
        <li key={b.id} className={done.includes(b.id) ? "on" : ""}>
          <label>
            <input type="checkbox" checked={done.includes(b.id)} onChange={() => setDone((d) => (d.includes(b.id) ? d.filter((x) => x !== b.id) : [...d, b.id]))} aria-label={en ? "Done" : "Hecho"} />
          </label>{" "}
          <a href={b.href}>
            {b.icon} {b.label}
          </a>{" "}
          <span className="muted small">· {b.mins} min</span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- #19 QR homework sheets ---------- */
export function Homework({ course }: { course: C }) {
  const en = course === "es";
  const [ids, setIds] = useState<string[]>([]);
  const [title, setTitle] = useState("");
  const all = useMemo(() => blocksFor(course), [course]);
  const days = en ? ["Mon", "Tue", "Wed", "Thu", "Fri"] : ["Lun", "Mar", "Mié", "Jue", "Vie"];
  return (
    <>
      <div className="noprint">
        <label>
          {en ? "Sheet title (optional, not saved)" : "Título de la hoja (opcional, no se guarda)"} <input value={title} maxLength={50} onChange={(e) => setTitle(e.target.value)} placeholder={en ? "e.g. Week 3: the café" : "p. ej. Semana 3: la cafetería"} />
        </label>
      </div>
      <Picker course={course} ids={ids} setIds={setIds} max={5} />
      {ids.length > 0 && (
        <section className="homework-sheet">
          <h2>📚 {title || (en ? "This week's practice" : "La práctica de esta semana")}</h2>
          <p>{en ? "Seat number: ____  ·  Scan a code with a phone, do it out loud, tick a day." : "Número de puesto: ____  ·  Escanea un código con el móvil, hazlo en voz alta y marca un día."}</p>
          <ol className="hw-list">
            {ids.map((id) => {
              const b = all.find((x) => x.id === id)!;
              return (
                <li key={id}>
                  <Qr text={`${SITE_URL}${b.href}`} size={84} label={b.label} />
                  <span>
                    <b>
                      {b.icon} {b.label}
                    </b>
                    <br />
                    <span className="small">
                      {b.mins} min · {SITE_URL.replace(/^https?:\/\//, "")}
                      {b.href}
                    </span>
                  </span>
                  <span className="hw-days">
                    {days.map((d) => (
                      <span key={d}>☐ {d}</span>
                    ))}
                  </span>
                </li>
              );
            })}
          </ol>
          <p className="small">{en ? "No login needed. Loop Deck keeps no recordings of your voice." : "No hace falta cuenta. Loop Deck no guarda grabaciones de tu voz."}</p>
        </section>
      )}
      {ids.length > 0 && (
        <button className="btn noprint" onClick={() => print()}>
          🖨️ {en ? "Print the homework sheet" : "Imprime la hoja de deberes"}
        </button>
      )}
    </>
  );
}

/* ---------- #20 Parent letters, both languages side by side ---------- */
export const LETTER: Record<"en" | "es", { hello: string; body: string[]; help: string[]; privacy: string[]; sign: string }> = {
  en: {
    hello: "Dear parents and carers,",
    body: ["This term your child's class is using Loop Deck to practise speaking a new language out loud, in short sessions, in class and at home.", "There's nothing to buy and no account to make for your child. It works in a phone or computer browser."],
    help: ["Ask your child to teach you one phrase a week.", "Let them practise out loud for five minutes: little and often works best.", "Ideas for doing it together are on the 'Learning together' page."],
    privacy: ["Children don't have accounts. Accounts are for adults (18+) only.", "Loop Deck keeps no recordings of anyone's voice. The phone's browser may turn speech into words to check it.", "Progress is kept on the device you use, not sent to the school."],
    sign: "With thanks,",
  },
  es: {
    hello: "Estimadas familias:",
    body: ["Este trimestre la clase de su hijo o hija usa Loop Deck para practicar un idioma nuevo hablando en voz alta, en sesiones cortas, en clase y en casa.", "No hay nada que comprar ni hay que crear una cuenta para el niño. Funciona en el navegador del móvil o del ordenador."],
    help: ["Pídanle que les enseñe una frase a la semana.", "Déjenle practicar en voz alta cinco minutos: poco y a menudo funciona mejor.", "En la página «Aprender juntos» hay ideas para hacerlo en familia."],
    privacy: ["Los niños no tienen cuenta. Las cuentas son solo para adultos (18+).", "Loop Deck no guarda grabaciones de la voz de nadie. El navegador del móvil puede pasar la voz a texto para comprobarla.", "El progreso se guarda en el aparato que se usa, no se envía al centro."],
    sign: "Un saludo,",
  },
};
export function ParentLetter({ course }: { course: C }) {
  const en = course === "es";
  const [school, setSchool] = useState("");
  const [teacher, setTeacher] = useState("");
  const side = (l: "en" | "es") => {
    const L = LETTER[l];
    return (
      <section className="letter" lang={l}>
        {school && <p className="muted">{school}</p>}
        <p>{L.hello}</p>
        {L.body.map((b) => (
          <p key={b}>{b}</p>
        ))}
        <p>
          <b>{l === "en" ? "How you can help" : "Cómo pueden ayudar"}</b>
        </p>
        <ul>
          {L.help.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p>
          <b>{l === "en" ? "Privacy" : "Privacidad"}</b>
        </p>
        <ul>
          {L.privacy.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        <p>
          {L.sign}
          <br />
          {teacher || "________________"}
        </p>
        <p className="small">{SITE_URL.replace(/^https?:\/\//, "")}/together</p>
      </section>
    );
  };
  return (
    <>
      <div className="noprint row">
        <label>
          {en ? "School name (not saved)" : "Nombre del centro (no se guarda)"} <input value={school} maxLength={60} onChange={(e) => setSchool(e.target.value)} />
        </label>
        <label>
          {en ? "Your name to sign (not saved)" : "Tu nombre para firmar (no se guarda)"} <input value={teacher} maxLength={60} onChange={(e) => setTeacher(e.target.value)} />
        </label>
      </div>
      <div className="letters">
        {side("en")}
        {side("es")}
      </div>
      <button className="btn noprint" onClick={() => print()}>
        🖨️ {en ? "Print the letter (both languages)" : "Imprime la carta (los dos idiomas)"}
      </button>
    </>
  );
}

/* ---------- #21 Mock speaking test ---------- */
export function seatOrder(n: number, rnd = Math.random): number[] {
  const a = Array.from({ length: n }, (_, i) => i + 1);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
export function MockTest({ course }: { course: C }) {
  const en = course === "es";
  const [prompts, setPrompts] = useState("");
  const [prep, setPrep] = useState(60);
  const [speak, setSpeak] = useState(90);
  const [seats, setSeats] = useState(30);
  const [order, setOrder] = useState<number[]>([]);
  const [at, setAt] = useState(-1);
  const [phase, setPhase] = useState<"prep" | "speak" | "done">("prep");
  const [left, setLeft] = useState(0);
  const ctx = useRef<AudioContext | null>(null);
  const list = prompts
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 20);
  const beep = () => {
    try {
      ctx.current ??= new AudioContext();
      const c = ctx.current;
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.value = 660;
      g.gain.setValueAtTime(0.2, c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.3);
      o.connect(g).connect(c.destination);
      o.start();
      o.stop(c.currentTime + 0.35);
    } catch {
      /* no audio */
    }
  };
  useEffect(() => {
    if (at < 0 || phase === "done") return;
    if (left <= 0) {
      beep();
      if (phase === "prep") (setPhase("speak"), setLeft(speak));
      else setPhase("done");
      return;
    }
    const t = setTimeout(() => setLeft((x) => x - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left, at, phase]);
  const start = (k: number) => (setAt(k), setPhase("prep"), setLeft(prep));
  if (at < 0)
    return (
      <div className="mock-setup">
        <label>
          <b>{en ? "Your prompts, one per line, in your own words (or your exam board's wording)" : "Tus preguntas, una por línea, con tus palabras (o las de tu tribunal)"}</b>
          <textarea rows={6} value={prompts} onChange={(e) => setPrompts(e.target.value)} placeholder={en ? "Describe tu pueblo o ciudad.\n¿Qué hiciste el fin de semana pasado?\n¿Prefieres vivir en la ciudad o en el campo? ¿Por qué?" : "Describe your town.\nWhat did you do last weekend?\nWould you rather live in a city or a village? Why?"} />
        </label>
        <div className="row">
          <label>
            {en ? "Preparation (s)" : "Preparación (s)"} <input type="number" min={0} max={600} value={prep} onChange={(e) => setPrep(Math.max(0, Math.min(600, Number(e.target.value) || 0)))} />
          </label>
          <label>
            {en ? "Speaking (s)" : "Hablar (s)"} <input type="number" min={10} max={600} value={speak} onChange={(e) => setSpeak(Math.max(10, Math.min(600, Number(e.target.value) || 10)))} />
          </label>
          <label>
            {en ? "Seats" : "Puestos"} <input type="number" min={1} max={40} value={seats} onChange={(e) => setSeats(Math.max(1, Math.min(40, Number(e.target.value) || 1)))} />
          </label>
        </div>
        <button className="btn" disabled={!list.length} onClick={() => (setOrder(seatOrder(seats)), start(0))}>
          ▶ {en ? "Start the mock test" : "Empieza el simulacro"}
        </button>
        <p className="note">{en ? "Nothing here is saved or sent. Seats are called by number in a random order with no repeats. This is practice, not a mark." : "No se guarda ni se envía nada. Los puestos se llaman por número en orden aleatorio, sin repetir. Es práctica, no una nota."}</p>
      </div>
    );
  const seat = order[at % order.length]!;
  const prompt = list[at % list.length]!;
  return (
    <div className="mk-show mock-run">
      <p className="mk-big">
        {en ? "Seat" : "Puesto"} {seat}
      </p>
      <p className="mk-huge" lang={course}>
        {prompt}
      </p>
      <p className={`gym-timer ${phase}`}>
        {phase === "prep" ? (en ? "🧠 Prepare" : "🧠 Prepárate") : phase === "speak" ? (en ? "🗣️ Speak" : "🗣️ Habla") : en ? "✅ Time" : "✅ Tiempo"} · {phase === "done" ? "0" : left}s
      </p>
      <p className="row">
        {phase !== "done" && (
          <button className="btn ghost small" onClick={() => setLeft(0)}>
            ⏭ {en ? "Skip ahead" : "Adelantar"}
          </button>
        )}
        <button className="btn" onClick={() => start(at + 1)} disabled={at + 1 >= order.length && phase !== "done"}>
          {en ? "Next seat →" : "Siguiente puesto →"}
        </button>
        <button className="btn ghost small" onClick={() => setAt(-1)}>
          ⏹ {en ? "Finish" : "Terminar"}
        </button>
      </p>
      <p className="muted small">
        {at + 1}/{order.length}
      </p>
    </div>
  );
}

/* ---------- #24 The scheme of work as a spreadsheet ---------- */
export function schemeCsv(course: C): string {
  const en = course === "es";
  const ui = en ? "en" : "es";
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const rows = [["half-term", "stage", "topic", "piece", "level", "link"].join(",")];
  for (const h of TERM_PLAN)
    for (const t of h.topics) {
      const topic = TOPICS.find((x) => x.id === t)!;
      for (const p of PRINTABLES[course].filter((x) => x.topic === t)) rows.push([h.title[ui], h.stage, topic.title[ui], p.title[ui], p.level, `${SITE_URL}/make/${p.id}${course === "es" ? "?c=es" : ""}`].map(esc).join(","));
    }
  return rows.join("\n");
}
export function SchemeDownload({ course }: { course: C }) {
  const en = course === "es";
  const [href, setHref] = useState("");
  useEffect(() => setHref(`data:text/csv;charset=utf-8,${encodeURIComponent("\uFEFF" + schemeCsv(course))}`), [course]);
  return (
    <a className="btn ghost" download={en ? "loop-deck-scheme-of-work.csv" : "loop-deck-programacion.csv"} href={href || undefined}>
      ⬇️ {en ? "Download the scheme of work (spreadsheet)" : "Descarga la programación (hoja de cálculo)"}
    </a>
  );
}
