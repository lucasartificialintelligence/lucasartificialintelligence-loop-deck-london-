"use client";
/**
 * The 5-minute placement (26 Dec, #2): hear one, say one, stage by stage. Stops when a stage is missed and suggests
 * where your path starts. Kept on this phone only. An estimate, never a certificate.
 */
import { useEffect, useRef, useState } from "react";
import { PLACEMENT, placeFrom, type PItem } from "@/content/placement-check";
import { COURSE_MAP } from "@/content/course-map";
import { LEVELS, PROFILE_KEY, type Profile } from "@/lib/profile";
import { speak, chime, ding } from "@/lib/audio";
import { MIC_NOTE, micOk, sayCheck, score, type SayResult } from "@/lib/say-check";
import { micReason, primeMic, releaseMic } from "@/lib/listen";

const T = {
  en: { title: "Where should you start?", lead: "About five minutes: hear a line and pick what it means, then say one. It stops as soon as something's too hard, so don't worry about the hard ones.", go: "Start", play: "🔊 Play again", say: "🎙️ Say it", listening: "Listening…", type: "Or type it", check: "Check", next: "Next", right: "✓ Yes", wrong: "Not quite — that's fine.", heard: "Heard", result: "Start here", stage: "Stage", save: "Save this and show my path", map: "See the course map", again: "Do it again", est: "This is an estimate from a few lines, not a certificate. You can change your level any time on Your path.", of: "of", saved: "Saved on this phone." },
  es: { title: "¿Por dónde empiezas?", lead: "Unos cinco minutos: oye una frase y elige qué significa, y luego di otra. Se para en cuanto algo cuesta demasiado, así que tranquilo con las difíciles.", go: "Empezar", play: "🔊 Otra vez", say: "🎙️ Dilo", listening: "Te escucho…", type: "O escríbelo", check: "Comprobar", next: "Siguiente", right: "✓ Sí", wrong: "No del todo, no pasa nada.", heard: "He oído", result: "Empieza aquí", stage: "Etapa", save: "Guardar y ver mi camino", map: "Ver el mapa del curso", again: "Hacerlo otra vez", est: "Es una estimación con pocas frases, no un certificado. Puedes cambiar tu nivel cuando quieras en Tu camino.", of: "de", saved: "Guardado en este móvil." },
};

/** Options shown in a fixed shuffled order per item, so the right one isn't always first. */
const order = (n: number, seed: number) => Array.from({ length: n }, (_, i) => i).sort((a, b) => ((a * 7 + seed * 3) % 5) - ((b * 7 + seed * 3) % 5));

export default function PlacementCheck({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const items = PLACEMENT[course];
  const [i, setI] = useState(-1);
  const [right, setRight] = useState<boolean[][]>([[], [], [], [], []]);
  const [pick, setPick] = useState<number | null>(null);
  const [said, setSaid] = useState<SayResult | null>(null);
  const [live, setLive] = useState("");
  const [busy, setBusy] = useState(false);
  const [typed, setTyped] = useState("");
  const [end, setEnd] = useState<ReturnType<typeof placeFrom> | null>(null);
  const [saved, setSaved] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const item: PItem | undefined = items[i];
  const fresh = () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    return a;
  };
  useEffect(() => () => ctl.current?.abort(), []);
  const play = (text: string) => void speak(text, { lang: course, voice: "a", sex: "f", flavour: course === "es" ? "spain" : "neutral", rate: 0.92, signal: fresh().signal }).catch(() => {});
  useEffect(() => {
    if (item?.kind === "hear") play(item.audio);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const record = (ok: boolean) => {
    if (!item) return;
    (ok ? chime : ding)();
    setRight((r) => r.map((x, s) => (s === item.stage ? [...x, ok] : x)));
  };
  const next = () => {
    const r = right;
    const stageDone = item && items.filter((x) => x.stage === item.stage).length === r[item.stage]!.length;
    const missedAll = item && stageDone && r[item.stage]!.every((x) => !x);
    const missedAny = item && stageDone && r[item.stage]!.some((x) => !x);
    setPick(null);
    setSaid(null);
    setTyped("");
    setLive("");
    if (missedAll || missedAny || i + 1 >= items.length) {
      releaseMic();
      setEnd(placeFrom(r));
      return;
    }
    setI(i + 1);
  };
  const sayIt = async () => {
    if (item?.kind !== "say") return;
    setBusy(true);
    try {
      await primeMic();
      const res = await sayCheck(item.model, course, { signal: fresh().signal, onWords: setLive });
      setSaid(res);
      record(res.ok);
    } catch (e) {
      setLive(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
    }
  };
  const checkTyped = () => {
    if (item?.kind !== "say" || !typed.trim()) return;
    const res = { ...score(item.model, typed), recognised: false };
    setSaid(res);
    record(res.ok);
  };
  const save = () => {
    if (!end) return;
    try {
      const old = JSON.parse(localStorage.getItem(PROFILE_KEY) || "null") as Profile | null;
      const p: Profile = { learn: course, level: end.level, goal: old?.learn === course ? old.goal : "conversation", at: new Date().toISOString() };
      localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
      localStorage.setItem(`loopdeck.placed.${course}`, JSON.stringify({ stage: end.stage, at: p.at }));
      setSaved(true);
      location.href = `/start?learn=${course}`;
    } catch {
      /* private mode */
    }
  };

  if (end) {
    const st = COURSE_MAP[course][end.stage]!;
    return (
      <section className="plc">
        <h1>📍 {t.result}</h1>
        <div className="plc-result">
          <div className="plc-dots" aria-hidden>
            {COURSE_MAP[course].map((s, k) => (
              <span key={s.id} className={k < end.stage ? "plc-past" : k === end.stage ? "plc-now" : ""}>
                {s.cefr}
              </span>
            ))}
          </div>
          <h2>
            {t.stage} {end.stage + 1} {t.of} 5 · {st.cefr} · {st.title[ui]}
          </h2>
          <p>{st.blurb[ui]}</p>
          <p className="muted">
            {ui === "es" ? LEVELS[end.level].es : LEVELS[end.level].en} · {LEVELS[end.level].cefr}
          </p>
          <p className="muted">{t.est}</p>
          <p className="plc-actions">
            <button type="button" className="btn" onClick={save}>
              {t.save}
            </button>
            <a className="btn ghost" href={`/map${course === "es" ? "?c=es" : ""}`}>
              {t.map}
            </a>
            <button type="button" className="btn ghost" onClick={() => location.reload()}>
              {t.again}
            </button>
          </p>
          {saved && <p className="muted">{t.saved}</p>}
        </div>
      </section>
    );
  }
  if (!item)
    return (
      <section className="plc">
        <h1>📍 {t.title}</h1>
        <p>{t.lead}</p>
        <p className="muted">{MIC_NOTE[ui]}</p>
        <button type="button" className="btn" onClick={() => setI(0)}>
          {t.go}
        </button>
      </section>
    );
  const answered = item.kind === "hear" ? pick !== null : said !== null;
  return (
    <section className="plc">
      <p className="plc-progress" aria-label={`${i + 1} / ${items.length}`}>
        <span className="cmap-bar">
          <span style={{ width: `${((i + 1) / items.length) * 100}%` }} />
        </span>
        {COURSE_MAP[course][item.stage]!.cefr}
      </p>
      <h2>{item.ask}</h2>
      {item.kind === "hear" ? (
        <>
          <button type="button" className="btn ghost" onClick={() => play(item.audio)}>
            {t.play}
          </button>
          <div className="plc-opts" role="group">
            {order(item.o.length, i).map((k) => (
              <button key={k} type="button" disabled={pick !== null} className={pick === null ? "" : k === item.a ? "plc-good" : k === pick ? "plc-bad" : ""} onClick={() => (setPick(k), record(k === item.a))}>
                {item.o[k]}
              </button>
            ))}
          </div>
          {pick !== null && <p lang={course}>“{item.audio}”</p>}
        </>
      ) : (
        <>
          {micOk() && (
            <button type="button" className="btn" disabled={busy || !!said} onClick={sayIt}>
              {busy ? t.listening : t.say}
            </button>
          )}
          {live && !said && <p className="muted">{live}</p>}
          {!said && (
            <p className="plc-type">
              <input value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} lang={course} onKeyDown={(e) => e.key === "Enter" && checkTyped()} />
              <button type="button" className="btn ghost" onClick={checkTyped}>
                {t.check}
              </button>
            </p>
          )}
          {said && (
            <p className="plc-words" lang={course}>
              {said.hits.map((h, k) => (
                <span key={k} className={h.hit ? "plc-hit" : "plc-miss"}>
                  {h.word}{" "}
                </span>
              ))}
            </p>
          )}
        </>
      )}
      {answered && (
        <p className="plc-actions">
          <b>{(item.kind === "hear" ? pick === item.a : said?.ok) ? t.right : t.wrong}</b>
          <button type="button" className="btn" onClick={next}>
            {t.next}
          </button>
        </p>
      )}
    </section>
  );
}
