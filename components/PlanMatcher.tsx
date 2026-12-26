"use client";
import "@/styles/feat-cw.css";
/**
 * From your scheme of work (19 Dec): paste the rows of your plan, see the Loop Deck scenes that fit each unit, tick
 * calls or dictations, and send a unit to the class-work page ready to go. Matching is by topic words on this device:
 * no AI, nothing uploaded. Your plan stays your words; don't paste pages from textbooks.
 */
import { useEffect, useMemo, useState } from "react";
import { DIRECTION_KEY } from "@/lib/spanish";
import { encodeWork, today, tidyNote } from "@/lib/class-work";
import { matchRow, readPlan, type SceneIndex } from "@/lib/sow";

const T = {
  en: {
    title: "📋 From your scheme of work",
    intro: "Paste the rows of your scheme of work (from Excel, Sheets or Word: one unit per line). Each unit gets the Loop Deck scenes that fit it. Tick calls or dictations, then set the unit as class work. Matching happens on this device; nothing is uploaded.",
    warn: "Paste your own plan (topics, vocabulary, example sentences), not pages from textbooks.",
    how: "Matches follow the words in each scene, so check they suit the unit. Loop Deck's scenes are built around everyday speaking, not exam themes, so some units will have few or none.",
    course: "Your class is learning",
    en: "English",
    es: "Spanish",
    paste: "Your scheme of work",
    none: "No close match in Loop Deck yet. You can still set your own dictation lines for this unit on the class-work page.",
    call: "📞 Call",
    dict: "✍️ Dictation",
    go: "Set this unit as class work →",
    back: "← Class work",
  },
  es: {
    title: "📋 Desde tu programación",
    intro: "Pega las filas de tu programación (de Excel, Sheets o Word: una unidad por línea). Cada unidad recibe las escenas de Loop Deck que encajan. Marca llamadas o dictados y pon la unidad como tarea. La búsqueda se hace en este dispositivo; no se sube nada.",
    warn: "Pega tu propia programación (temas, vocabulario, frases de ejemplo), no páginas de libros de texto.",
    how: "Las coincidencias siguen las palabras de cada escena: comprueba que encajan con la unidad. Las escenas de Loop Deck giran en torno al habla cotidiana, no a los temas de examen, así que algunas unidades tendrán pocas o ninguna.",
    course: "Tu clase aprende",
    en: "Inglés",
    es: "Español",
    paste: "Tu programación",
    none: "Aún no hay nada parecido en Loop Deck. Puedes poner tus propias frases de dictado para esta unidad en la página de tareas.",
    call: "📞 Llamada",
    dict: "✍️ Dictado",
    go: "Poner esta unidad como tarea →",
    back: "← Tareas de clase",
  },
};

export default function PlanMatcher({ scenes }: { scenes: SceneIndex[] }) {
  const [course, setCourse] = useState<"en" | "es">("en");
  const [text, setText] = useState("");
  const [pick, setPick] = useState<Record<number, string[]>>({});
  useEffect(() => {
    try {
      if (localStorage.getItem(DIRECTION_KEY) === "en_to_es") setCourse("es");
    } catch {
      /* private mode */
    }
  }, []);
  const ui = course === "en" ? "es" : "en";
  const t = T[ui];
  const rows = useMemo(() => readPlan(text).map((r) => ({ ...r, matches: matchRow(r.text, scenes, course) })), [text, scenes, course]);
  const toggle = (r: number, id: string) => setPick((p) => ({ ...p, [r]: (p[r] ?? []).includes(id) ? p[r]!.filter((x) => x !== id) : [...(p[r] ?? []), id].slice(0, 8) }));
  const setUnit = (r: number, unit: string) => {
    const s = pick[r] ?? [];
    if (!s.length) return;
    const code = encodeWork({ v: 1, c: course, s, l: "", t: today(), n: tidyNote(unit) });
    location.href = `/tutor/work?${course === "es" ? "c=es&" : ""}from=${encodeURIComponent(code).replace(/%2C/g, ",")}`;
  };

  return (
    <div className="classwork" lang={ui}>
      <p className="note">
        <a href={`/tutor/work${course === "es" ? "?c=es" : ""}`}>{t.back}</a>
      </p>
      <h1>{t.title}</h1>
      <p className="note">{t.intro}</p>
      <p className="flag">{t.warn}</p>
      <p className="note">{t.how}</p>
      <div className="row cw-course" role="radiogroup" aria-label={t.course}>
        <span>{t.course}:</span>
        {(["en", "es"] as const).map((c) => (
          <button key={c} role="radio" aria-checked={course === c} className={`rp-chip ${course === c ? "on" : ""}`} onClick={() => (setCourse(c), setPick({}))}>
            {t[c]}
          </button>
        ))}
      </div>
      <label className="cw-paste">
        {t.paste}
        <textarea rows={7} value={text} onChange={(e) => (setText(e.target.value), setPick({}))} placeholder={course === "es" ? "Unit 1\tMy family and friends\nUnit 2\tFree time: films, music, sport\nUnit 3\tHolidays: past trips" : "Unidad 1\tMi familia y amigos\nUnidad 2\tTiempo libre: cine, música, deporte\nUnidad 3\tVacaciones: viajes pasados"} />
      </label>
      {rows.map((r, i) => (
        <section key={i} className="card plan-row">
          <h3>{r.unit}</h3>
          {r.text !== r.unit && <p className="note">{r.text}</p>}
          {r.matches.length ? (
            <ul className="cw-list">
              {r.matches.map((m) => (
                <li key={m.hack}>
                  <span className="cw-ttl">{m.title}</span>
                  {[m.hack, `d-${m.hack}`].map((id) => (
                    <label key={id} className="cw-pick">
                      <input type="checkbox" checked={(pick[i] ?? []).includes(id)} onChange={() => toggle(i, id)} /> {id.startsWith("d-") ? t.dict : t.call}
                    </label>
                  ))}
                </li>
              ))}
            </ul>
          ) : (
            <p className="note">{t.none}</p>
          )}
          <button className="btn small" disabled={!(pick[i] ?? []).length} onClick={() => setUnit(i, r.text)}>
            {t.go}
          </button>
        </section>
      ))}
    </div>
  );
}
