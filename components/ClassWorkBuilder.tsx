"use client";
import "@/styles/feat-cw.css";
/**
 * Teacher mode, the teacher's side (19 Dec): pick up to 8 calls, add a class label (never a pupil's name), get a link
 * for the class; then paste the codes pupils send back and see a table by class number. The work you set is remembered
 * on this device so results show with the calls' names. Nothing goes to a server.
 */
import { useEffect, useMemo, useState } from "react";
import { DIRECTION_KEY } from "@/lib/spanish";
import { STREET_TASK, classLink, decodeWork, draftMark, encodeWork, hackOf, isDictation, MAX_CALLS, MAX_OWN, tasksOf, tidyLine, MAX_NUMBER, tidyNote, missingNumbers, ranges, readPasted, SET_KEY, tidyLabel, today, workId, type Parsed, type SetWork, type Why } from "@/lib/class-work";
import type { CallItem } from "@/lib/class-calls";
import { bestByPupil } from "@/lib/marking";

const T = {
  en: {
    title: "🏫 Class work",
    intro: "Set calls for your class. Pupils open the link, type only their number in the class, do the calls, and send you a short code. Nothing is stored on a server and no pupil names are used.",
    course: "Your class is learning",
    en: "English",
    es: "Spanish",
    label: "Class label (optional, e.g. 9B). Never a pupil's name.",
    pick: (n: number, max: number) => `Calls (${n} of up to ${max})`,
    find: "Find a call",
    make: "Make the class link",
    link: "Link for your class",
    copy: "Copy link",
    copied: "Copied",
    results: "Results",
    paste: "Paste the codes your pupils sent (one per line, or all together)",
    num: "No.",
    bad: (n: number) => `${n} code(s) couldn't be read:`,
    why: { cut: "looks cut off or mistyped", check: "the check at the end doesn't match (a typo, or the code was changed)", number: "the class number isn't between 1 and 60" } as Record<Why, string>,
    unknown: "Work set on another device",
    size: "Class size",
    missing: "Haven't sent a code yet:",
    allIn: "Everyone has sent a code.",
    copyMissing: "Copy missing numbers",
    csv: "Copy as CSV",
    copiedShort: "Copied",
    complete: (p: number, n: number, of: number) => `${p}% of codes show every call done (${n} of ${of}).`,
    help: "Some lines with help:",
    twice: (ns: string) => `More than one code from No. ${ns}: showing their best.`,
    filter: "Class",
    all: "All classes",
    archive: "Archive",
    restore: "Restore",
    del: "Delete",
    showArch: "Show archived",
    note: "Note for pupils (optional, your own words, e.g. \"Higher, Theme 2\")",
    level: "Level",
    levels: { std: "Standard", support: "Support: starters and extra replays", stretch: "Stretch: from memory, one hearing" },
    brief: "Copy assignment brief",
    briefText: (label: string, mins: number | undefined, note: string, link: string) =>
      `${label ? `${label}: ` : ""}Loop Deck speaking practice${mins ? ` (${mins} minutes)` : ""}.${note ? ` ${note}.` : ""}\nOpen the link, type your number in the class (never your name), do each task out loud, then paste your message here as a private comment.\n${link}`,
    again: "Use again",
    template: "Share as a template",
    fromTemplate: "Loaded from a shared template: check it, then make your class link.",
    slides: "🖥️ Slides for the board",
    plan: "📋 Start from your scheme of work",
    prep: "⏱️ Prep countdown for the board",
    pairSheet: "🖨️ Pair sheet",
    sheetWhy: "One A4 page: pupil card on the left, partner script on the right, for pairs with devices away.",
    own: (n: number) => `✍️ Your own dictation lines (optional, up to ${n}, one per line, in the language they're learning). Your words: for example sentences from your scheme of work.`,
    ownTitle: "Your own lines",
    street: "The street (3 characters to talk to)",
    mark: "Draft mark",
    markNote: "Draft mark: lines right out of lines possible, across the work done. A guide for you, not a grade; adjust it as you see fit.",
    avg: (n: number) => `Class average: ${n}%`,
    slips: (n: number) => `${n} accent`,
    call: "📞 Call",
    dict: "✍️ Dictation",
    coverOn: "Cover lesson: give pupils a timer and print a sheet for the cover teacher",
    minutes: "minutes",
    classroom: "Share to Google Classroom",
    sheet: "Cover sheet",
    print: "🖨️ Print the cover sheet",
    sheetSteps: (label: string, m: number) => [
      `${label ? `Class ${label}: a` : "A"} ${m}-minute speaking lesson on Loop Deck. No Spanish needed to run it.`,
      "1. Pupils put earphones in (or keep the volume low) and open the link below on a phone, tablet or computer.",
      "2. Each pupil types their number in the class (from the register), never their name.",
      "3. Pupils press \"Start the timer\" and work through the calls and dictations on the page, out loud.",
      "4. At the end, each pupil copies their message and sends it the way the class usually does (e.g. as a comment on the class's Google Classroom post).",
      "5. If a microphone won't work, the pupil can still do the dictations, and type answers in the calls.",
    ],
    done: (d: number, of: number) => `${d} of ${of} done`,
    key: "✅ every line from memory · 🟡 some lines with help · — not done yet",
    set: "Work you've set",
  },
  es: {
    title: "🏫 Tareas de clase",
    intro: "Pon llamadas como tarea para tu clase. Los alumnos abren el enlace, escriben solo su número de lista, hacen las llamadas y te mandan un código corto. No se guarda nada en un servidor y no se usan nombres de alumnos.",
    course: "Tu clase aprende",
    en: "Inglés",
    es: "Español",
    label: "Nombre de la clase (opcional, p. ej. 3ºB). Nunca el nombre de un alumno.",
    pick: (n: number, max: number) => `Llamadas (${n} de ${max} como máximo)`,
    find: "Buscar una llamada",
    make: "Crear el enlace para la clase",
    link: "Enlace para tu clase",
    copy: "Copiar enlace",
    copied: "Copiado",
    results: "Resultados",
    paste: "Pega los códigos que te han mandado (uno por línea, o todos juntos)",
    num: "Nº",
    bad: (n: number) => `No se pudo leer ${n} código(s):`,
    why: { cut: "parece cortado o mal copiado", check: "la comprobación del final no cuadra (una errata, o se ha cambiado el código)", number: "el número de lista no está entre 1 y 60" } as Record<Why, string>,
    unknown: "Tarea creada en otro dispositivo",
    size: "Alumnos en la clase",
    missing: "Aún no han mandado código:",
    allIn: "Todos han mandado su código.",
    copyMissing: "Copiar números que faltan",
    csv: "Copiar como CSV",
    copiedShort: "Copiado",
    complete: (p: number, n: number, of: number) => `El ${p}% de los códigos tiene todas las llamadas hechas (${n} de ${of}).`,
    help: "Alguna frase con ayuda:",
    twice: (ns: string) => `Más de un código del nº ${ns}: se muestra el mejor.`,
    filter: "Clase",
    all: "Todas las clases",
    archive: "Archivar",
    restore: "Recuperar",
    del: "Borrar",
    showArch: "Ver archivadas",
    note: "Nota para los alumnos (opcional, con tus palabras)",
    level: "Nivel",
    levels: { std: "Normal", support: "Apoyo: principios de frase y más repeticiones", stretch: "Reto: de memoria, una sola escucha" },
    brief: "Copiar instrucciones de la tarea",
    briefText: (label: string, mins: number | undefined, note: string, link: string) =>
      `${label ? `${label}: ` : ""}Práctica oral con Loop Deck${mins ? ` (${mins} minutos)` : ""}.${note ? ` ${note}.` : ""}\nAbre el enlace, escribe tu número de lista (nunca tu nombre), haz cada tarea en voz alta y pega aquí tu mensaje como comentario privado.\n${link}`,
    again: "Usar otra vez",
    template: "Compartir como plantilla",
    fromTemplate: "Cargada desde una plantilla compartida: revísala y crea el enlace de tu clase.",
    slides: "🖥️ Diapositivas para la pizarra",
    plan: "📋 Empezar desde tu programación",
    prep: "⏱️ Cuenta atrás de preparación para la pizarra",
    pairSheet: "🖨️ Hoja para parejas",
    sheetWhy: "Una hoja A4: la tarjeta del alumno a la izquierda y el guion de la pareja a la derecha, para practicar sin dispositivos.",
    own: (n: number) => `✍️ Tus propias frases de dictado (opcional, hasta ${n}, una por línea, en el idioma que aprenden). Tus palabras: por ejemplo, frases de tu programación.`,
    ownTitle: "Tus frases",
    street: "La calle (3 personajes con los que hablar)",
    mark: "Nota orientativa",
    markNote: "Nota orientativa: frases bien sobre frases posibles en lo hecho. Es una guía para ti, no una calificación; ajústala como veas.",
    avg: (n: number) => `Media de la clase: ${n}%`,
    slips: (n: number) => `${n} tilde${n === 1 ? "" : "s"}`,
    call: "📞 Llamada",
    dict: "✍️ Dictado",
    coverOn: "Clase de guardia: un temporizador para los alumnos y una hoja para el profesor de guardia",
    minutes: "minutos",
    classroom: "Compartir en Google Classroom",
    sheet: "Hoja para la guardia",
    print: "🖨️ Imprimir la hoja",
    sheetSteps: (label: string, m: number) => [
      `${label ? `Clase ${label}: ` : ""}${m} minutos de práctica oral con Loop Deck. No hace falta saber inglés para llevarla.`,
      "1. Los alumnos se ponen auriculares (o bajan el volumen) y abren el enlace de abajo en un móvil, tableta u ordenador.",
      "2. Cada alumno escribe su número de lista, nunca su nombre.",
      "3. Pulsan «Empezar el tiempo» y hacen, en voz alta, las llamadas y dictados de la página.",
      "4. Al final, cada alumno copia su mensaje y lo manda como se haga en la clase (p. ej., como comentario en la publicación de Google Classroom).",
      "5. Si un micrófono no funciona, el alumno puede hacer los dictados y escribir las respuestas en las llamadas.",
    ],
    done: (d: number, of: number) => `${d} de ${of} hechas`,
    key: "✅ todas las frases de memoria · 🟡 alguna con ayuda · — sin hacer",
    set: "Tareas que has puesto",
  },
};

const loadSet = (): SetWork[] => {
  try {
    // Ids are recomputed: links got shorter on 19 Dec, and the id follows the link.
    return (JSON.parse(localStorage.getItem(SET_KEY) || "[]") as SetWork[]).map((x) => ({ ...x, id: workId(x.w), code: encodeWork(x.w) }));
  } catch {
    return [];
  }
};

export default function ClassWorkBuilder({ calls }: { calls: CallItem[] }) {
  const [course, setCourse] = useState<"en" | "es">("en");
  const [label, setLabel] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [link, setLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [codes, setCodes] = useState("");
  const [sets, setSets] = useState<SetWork[]>([]);
  const [klass, setKlass] = useState("");
  const [cover, setCover] = useState(false);
  const [mins, setMins] = useState(25);
  const [madeCover, setMadeCover] = useState<{ label: string; m: number } | null>(null);
  const [note, setNote] = useState("");
  const [own, setOwn] = useState("");
  const [level, setLevel] = useState<"" | "support" | "stretch">("");
  const [fromTpl, setFromTpl] = useState(false);
  const [made, setMade] = useState<{ label: string; m?: number; note: string } | null>(null);
  const [showArch, setShowArch] = useState(false);
  const [flash, setFlash] = useState("");
  const ui = course === "en" ? "es" : "en";
  const t = T[ui];

  useEffect(() => {
    try {
      if (localStorage.getItem(DIRECTION_KEY) === "en_to_es") setCourse("es");
    } catch {
      /* private mode */
    }
    setSets(loadSet());
    // A template shared by a colleague: /tutor/work?from=<code> fills the form.
    const from = decodeWork(new URLSearchParams(location.search).get("from") ?? "");
    if (from) {
      fill(from);
      setFromTpl(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mine = calls.filter((c) => c.lang === course && (!q.trim() || c.title.toLowerCase().includes(q.trim().toLowerCase())));
  const titleOf = (h: string) => (h === STREET_TASK ? `🏙️ ${t.street}` : h === "own" ? `✍️ ${t.ownTitle}` : `${isDictation(h) ? "✍️" : "📞"} ${calls.find((c) => c.hack === hackOf(h))?.title ?? h}`);
  const ownLines = own.split("\n").map(tidyLine).filter(Boolean).slice(0, MAX_OWN);

  const fill = (w: SetWork["w"]) => {
    setCourse(w.c);
    setPicked(w.s);
    setLabel(w.l);
    setNote(w.n ?? "");
    setOwn((w.d ?? []).join("\n"));
    setLevel(w.x ?? "");
    setCover(!!w.m);
    if (w.m) setMins(w.m);
    setLink("");
  };
  const linkFor = (code: string, c: "en" | "es") => classLink(location.origin, code, c);
  const toggle = (hack: string) => setPicked((p) => (p.includes(hack) ? p.filter((x) => x !== hack) : p.length < MAX_CALLS ? [...p, hack] : p));
  const make = () => {
    const w = { v: 1 as const, c: course, s: picked, l: tidyLabel(label), t: today(), ...(cover ? { m: mins } : {}), ...(level ? { x: level } : {}), ...(tidyNote(note) ? { n: tidyNote(note) } : {}), ...(ownLines.length ? { d: ownLines } : {}) };
    setMadeCover(cover ? { label: w.l, m: mins } : null);
    setMade({ label: w.l, m: w.m, note: w.n ?? "" });
    const code = encodeWork(w);
    const url = linkFor(code, course);
    setLink(url);
    const next = [{ id: workId(w), code, w }, ...loadSet().filter((x) => x.code !== code)].slice(0, 30);
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(next));
    } catch {
      /* private mode: the link still works */
    }
    setSets(next);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* the link is on screen */
    }
  };

  // Results: every code in the pasted text (chat around it is ignored), the last per work and class number.
  const { byWork, bad, twice } = useMemo(() => {
    const { good, bad } = readPasted(codes);
    const { byWork: by, repeats } = bestByPupil(good);
    return { byWork: by, bad, twice: repeats };
  }, [codes]);

  const saveSets = (next: SetWork[]) => {
    setSets(next);
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(next));
    } catch {
      /* private mode */
    }
  };
  const setSize = (id: string, v: string) => saveSets(sets.map((x) => (x.id === id ? { ...x, size: Math.min(MAX_NUMBER, Number(v.replace(/\D/g, "")) || 0) || undefined } : x)));
  const copyText = async (text: string, what: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setFlash(what);
      setTimeout(() => setFlash(""), 1500);
    } catch {
      /* nothing to do */
    }
  };
  const labels = [...new Set(sets.map((x) => x.w.l).filter(Boolean))];
  const shown = sets.filter((x) => (showArch || !x.archived) && (!klass || x.w.l === klass));

  return (
    <div className="classwork" lang={ui}>
      <h1>{t.title}</h1>
      <p className="note">{t.intro}</p>
      <p>
        <a className="btn ghost small" href={`/tutor/plan${course === "es" ? "?c=es" : ""}`}>
          {t.plan}
        </a>{" "}
        <a className="btn ghost small" href={`/tutor/prep${course === "es" ? "?c=es" : ""}`}>
          {t.prep}
        </a>
      </p>
      {fromTpl && <p className="flag">{t.fromTemplate}</p>}

      <section className="card">
        <div className="row cw-course" role="radiogroup" aria-label={t.course}>
          <span>{t.course}:</span>
          {(["en", "es"] as const).map((c) => (
            <button key={c} role="radio" aria-checked={course === c} className={`rp-chip ${course === c ? "on" : ""}`} onClick={() => (setCourse(c), setPicked([]), setLink(""))}>
              {t[c]}
            </button>
          ))}
        </div>
        <label className="cw-label">
          {t.label}
          <input value={label} maxLength={20} onChange={(e) => setLabel(e.target.value)} placeholder="9B" />
        </label>
        <label className="cw-label">
          {t.note}
          <input value={note} maxLength={80} onChange={(e) => setNote(e.target.value)} />
        </label>
        <div className="row cw-level" role="radiogroup" aria-label={t.level}>
          <span>{t.level}:</span>
          {(["", "support", "stretch"] as const).map((v) => (
            <button key={v || "std"} role="radio" aria-checked={level === v} className={`rp-chip small ${level === v ? "on" : ""}`} onClick={() => setLevel(v)}>
              {t.levels[v || "std"]}
            </button>
          ))}
        </div>
        <h3>{t.pick(picked.length, MAX_CALLS)}</h3>
        <input className="cw-find" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.find} aria-label={t.find} />
        <label className="cw-pick cw-street">
          <input type="checkbox" checked={picked.includes(STREET_TASK)} disabled={!picked.includes(STREET_TASK) && picked.length >= MAX_CALLS} onChange={() => toggle(STREET_TASK)} /> 🏙️ {t.street}
        </label>
        <ul className="cw-list">
          {mine.map((c) => (
            <li key={c.hack}>
              <span className="cw-ttl">{c.title}</span>
              <a className="cw-pair" href={`/tutor/sheet?s=${c.hack}`} target="_blank" rel="noopener" title={t.sheetWhy}>
                {t.pairSheet}
              </a>
              {[c.hack, `d-${c.hack}`].map((id) => (
                <label key={id} className="cw-pick">
                  <input type="checkbox" checked={picked.includes(id)} disabled={!picked.includes(id) && picked.length >= MAX_CALLS} onChange={() => toggle(id)} /> {isDictation(id) ? t.dict : t.call}
                </label>
              ))}
            </li>
          ))}
        </ul>
        <label className="cw-cover">
          <input type="checkbox" checked={cover} onChange={(e) => setCover(e.target.checked)} /> {t.coverOn}
          {cover && (
            <select value={mins} onChange={(e) => setMins(Number(e.target.value))} aria-label={t.minutes}>
              {[15, 20, 25, 30, 40, 50].map((m) => (
                <option key={m} value={m}>
                  {m} {t.minutes}
                </option>
              ))}
            </select>
          )}
        </label>
        <label className="cw-label">
          {t.own(MAX_OWN)}
          <textarea className="cw-own" rows={3} value={own} onChange={(e) => setOwn(e.target.value)} lang={course} spellCheck={false} />
        </label>
        <button className="btn wide" disabled={!picked.length && !ownLines.length} onClick={make}>
          {t.make}
        </button>
        {link && (
          <div className="cw-link">
            <h3>{t.link}</h3>
            <code>{link}</code>
            <div className="row">
              <button className="btn small" onClick={() => void copy()}>
                {copied ? t.copied : t.copy}
              </button>
              {/* Google's own share page (classroom.google.com/share?url=): the teacher picks the class and posts it. */}
              <a className="btn ghost small" href={`https://classroom.google.com/share?url=${encodeURIComponent(link)}`} target="_blank" rel="noopener noreferrer">
                {t.classroom}
              </a>
              <a className="btn ghost small" href={`/tutor/work/slides?${course === "es" ? "c=es&" : ""}w=${link.split("w=")[1] ?? ""}`} target="_blank" rel="noopener">
                {t.slides}
              </a>
              {made && (
                <button className="btn ghost small" onClick={() => void copyText(t.briefText(made.label, made.m, made.note, link), "brief")}>
                  {flash === "brief" ? t.copiedShort : t.brief}
                </button>
              )}
            </div>
            {madeCover && (
              <div className="cw-sheet">
                <h3>{t.sheet}</h3>
                {t.sheetSteps(madeCover.label, madeCover.m).map((x) => (
                  <p key={x}>{x}</p>
                ))}
                {made?.note && (
                  <p>
                    <b>{made.note}</b>
                  </p>
                )}
                <p>
                  <code>{link}</code>
                </p>
                <button className="btn small noprint" onClick={() => window.print()}>
                  {t.print}
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      <section className="card">
        <h2>{t.results}</h2>
        <label className="cw-paste">
          {t.paste}
          <textarea rows={5} value={codes} onChange={(e) => setCodes(e.target.value)} placeholder="LD.K3X9.7.33-23-X.Q2" spellCheck={false} />
        </label>
        {bad.length > 0 && (
          <div className="flag">
            {t.bad(bad.length)}
            <ul>
              {bad.map((b) => (
                <li key={b.code}>
                  <code>{b.code}</code>: {t.why[b.why]}
                </li>
              ))}
            </ul>
          </div>
        )}
        {[...byWork.entries()].map(([id, pupils]) => {
          const set = sets.find((x) => x.id === id);
          const cols = set ? tasksOf(set.w) : (pupils.values().next().value as Parsed).items.map((_, i) => `#${i + 1}`);
          const rows = [...pupils.values()].sort((a, b) => a.num - b.num);
          const full = rows.filter((p) => cols.every((_, i) => p.items[i]));
          const helped = rows.filter((p) => p.items.some((x) => x && x.m < x.o)).map((p) => p.num);
          const missing = set?.size ? missingNumbers(rows.map((p) => p.num), set.size) : [];
          const q = (v: string) => `"${v.replace(/"/g, '""')}"`;
          const csv = [
            ["No.", ...cols.map((c) => q(set ? titleOf(c) : c)), q(t.mark)].join(","),
            ...rows.map((p) => [p.num, ...cols.map((_, i) => (p.items[i] ? `${p.items[i]!.m}/${p.items[i]!.o}${p.items[i]!.s ? ` (${t.slips(p.items[i]!.s!)})` : ""}` : "")), draftMark(p.items) ?? ""].join(",")),
          ].join("\n");
          const marks = rows.map((p) => draftMark(p.items)).filter((x): x is number => x !== null);
          return (
            <div key={id} className="cw-table">
              <h3>{set ? `${set.w.l ? `${set.w.l} · ` : ""}${id}` : `${t.unknown} · ${id}`}</h3>
              <p className="cw-summary">
                {t.complete(Math.round((100 * full.length) / Math.max(1, rows.length)), full.length, rows.length)}
                {helped.length > 0 && (
                  <>
                    {" "}
                    {t.help} <b>{ranges(helped)}</b>
                  </>
                )}
              </p>
              {twice.get(id) && <p className="note">{t.twice(ranges([...new Set(twice.get(id))].sort((a, b) => a - b)))}</p>}
              <table>
                <thead>
                  <tr>
                    <th>{t.num}</th>
                    {cols.map((c) => (
                      <th key={c}>{set ? titleOf(c) : c}</th>
                    ))}
                    <th>{t.mark}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.num}>
                      <td>{p.num}</td>
                      {cols.map((c, i) => {
                        const x = p.items[i];
                        return (
                          <td key={c}>
                            {x ? `${x.m === x.o ? "✅" : "🟡"} ${x.m}/${x.o}` : "—"}
                            {x?.s ? <small className="cw-slip"> · {t.slips(x.s)}</small> : null}
                          </td>
                        );
                      })}
                      <td>
                        <b>{draftMark(p.items) ?? "—"}{draftMark(p.items) !== null ? "%" : ""}</b>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    {cols.map((c, i) => (
                      <td key={c}>{t.done(rows.filter((p) => p.items[i]).length, rows.length)}</td>
                    ))}
                    <td>{marks.length ? t.avg(Math.round(marks.reduce((a, b) => a + b, 0) / marks.length)) : ""}</td>
                  </tr>
                </tfoot>
              </table>
              <div className="row cw-tools">
                {set && (
                  <label className="cw-size">
                    {t.size}
                    <input inputMode="numeric" value={set.size ?? ""} onChange={(e) => setSize(id, e.target.value)} placeholder="30" />
                  </label>
                )}
                <button className="btn ghost small" onClick={() => void copyText(csv, `csv-${id}`)}>
                  {flash === `csv-${id}` ? t.copiedShort : t.csv}
                </button>
                {missing.length > 0 && (
                  <button className="btn ghost small" onClick={() => void copyText(ranges(missing), `miss-${id}`)}>
                    {flash === `miss-${id}` ? t.copiedShort : t.copyMissing}
                  </button>
                )}
              </div>
              {set?.size ? <p className="note">{missing.length ? <>{t.missing} <b>{ranges(missing)}</b></> : t.allIn}</p> : null}
            </div>
          );
        })}
        <p className="note">{t.key}</p>
        {byWork.size > 0 && <p className="note">{t.markNote}</p>}
      </section>

      {sets.length > 0 && (
        <section className="card">
          <h3>{t.set}</h3>
          <div className="row cw-setfilter">
            {labels.length > 1 && (
              <label>
                {t.filter}{" "}
                <select value={klass} onChange={(e) => setKlass(e.target.value)}>
                  <option value="">{t.all}</option>
                  {labels.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {sets.some((x) => x.archived) && (
              <label>
                <input type="checkbox" checked={showArch} onChange={(e) => setShowArch(e.target.checked)} /> {t.showArch}
              </label>
            )}
          </div>
          <ul className="cw-sets">
            {shown.map((x) => (
              <li key={x.code} className={x.archived ? "arch" : ""}>
                <b>{x.w.l || "—"}</b> · {x.id} · {tasksOf(x.w).map(titleOf).join(", ")}{" "}
                <button className="btn ghost small" title={t.link} onClick={() => (setLink(linkFor(x.code, x.w.c)), setCopied(false))}>
                  🔗
                </button>
                <button className="btn ghost small" onClick={() => (fill(x.w), window.scrollTo({ top: 0, behavior: "smooth" }))}>
                  {t.again}
                </button>
                <button className="btn ghost small" onClick={() => void copyText(`${location.origin}/tutor/work?${x.w.c === "es" ? "c=es&" : ""}from=${encodeURIComponent(x.code).replace(/%2C/g, ",")}`, `tpl-${x.code}`)}>
                  {flash === `tpl-${x.code}` ? t.copiedShort : t.template}
                </button>
                <button className="btn ghost small" onClick={() => saveSets(sets.map((y) => (y.code === x.code ? { ...y, archived: !y.archived } : y)))}>
                  {x.archived ? t.restore : t.archive}
                </button>
                <button className="btn ghost small" onClick={() => saveSets(sets.filter((y) => y.code !== x.code))}>
                  {t.del}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
