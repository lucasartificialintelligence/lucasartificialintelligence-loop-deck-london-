"use client";
/**
 * Product extras (30 Dec): download a whole course for offline (#26), accessibility settings for the whole app (#27),
 * and the owner's native-speaker review tool (#29).
 */
import { useEffect, useMemo, useState } from "react";
import { isSavedOffline, saveForOffline } from "@/lib/offline";
import { COURSE_MAP } from "@/content/course-map";
import { PRINTABLES, phrasesOf } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { REVIEWED } from "@/content/reviewed";
import { phraseKey } from "@/lib/phrase-key";

type C = "en" | "es";

/** Every lesson on the course map, with its page. */
export { courseLessons } from "@/lib/course-lines";
import { courseLessons } from "@/lib/course-lines";

export function OfflineCourse({ course }: { course: C }) {
  const en = course === "es";
  const lessons = useMemo(() => courseLessons(course), [course]);
  const [have, setHave] = useState(0);
  const [busy, setBusy] = useState(false);
  const [at, setAt] = useState(0);
  const [fail, setFail] = useState(0);
  useEffect(() => setHave(lessons.filter((l) => isSavedOffline(l.id)).length), [lessons]);
  const go = async () => {
    setBusy(true);
    setFail(0);
    let ok = 0;
    for (let i = 0; i < lessons.length; i++) {
      const l = lessons[i]!;
      setAt(i + 1);
      if (isSavedOffline(l.id)) {
        ok++;
        continue;
      }
      let stems: string[] = [];
      try {
        const r = await fetch(`/api/stems?lesson=${l.id}`);
        stems = Object.values(((await r.json()) as { stems?: Record<string, string> }).stems ?? {});
      } catch {
        /* no recorded lines: the device voice plays */
      }
      if (await saveForOffline(l.id, stems, undefined, [l.href])) ok++;
      else setFail((f) => f + 1);
    }
    setHave(ok);
    setBusy(false);
  };
  return (
    <div className="mk-show">
      <p>{en ? `${have} of ${lessons.length} lessons saved on this device.` : `${have} de ${lessons.length} lecciones guardadas en este dispositivo.`}</p>
      <button className="btn" onClick={() => void go()} disabled={busy}>
        ⬇️ {busy ? (en ? `Saving ${at} of ${lessons.length}…` : `Guardando ${at} de ${lessons.length}…`) : en ? "Download the whole course" : "Descargar todo el curso"}
      </button>
      {fail > 0 && <p className="note">{en ? `${fail} couldn't be saved: try again with a better signal.` : `${fail} no se pudieron guardar: inténtalo con mejor cobertura.`}</p>}
      <p className="note">
        {en
          ? "Lessons then play with no signal: on the Underground, on a plane. The voice works offline on most phones; checking what you said (the 🎙️) may need a connection, depending on the phone. Your scores are kept and sent later only if you share them."
          : "Las lecciones se oyen sin cobertura: en el metro o en un avión. La voz funciona sin conexión en casi todos los móviles; comprobar lo que dices (el 🎙️) puede necesitar conexión, según el móvil. Tus notas se guardan y solo se envían después si las compartes."}
      </p>
    </div>
  );
}

/** Accessibility settings for the whole app (#27): classes on <body>, kept on this device. */
export const A11Y_KEY = "loopdeck.a11y";
export type A11y = { easy: boolean; big: boolean; calm: boolean; contrast: boolean; tint?: boolean };
export const readA11y = (): A11y => {
  try {
    return { easy: false, big: false, calm: false, contrast: false, ...(JSON.parse(localStorage.getItem(A11Y_KEY) || "{}") as Partial<A11y>) };
  } catch {
    return { easy: false, big: false, calm: false, contrast: false };
  }
};
export function applyA11y(a: A11y) {
  const b = document.body.classList;
  b.toggle("a11y-easy", a.easy);
  b.toggle("a11y-big", a.big);
  b.toggle("a11y-calm", a.calm);
  b.toggle("a11y-contrast", a.contrast);
  b.toggle("a11y-tint", !!a.tint);
}

export function A11yApply() {
  useEffect(() => {
    applyA11y(readA11y());
    // 31 Dec, #26: lite mode, chosen by the learner or asked for by the phone's data saver.
    try {
      const lite = JSON.parse(localStorage.getItem("loopdeck.lite") || "false") === true;
      const save = !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      document.body.classList.toggle("lite", lite || save);
    } catch {
      /* private mode */
    }
  }, []);
  return null;
}

export function A11ySettings({ course }: { course: C }) {
  const en = course === "es";
  const [a, setA] = useState<A11y>({ easy: false, big: false, calm: false, contrast: false });
  useEffect(() => setA(readA11y()), []);
  const set = (k: keyof A11y) =>
    setA((x) => {
      const n = { ...x, [k]: !x[k] };
      try {
        localStorage.setItem(A11Y_KEY, JSON.stringify(n));
      } catch {
        /* private mode */
      }
      applyA11y(n);
      return n;
    });
  const rows: [keyof A11y, string, string][] = en
    ? [
        ["easy", "🔤 Easy-read text", "A clearer font, more space between letters, words and lines."],
        ["big", "👆 Bigger buttons", "Larger buttons and links, easier to tap."],
        ["calm", "🧘 Calm motion", "No animations or moving effects."],
        ["contrast", "🌗 Higher contrast", "Stronger colours and borders."],
        ["tint", "🟨 Tinted page", "A soft cream page with dark text, which some readers with dyslexia find easier."],
      ]
    : [
        ["easy", "🔤 Lectura fácil", "Una letra más clara y más espacio entre letras, palabras y líneas."],
        ["big", "👆 Botones más grandes", "Botones y enlaces más grandes, más fáciles de pulsar."],
        ["calm", "🧘 Sin movimiento", "Sin animaciones ni efectos en movimiento."],
        ["contrast", "🌗 Más contraste", "Colores y bordes más marcados."],
        ["tint", "🟨 Página tintada", "Una página color crema con texto oscuro, que a algunas personas con dislexia les resulta más fácil."],
      ];
  return (
    <div className="a11y-set">
      {rows.map(([k, label, line]) => (
        <label key={k} className="card">
          <input type="checkbox" role="switch" checked={!!a[k]} onChange={() => set(k)} /> <b>{label}</b>
          <span className="muted small">{line}</span>
        </label>
      ))}
      <p className="note">{en ? "Kept on this device and used on every page." : "Se guarda en este dispositivo y se usa en todas las páginas."}</p>
    </div>
  );
}

/** The owner's native-review tool (#29): every printable and scene phrase, ticked when a native speaker has checked it. */
export function PhraseReview() {
  const [course, setCourse] = useState<C>("es");
  const [ticks, setTicks] = useState<Record<string, true>>({});
  const KEY = "loopdeck.studio.reviewed";
  useEffect(() => {
    try {
      setTicks(JSON.parse(localStorage.getItem(KEY) || "{}"));
    } catch {
      /* private mode */
    }
  }, []);
  const groups = useMemo(
    () => [
      ...PRINTABLES[course].map((p) => ({ id: p.id, title: p.title.en, lines: phrasesOf(p) })),
      ...SCENES[course].map((s) => ({ id: s.id, title: s.title.en, lines: s.steps.flatMap((x) => [x.them, x.you].filter((y): y is string => !!y)) })),
    ],
    [course],
  );
  const isDone = (l: string) => !!ticks[phraseKey(course, l)] || REVIEWED.includes(phraseKey(course, l));
  const toggle = (l: string) =>
    setTicks((t) => {
      const k = phraseKey(course, l);
      const n = { ...t };
      if (n[k]) delete n[k];
      else n[k] = true;
      try {
        localStorage.setItem(KEY, JSON.stringify(n));
      } catch {
        /* private mode */
      }
      return n;
    });
  const all = groups.flatMap((g) => g.lines);
  const done = all.filter(isDone).length;
  const exportList = () => {
    const keys = [...new Set([...REVIEWED, ...Object.keys(ticks)])].sort();
    void navigator.clipboard?.writeText(`export const REVIEWED: string[] = ${JSON.stringify(keys, null, 2)};\n`);
  };
  return (
    <div className="review-tool">
      <p className="row">
        {(["es", "en"] as const).map((c) => (
          <button key={c} className={`rp-chip small ${course === c ? "on" : ""}`} onClick={() => setCourse(c)}>
            {c === "es" ? "Spanish course" : "English course"}
          </button>
        ))}
        <b>
          {done} / {all.length} checked
        </b>
        <button className="btn small" onClick={exportList}>
          📋 Copy the list for content/reviewed.ts
        </button>
      </p>
      <p className="note">Tick a line when a native speaker has checked it. Ticks are kept on this device; copy the list into content/reviewed.ts and ship it, and every piece whose lines are all checked shows “✓ Native-checked”.</p>
      {groups.map((g) => (
        <details key={g.id} className="card">
          <summary>
            {g.title} · {g.lines.filter(isDone).length}/{g.lines.length}
          </summary>
          <ul>
            {g.lines.map((l) => (
              <li key={l}>
                <label>
                  <input type="checkbox" checked={isDone(l)} disabled={REVIEWED.includes(phraseKey(course, l))} onChange={() => toggle(l)} /> <span lang={course}>{l}</span>
                </label>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
