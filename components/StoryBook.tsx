"use client";
import "@/styles/feat-sb.css";
/**
 * The storybook reader (20 Dec, a test). Two ways to read:
 * - Read together (the default): nothing plays by itself. A grown-up and a child read the page; tap any word to hear
 *   it, tap 🔊 to hear a line, tap 🌐 to see that line in the other language.
 * - Read to me: the phone's voice reads each page, the words light up as it goes, and the page turns by itself. It
 *   stops when there's a choice to make, and at the end.
 * Nothing is saved or sent, and the microphone is never used.
 */
import { useEffect, useRef, useState } from "react";
import { Backdrop, Front, Person, Dog, type Actor } from "./FilmStage";
import { speak } from "@/lib/audio";
import { markLab } from "@/lib/lab-progress";
import { here, readPlace, savePlace } from "@/lib/resume";
import type { Book, BookPage, Two } from "@/content/storybooks";

const T = {
  // The help language: English for the Spanish course, Spanish for the English course.
  en: {
    together: "👪 Read together",
    toMe: "🎧 Read to me",
    togetherWhy: "Nothing plays by itself. Tap any word to hear it.",
    toMeWhy: "The phone reads aloud and the words light up.",
    readPage: "🔊 Read this page",
    stop: "⏸ Stop",
    next: "Turn the page →",
    back: "← Back",
    other: "🌐",
    otherTitle: "See this line in English",
    whole: (on: boolean) => (on ? "Back to Spanish" : "The whole book in English"),
    words: "Words on this page (tap to hear):",
    end: "The end",
    again: "↺ Read it again",
    otherWay: "Try the other way",
    dog: "Tap the dog!",
    page: (n: number) => `Page ${n}`,
    calm: "No ads, no accounts, nothing saved, no microphone. The voice is your device's own.",
  },
  es: {
    together: "👪 Leer juntos",
    toMe: "🎧 Léemelo",
    togetherWhy: "Nada suena solo. Toca cualquier palabra para oírla.",
    toMeWhy: "El móvil lo lee en voz alta y las palabras se iluminan.",
    readPage: "🔊 Leer esta página",
    stop: "⏸ Parar",
    next: "Pasar página →",
    back: "← Atrás",
    other: "🌐",
    otherTitle: "Ver esta frase en español",
    whole: (on: boolean) => (on ? "Volver al inglés" : "Todo el cuento en español"),
    words: "Palabras de esta página (toca para oírlas):",
    end: "Fin",
    again: "↺ Leerlo otra vez",
    otherWay: "Probar el otro camino",
    dog: "¡Toca al perro!",
    page: (n: number) => `Página ${n}`,
    calm: "Sin anuncios, sin cuentas, no se guarda nada y no se usa el micrófono. La voz es la de tu dispositivo.",
  },
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Words with where they start, so the voice can light each one up as it reads. */
const tokens = (s: string) => [...s.matchAll(/\S+/g)].map((m) => ({ w: m[0], at: m.index ?? 0 }));
const bare = (w: string) => w.replace(/[¿?¡!.,;:«»"“”…()—]/g, "");

export default function StoryBook({ b, lang }: { b: Book; lang: "es" | "en" }) {
  const help = lang === "es" ? "en" : "es";
  const t = T[help];
  const flavour = lang === "es" ? "spain" : "neutral";
  const [pageId, setPageId] = useState(b.start);
  const [trail, setTrail] = useState<string[]>([]);
  const [seen, setSeen] = useState<Set<string>>(new Set([b.start]));
  const [mode, setMode] = useState<"together" | "tome">("together");
  const [flip, setFlip] = useState(false); // the whole book in the other language
  const [shown, setShown] = useState<Record<number, boolean>>({});
  const [reading, setReading] = useState<{ line: number; word: number } | null>(null);
  const [jump, setJump] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const pageRef = useRef(pageId);
  pageRef.current = pageId;

  const page = b.pages.find((p) => p.id === pageId)!;
  const say = flip ? help : lang; // the language on the page right now
  const n = trail.length + 1;
  const isEnd = !page.next && !page.choice;
  const branches = b.pages.find((p) => p.choice)?.choice?.options.map((o) => o.to) ?? [];
  const untried = branches.find((id) => !seen.has(id));

  useEffect(() => () => ctl.current?.abort(), []);
  useEffect(() => setShown({}), [pageId]);
  // 26 Dec (#1): reaching an ending ticks this book on the course map, on this phone only.
  useEffect(() => {
    if (isEnd) markLab();
  }, [isEnd]);
  // 26 Dec (#32): remember the page; a finished book starts fresh next time.
  useEffect(() => {
    const k = b.pages.findIndex((p) => p.id === pageId);
    savePlace(here(), k, b.title[lang], isEnd);
  }, [pageId, isEnd, b, lang]);
  const [resume] = useState(() => (typeof window === "undefined" ? null : readPlace(here())));

  const stop = () => {
    ctl.current?.abort();
    setReading(null);
  };

  const sayLine = async (k: number, text: string, signal: AbortSignal) => {
    const tk = tokens(text);
    setReading({ line: k, word: 0 });
    // If the voice doesn't say where it's up to, move the light along at a gentle pace instead.
    let heard = false;
    let w = 0;
    const tick = setInterval(() => {
      if (!heard && w < tk.length - 1) setReading({ line: k, word: ++w });
    }, 420);
    await speak(text, {
      lang: say,
      voice: "a",
      sex: "f",
      flavour,
      rate: 0.8,
      signal,
      onWord: (ci) => {
        heard = true;
        let j = 0;
        while (j + 1 < tk.length && tk[j + 1]!.at <= ci) j++;
        setReading({ line: k, word: j });
      },
    }).catch(() => {});
    clearInterval(tick);
  };

  const readPage = async (p: BookPage = page) => {
    stop();
    const ac = new AbortController();
    ctl.current = ac;
    for (let k = 0; k < p.lines.length; k++) {
      if (ac.signal.aborted) return;
      await sayLine(k, p.lines[k]![say], ac.signal);
      if (ac.signal.aborted) return;
      await sleep(450);
    }
    setReading(null);
    // Read to me turns the page by itself, but stops at a choice and at the end.
    if (modeRef.current === "tome" && p.next && !ac.signal.aborted) {
      await sleep(1200);
      if (!ac.signal.aborted) go(p.next, true);
    }
  };

  const go = (id: string, auto = false) => {
    stop();
    const from = pageRef.current;
    setTrail((tr) => [...tr, from]);
    pageRef.current = id;
    setPageId(id);
    setSeen((s) => new Set(s).add(id));
    if (auto || modeRef.current === "tome") {
      const p = b.pages.find((x) => x.id === id)!;
      setTimeout(() => void readPage(p), 900);
    }
  };
  const back = () => {
    stop();
    setTrail((tr) => {
      const last = tr[tr.length - 1];
      if (last) setPageId(last);
      return tr.slice(0, -1);
    });
  };
  const restart = (to?: string) => {
    stop();
    setTrail([]);
    setPageId(b.start);
    if (to) {
      // Straight back to the choice, ready to go the other way.
      const choicePage = b.pages.find((p) => p.choice)!;
      setPageId(choicePage.id);
      setTrail([b.start]);
    }
  };

  const word = (w: string) => {
    const x = bare(w);
    if (!x) return;
    stop();
    const ac = new AbortController();
    ctl.current = ac;
    void speak(x, { lang: say, voice: "a", sex: "f", flavour, rate: 0.75, signal: ac.signal }).catch(() => {});
  };
  const chip = (x: Two) => {
    stop();
    const ac = new AbortController();
    ctl.current = ac;
    void speak(x[say], { lang: say, voice: "a", sex: "f", flavour, rate: 0.75, signal: ac.signal }).catch(() => {});
  };
  const woof = () => {
    setJump(true);
    setTimeout(() => setJump(false), 700);
    const ac = new AbortController();
    void speak(b.bark[say], { lang: say, voice: "b", flavour, rate: 1, signal: ac.signal }).catch(() => {});
  };

  // Everyone looks at someone: the child at the dog if it's there, otherwise at the grown-up.
  const cx = page.child ?? 400;
  const gx = page.grown ?? 400;
  const lookAt = page.dog ?? gx;
  const childA: Actor = { x: cx, facing: lookAt >= cx ? 1 : -1, pose: page.poses?.child ?? "idle", talking: false, walking: false };
  const grownA: Actor = { x: gx, facing: cx >= gx ? 1 : -1, pose: page.poses?.grown ?? "idle", talking: false, walking: false };

  return (
    <div className="storybook">
      {resume && resume.at > 0 && pageId === b.start && !trail.length && b.pages[resume.at] && (
        <p className="sb-resume">
          <button className="btn ghost small" onClick={() => setPageId(b.pages[resume.at]!.id)}>
            ↪ {lang === "es" ? "Carry on where you stopped" : "Seguir donde lo dejaste"}
          </button>
        </p>
      )}
      <div className="sb-modes" role="group">
        <button className={mode === "together" ? "on" : ""} aria-pressed={mode === "together"} onClick={() => (stop(), setMode("together"))}>
          {t.together}
        </button>
        <button className={mode === "tome" ? "on" : ""} aria-pressed={mode === "tome"} onClick={() => setMode("tome")}>
          {t.toMe}
        </button>
        <span className="note">{mode === "together" ? t.togetherWhy : t.toMeWhy}</span>
      </div>

      <div className="sb-spread" key={pageId}>
        <figure className="sb-picture">
          <svg viewBox="0 0 800 420" className="film-stage sb-stage" role="group" aria-label={page.lines[0]![say]}>
            <Backdrop set={page.set} lang={say} />
            {page.grown !== null && <Person look={b.grown} a={grownA} />}
            <Front set={page.set} lang={say} />
            {page.child !== null && <Person look={b.child} a={childA} />}
            {page.dog !== null && (
              <g className="sb-dogtap" onClick={woof} role="button" aria-label={t.dog} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && woof()}>
                <Dog x={page.dog} facing={cx >= page.dog ? 1 : -1} jump={jump} sleepy={page.sleepy && !jump} />
                <rect x={page.dog - 70} y="280" width="140" height="100" fill="transparent" />
              </g>
            )}
          </svg>
          <figcaption className="note">
            {t.page(n)}
            {page.dog !== null && ` · ${t.dog}`}
          </figcaption>
        </figure>

        <div className="sb-text">
          <div className="sb-lines" lang={say}>
            {page.lines.map((l, k) => (
              <p key={k} className={`sb-line${reading?.line === k ? " reading" : ""}`}>
                {tokens(l[say]).map((tk, j) => (
                  <button key={j} className={`sb-w${reading?.line === k && reading.word === j ? " on" : ""}`} onClick={() => word(tk.w)}>
                    {tk.w}
                  </button>
                ))}
                <span className="sb-tools">
                  <button className="sb-tool" aria-label="🔊" onClick={() => (stop(), (ctl.current = new AbortController()), void sayLine(k, l[say], ctl.current.signal).then(() => setReading(null)))}>
                    🔊
                  </button>
                  <button className="sb-tool" title={t.otherTitle} aria-pressed={!!shown[k]} onClick={() => setShown((s) => ({ ...s, [k]: !s[k] }))}>
                    {t.other}
                  </button>
                </span>
                {shown[k] && (
                  <small className="sb-help" lang={flip ? lang : help}>
                    {l[flip ? lang : help]}
                  </small>
                )}
              </p>
            ))}
          </div>

          <div className="sb-actions">
            {reading ? (
              <button className="btn ghost" onClick={stop}>
                {t.stop}
              </button>
            ) : (
              <button className="btn ghost" onClick={() => void readPage()}>
                {t.readPage}
              </button>
            )}
            <button className="btn ghost" onClick={() => (stop(), setFlip((f) => !f))}>
              🌐 {t.whole(flip)}
            </button>
          </div>

          <div className="sb-words">
            <small className="note">{t.words}</small>
            {page.words.map((w) => (
              <button key={w.es} className="dg-chip" lang={say} onClick={() => chip(w)}>
                🔊 {w[say]} <small>{w[say === lang ? help : lang]}</small>
              </button>
            ))}
          </div>

          {page.choice && (
            <div className="sb-choice">
              <b lang={say}>{page.choice.q[say]}</b>
              <div>
                {page.choice.options.map((o) => (
                  <button key={o.to} className="btn" lang={say} onClick={() => go(o.to)}>
                    {o.label[say]}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="sb-nav">
            {trail.length > 0 && (
              <button className="btn ghost" onClick={back}>
                {t.back}
              </button>
            )}
            {page.next && (
              <button className="btn" onClick={() => go(page.next!)}>
                {t.next}
              </button>
            )}
          </div>

          {isEnd && (
            <div className="sb-end">
              <b>🌙 {t.end}</b>
              <button className="btn" onClick={() => restart()}>
                {t.again}
              </button>
              {untried && (
                <button className="btn ghost" onClick={() => restart(untried)}>
                  {t.otherWay}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="note sb-calm">{t.calm}</p>
    </div>
  );
}
