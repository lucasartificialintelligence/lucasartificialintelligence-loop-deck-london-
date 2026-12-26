"use client";
import "@/styles/feat-cw.css";
/**
 * Teacher mode, the pupil's side (19 Dec): the calls your teacher set, your number in the class (never your name), how
 * each call went on this device, and a short code to send your teacher. Nothing is sent anywhere by the app.
 */
import { useEffect, useState } from "react";
import { loadCall } from "@/lib/call";
import { classLink, decodeWork, hackOf, isDictation, itemFrom, MAX_NUMBER, ownKey, resultCode, STREET_TASK, tasksOf, workId, type Work } from "@/lib/class-work";
import { streetIds } from "@/content/street";
import { loadDict } from "@/lib/dictation";
import type { CallItem } from "@/lib/class-calls";

const T = {
  en: {
    title: "🏫 Class work",
    bad: "This class link doesn't work. Ask your teacher to send it again.",
    num: "Your number in the class",
    numNote: "Your number only, never your name.",
    calls: "Your work",
    go: "📞 Do the call",
    again: "↺ Do it again",
    notYet: "Not done yet",
    code: "Your code for your teacher",
    codeNote: "Send it to your teacher the way your class usually does (your teacher will say how). It only says your number and how the calls went.",
    copy: "Copy code",
    copyMsg: "Copy message for my teacher",
    msg: (label: string, n: number, code: string) => `Loop Deck${label ? ` · ${label}` : ""} · No. ${n} · ${code}`,
    copied: "Copied",
    share: "Share",
    needNum: "Type your number to get your code.",
    goDict: "✍️ Do the dictation",
    ownTitle: "Your teacher's sentences",
    street: "La Calle: talk to the 3 characters",
    goStreet: "🏙️ Go to the street",
    cover: (m: number) => `Lesson timer: ${m} minutes`,
    startTimer: "▶ Start the timer",
    left: (s: string) => `${s} left`,
    up: "Time's up. Copy your message for your teacher below.",
  },
  es: {
    title: "🏫 Tarea de clase",
    bad: "Este enlace de clase no funciona. Pide a tu profesor que te lo mande otra vez.",
    num: "Tu número de lista",
    numNote: "Solo tu número, nunca tu nombre.",
    calls: "Tu tarea",
    go: "📞 Hacer la llamada",
    again: "↺ Hacerla otra vez",
    notYet: "Sin hacer",
    code: "Tu código para el profesor",
    codeNote: "Mándaselo a tu profesor como se haga en tu clase (te dirá cómo). Solo dice tu número y cómo te fueron las llamadas.",
    copy: "Copiar código",
    copyMsg: "Copiar mensaje para el profesor",
    msg: (label: string, n: number, code: string) => `Loop Deck${label ? ` · ${label}` : ""} · nº ${n} · ${code}`,
    copied: "Copiado",
    share: "Compartir",
    needNum: "Escribe tu número para ver tu código.",
    goDict: "✍️ Hacer el dictado",
    ownTitle: "Las frases de tu profesor",
    street: "La calle de Londres: habla con los 3 personajes",
    goStreet: "🏙️ Ir a la calle",
    cover: (m: number) => `Tiempo de la clase: ${m} minutos`,
    startTimer: "▶ Empezar el tiempo",
    left: (s: string) => `Quedan ${s}`,
    up: "Se acabó el tiempo. Copia abajo tu mensaje para el profesor.",
  },
};

export default function ClassWork({ calls }: { calls: CallItem[] }) {
  const [w, setW] = useState<Work | null | undefined>(undefined);
  const [code0, setCode0] = useState("");
  const [num, setNum] = useState("");
  const [tick, setTick] = useState(0);
  const [copied, setCopied] = useState("");
  // Cover lesson (19 Dec): the pupils' own timer, kept across a reload.
  const [ends, setEnds] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!ends) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [ends]);

  useEffect(() => {
    const code = new URLSearchParams(location.search).get("w") ?? "";
    const work = decodeWork(code);
    setW(work);
    setCode0(code);
    if (work)
      try {
        setNum(localStorage.getItem(`loopdeck.classwork.${workId(work)}.num`) ?? "");
        const e = Number(sessionStorage.getItem(`loopdeck.classwork.${workId(work)}.ends`));
        if (e > Date.now()) setEnds(e);
      } catch {
        /* private mode */
      }
    // Back from a call: show how it went.
    const on = () => document.visibilityState === "visible" && setTick((n) => n + 1);
    document.addEventListener("visibilitychange", on);
    window.addEventListener("focus", on);
    return () => (document.removeEventListener("visibilitychange", on), window.removeEventListener("focus", on));
  }, []);

  if (w === undefined) return null;
  const ui = w?.c === "es" ? "en" : "es";
  const t = T[ui];
  if (!w) return <p className="flag">{T.es.bad} / {T.en.bad}</p>;

  void tick;
  const tasks = tasksOf(w);
  const items = tasks.map((h) => {
    if (h === STREET_TASK) {
      // Stamps earned since the work was set.
      const got = streetIds(w.c).filter((id) => {
        const r = loadCall(id);
        return r && Math.floor(Date.parse(r.at) / 86_400_000) >= w.t;
      }).length;
      return got ? { m: got, o: streetIds(w.c).length } : null;
    }
    if (h !== "own" && !isDictation(h)) return itemFrom(loadCall(h), w);
    const d = loadDict(h === "own" ? ownKey(w) : hackOf(h));
    return itemFrom(d ? { memory: d.right, of: d.of, at: d.at, slips: d.slips ?? 0 } : null, w);
  });
  const n = Number(num);
  const okNum = Number.isInteger(n) && n >= 1 && n <= MAX_NUMBER;
  const code = okNum ? resultCode(w, n, items) : "";
  const titleOf = (h: string) => (h === STREET_TASK ? `🏙️ ${t.street}` : h === "own" ? `✍️ ${t.ownTitle}` : `${isDictation(h) ? "✍️" : "📞"} ${calls.find((c) => c.hack === hackOf(h))?.title ?? h}`);
  const hrefOf = (h: string) => {
    const lvl = w.x ? `level=${w.x}` : "";
    if (h === STREET_TASK) return `/calle${w.c === "es" ? "?c=es" : ""}`;
    if (h === "own") return `/dictado/own?${classLink("", code0, w.c).split("?")[1]}${lvl ? `&${lvl}` : ""}`;
    return `${isDictation(h) ? `/dictado/${hackOf(h)}` : `/llamada/${h}`}${lvl ? `?${lvl}` : ""}`;
  };
  const startTimer = () => {
    const e = Date.now() + (w.m ?? 0) * 60_000;
    setEnds(e);
    setNow(Date.now());
    try {
      sessionStorage.setItem(`loopdeck.classwork.${workId(w)}.ends`, String(e));
    } catch {
      /* private mode */
    }
  };
  const remain = ends ? Math.max(0, Math.round((ends - now) / 1000)) : 0;
  const saveNum = (v: string) => {
    const clean = v.replace(/\D/g, "").slice(0, 2);
    setNum(clean);
    try {
      localStorage.setItem(`loopdeck.classwork.${workId(w)}.num`, clean);
    } catch {
      /* private mode */
    }
  };

  return (
    <div className="classwork pupil" lang={ui}>
      <h1>
        {t.title}
        {w.l ? ` · ${w.l}` : ""}
      </h1>
      {w.n && <p className="cw-note">📌 {w.n}</p>}
      <label className="cw-num">
        {t.num}
        <input inputMode="numeric" value={num} onChange={(e) => saveNum(e.target.value)} placeholder="7" aria-describedby="cw-numnote" />
        <small id="cw-numnote">{t.numNote}</small>
      </label>
      {w.m && (
        <section className="card cw-timer">
          <h3>⏱️ {t.cover(w.m)}</h3>
          {!ends ? (
            <button className="btn" onClick={startTimer}>
              {t.startTimer}
            </button>
          ) : remain > 0 ? (
            <p className="cw-clock">{t.left(`${Math.floor(remain / 60)}:${String(remain % 60).padStart(2, "0")}`)}</p>
          ) : (
            <p className="flag">{t.up}</p>
          )}
        </section>
      )}
      <h2>{t.calls}</h2>
      <ol className="cw-calls">
        {tasks.map((h, i) => {
          const x = items[i];
          return (
            <li key={h}>
              <span className="cw-t">{titleOf(h)}</span>
              <span className="cw-r">{x ? `${x.m === x.o ? "✅" : "🟡"} ${x.m}/${x.o}` : t.notYet}</span>
              <a className={`btn small ${x ? "ghost" : ""}`} href={hrefOf(h)}>
                {x ? t.again : h === STREET_TASK ? t.goStreet : h === "own" || isDictation(h) ? t.goDict : t.go}
              </a>
            </li>
          );
        })}
      </ol>
      <section className="card cw-code">
        <h3>{t.code}</h3>
        {okNum ? (
          <>
            <code>{code}</code>
            <div className="row">
              <button className="btn small" onClick={() => void navigator.clipboard?.writeText(t.msg(w.l, n, code)).then(() => (setCopied("msg"), setTimeout(() => setCopied(""), 1500)))}>
                {copied === "msg" ? t.copied : t.copyMsg}
              </button>
              <button className="btn ghost small" onClick={() => void navigator.clipboard?.writeText(code).then(() => (setCopied("code"), setTimeout(() => setCopied(""), 1500)))}>
                {copied === "code" ? t.copied : t.copy}
              </button>
              {typeof navigator !== "undefined" && "share" in navigator && (
                <button className="btn ghost small" onClick={() => void navigator.share({ text: t.msg(w.l, n, code) }).catch(() => null)}>
                  {t.share}
                </button>
              )}
            </div>
            <p className="note">{t.codeNote}</p>
          </>
        ) : (
          <p className="note">{t.needNum}</p>
        )}
      </section>
    </div>
  );
}
