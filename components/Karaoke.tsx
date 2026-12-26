"use client";
import { recLang } from "@/lib/say-check";
import "@/styles/feat-ks.css";
/**
 * Karaoke Room (19 Dec): an original song with the band played by the browser, lyrics that light up line by line,
 * the meaning and a plain-words note a tap away, 0.85× or 1.0×, the chorus on a loop, and a soft guide tune.
 * Sing along: the phone listens and lights up the words it caught (its estimate, never a mark). Your take can be played
 * back with the music, from this page's memory only: never uploaded, wiped when you record again or leave. Not in
 * school mode, and not if "keep my last answer" is off.
 */
import { useEffect, useRef, useState } from "react";
import KaraokeStage from "./KaraokeStage";
import type { Pose } from "@/content/films";
import { onMic } from "@/lib/audio";
import { markSong } from "@/lib/stars";
import { playSong, type Band } from "@/lib/karaoke-audio";
import { speak, chime } from "@/lib/audio";
import { canRecognise, listen, micReason, primeMic, releaseMic } from "@/lib/listen";
import { modelHits } from "@/lib/talk";
import { loadSettings } from "@/lib/store";
import { chorusRange, type Song } from "@/content/karaoke";

const T = {
  en: {
    listen: "▶ Listen first",
    stop: "■ Stop",
    sing: "🎤 Sing along",
    singing: "Singing… the phone is listening",
    singOnly: "Sing along with the lyrics",
    loop: "🔁 Chorus ×3",
    slow: "🐢 0.85×",
    normal: "🎵 1.0×",
    guide: "🎶 Guide tune",
    meaning: "🌐 English",
    notes: "💡 Notes",
    tap: "Tap any line to hear it spoken slowly.",
    caught: (n: number) => `Words caught: ${n}% (the phone's estimate, not a mark).`,
    take: "▶ Play back my take",
    again: "🎤 Record again",
    voice: "My voice",
    music: "Music",
    privacy: "Your take stays in this page's memory: it isn't uploaded or saved, and it's gone when you record again or leave.",
    noTake: "Sing along and see which words the phone caught. Loop Deck keeps no recordings of your voice.",
    headphones: "Tip: headphones help the phone hear you over the music.",
    noMic: "This browser can't listen here: sing along with the lyrics.",
    count: "Get ready…",
  },
  es: {
    listen: "▶ Escuchar primero",
    stop: "■ Parar",
    sing: "🎤 Cantar",
    singing: "Cantando… el teléfono te escucha",
    singOnly: "Canta siguiendo la letra",
    loop: "🔁 Estribillo ×3",
    slow: "🐢 0,85×",
    normal: "🎵 1,0×",
    guide: "🎶 Melodía guía",
    meaning: "🌐 Español",
    notes: "💡 Notas",
    tap: "Toca una frase para oírla despacio.",
    caught: (n: number) => `Palabras captadas: ${n} % (la estimación del teléfono, no una nota).`,
    take: "▶ Escuchar mi toma",
    again: "🎤 Grabar otra vez",
    voice: "Mi voz",
    music: "Música",
    privacy: "Tu toma se queda en la memoria de esta página: no se sube ni se guarda, y desaparece si grabas otra vez o te vas.",
    noTake: "Canta y mira qué palabras ha captado el teléfono. Loop Deck no guarda grabaciones de tu voz.",
    headphones: "Consejo: con auriculares el teléfono te oye mejor por encima de la música.",
    noMic: "Aquí el navegador no te oye: canta siguiendo la letra.",
    count: "Prepárate…",
  },
};

const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export default function Karaoke({ s, school = false }: { s: Song; school?: boolean }) {
  const ui = s.lang === "es" ? "en" : "es";
  const t = T[ui];
  const [rate, setRate] = useState(0.85);
  const [guide, setGuide] = useState(true);
  const [showTr, setShowTr] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [playing, setPlaying] = useState<"" | "listen" | "sing" | "back">("");
  const [active, setActive] = useState(-1);
  const [pos, setPos] = useState(-1);
  const [lineSec, setLineSec] = useState(2);
  const [counting, setCounting] = useState(false);
  const [heard, setHeard] = useState("");
  const [take, setTake] = useState<string | null>(null);
  const [voiceVol, setVoiceVol] = useState(1);
  const [musicVol, setMusicVol] = useState(0.6);
  const [err, setErr] = useState("");
  const [rec, setRec] = useState(true);
  const [mayKeep, setMayKeep] = useState(false);
  const band = useRef<Band | null>(null);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const ctl = useRef<AbortController | null>(null);
  const takeEl = useRef<HTMLAudioElement | null>(null);
  const takeUrl = useRef<string | null>(null);
  const box = useRef<HTMLOListElement | null>(null);
  const meter = useRef<HTMLSpanElement | null>(null);
  const bar = useRef<HTMLSpanElement | null>(null);
  const clock = useRef<HTMLSpanElement | null>(null);
  const mic = useRef(0);

  useEffect(() => {
    setRec(canRecognise());
    setMayKeep(!school && loadSettings().keepTake && typeof MediaRecorder !== "undefined");
    return () => {
      band.current?.stop();
      ctl.current?.abort();
      if (tick.current) clearInterval(tick.current);
      takeEl.current?.pause();
      if (takeUrl.current) URL.revokeObjectURL(takeUrl.current);
    };
  }, [school]);

  // Keep the active line in view inside the lyric box (not the page).
  useEffect(() => {
    const el = box.current?.querySelector<HTMLLIElement>(`li[data-i="${active}"]`);
    const b = box.current;
    if (el && b) b.scrollTo({ top: el.offsetTop - b.clientHeight / 3, behavior: "smooth" });
  }, [active]);

  const halt = () => {
    band.current?.stop();
    band.current = null;
    if (tick.current) clearInterval(tick.current);
    tick.current = null;
    takeEl.current?.pause();
    setPlaying("");
    setCounting(false);
    setActive(-1);
    setPos(-1);
  };

  // The meter and the progress bar: drawn straight onto the page every frame (no React re-render). While you sing it
  // shows your voice (the phone's mic level, never recorded for this); otherwise the band.
  useEffect(() => {
    if (!playing) return;
    const off = onMic((lv) => (mic.current = lv));
    let raf = 0;
    const draw = () => {
      const b = band.current;
      const bars = meter.current?.parentElement?.querySelectorAll<HTMLElement>(".ks-meter i");
      if (b && bars) {
        const n = bars.length;
        const lv = playing === "sing" ? Array.from({ length: n }, (_, k) => Math.min(1, mic.current * 9 * (0.6 + 0.4 * Math.sin(k * 1.7 + performance.now() / 90)))) : b.levels(n);
        for (let k = 0; k < n; k++) bars[k]!.style.transform = `scaleY(${0.08 + 0.92 * lv[k]!})`;
        const len = b.order.length * b.lineSec;
        const now = Math.max(0, Math.min(len, b.now()));
        if (bar.current) bar.current.style.transform = `scaleX(${len ? now / len : 0})`;
        if (clock.current) clock.current.textContent = `${mmss(now)} / ${mmss(len)}`;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      off();
      mic.current = 0;
    };
  }, [playing]);

  const run = (mode: "listen" | "sing" | "back", o: { loop?: boolean } = {}) => {
    halt();
    const ch = chorusRange(s);
    const b = playSong(s, { rate, guide: mode === "back" ? false : guide, volume: mode === "back" ? musicVol : 0.8, ...(o.loop && ch ? { from: ch[0], to: ch[1], loops: 3 } : {}) });
    band.current = b;
    setLineSec(b.lineSec);
    setPlaying(mode);
    setCounting(true);
    tick.current = setInterval(() => {
      const now = b.now();
      setCounting(now < 0);
      const k = b.at(now);
      setActive(k < 0 ? -1 : b.order[k]!);
      setPos(k);
    }, 100);
    void b.done.then(() => {
      // Played or sung right through (not stopped, not the chorus loop): that's a star.
      if (band.current === b) {
        if (!o.loop && mode !== "back") markSong(s.id);
        halt();
      }
    });
    return b;
  };

  const sing = async () => {
    if (takeUrl.current) {
      URL.revokeObjectURL(takeUrl.current);
      takeUrl.current = null;
      setTake(null);
    }
    setHeard("");
    setErr("");
    ctl.current?.abort();
    const ac = new AbortController();
    ctl.current = ac;
    void primeMic();
    const b = run("sing");
    const finished = new AbortController();
    void b.done.then(() => finished.abort());
    try {
      const words = s.lines.reduce((n, l) => n + l.t.split(/\s+/).length, 0);
      const h = await listen({ ms: (b.total + 1) * 1000, signal: ac.signal, done: finished.signal, keepAudio: mayKeep, lang: recLang(s.lang), expect: words, onWords: (w) => setHeard(w) });
      if (ac.signal.aborted) return;
      if (h.error && ["not-allowed", "service-not-allowed", "audio-capture", "network"].includes(h.error)) setErr(micReason(h.error, ui));
      setHeard((h.text || "").trim());
      if (h.blob && mayKeep) {
        takeUrl.current = URL.createObjectURL(h.blob);
        setTake(takeUrl.current);
      }
      chime();
    } catch {
      if (!ac.signal.aborted) setErr(micReason("not-allowed", ui));
    } finally {
      releaseMic();
    }
  };

  const playBack = () => {
    if (!take) return;
    const b = run("back");
    const a = new Audio(take);
    a.volume = voiceVol;
    takeEl.current = a;
    void a.play().catch(() => {});
    void b.done.then(() => a.pause());
  };

  const sayLine = (text: string) => {
    if (playing) return;
    const ac = new AbortController();
    void speak(text, { lang: s.lang, voice: "a", flavour: s.lang === "es" ? "spain" : "neutral", rate: 0.8, signal: ac.signal }).catch(() => {});
  };

  // The singer: arms out on the chorus, pointing ahead on the others, a wave before the music starts.
  const cur = active >= 0 ? s.lines[active] : null;
  const nk = pos + 1;
  const next = band.current && nk < band.current.order.length ? s.lines[band.current.order[nk]!] : null;
  const pose: Pose = !playing ? "wave" : counting ? "nod" : cur?.chorus ? (pos % 2 ? "laugh" : "wave") : pos % 2 ? "point-ahead" : "idle";
  const beat = 60 / (s.bpm * rate);

  const caught = heard ? modelHits(s.lines.map((l) => l.t).join(" "), heard) : [];
  const pct = caught.length ? Math.round((100 * caught.filter((w) => w.hit).length) / caught.length) : 0;

  return (
    <div className="kar">
      <p className="note">{s.blurb}</p>
      <div className={`ks-frame ${playing ? "on" : ""}`}>
        <KaraokeStage s={s} playing={!!playing} pose={pose} talking={!!playing && active >= 0} beat={beat} />
        <div className="ks-strip" aria-live="off">
          <span className="ks-meter" ref={meter} aria-hidden>
            {Array.from({ length: 12 }, (_, k) => (
              <i key={k} />
            ))}
          </span>
          <div className="ks-words" lang={s.lang}>
            {playing && counting ? (
              <b className="ks-count">{t.count}</b>
            ) : cur ? (
              <>
                <b key={pos} className="ks-sweep" style={{ animationDuration: `${lineSec}s` }}>
                  {cur.t}
                </b>
                {showTr && <small className="ks-tr">{cur.tr}</small>}
                {next && <small className="ks-next">{next.t}</small>}
              </>
            ) : (
              <b className="ks-idle">🎤 {s.lines[0]!.t}</b>
            )}
          </div>
          <span className="ks-meter right" aria-hidden>
            {Array.from({ length: 12 }, (_, k) => (
              <i key={k} />
            ))}
          </span>
        </div>
        <div className="ks-progress" aria-hidden>
          <span className="ks-track">
            <span ref={bar} />
          </span>
          <span ref={clock} className="ks-clock" />
        </div>
      </div>
      <div className="kar-controls">
        {playing ? (
          <button className="btn" onClick={() => (ctl.current?.abort(), halt())}>
            {t.stop}
          </button>
        ) : (
          <>
            <button className="btn" onClick={() => run("listen")}>
              {t.listen}
            </button>
            {rec && (
              <button className="btn kar-sing" onClick={() => void sing()}>
                {take ? t.again : t.sing}
              </button>
            )}
            {take && (
              <button className="btn ghost" onClick={playBack}>
                {t.take}
              </button>
            )}
            {chorusRange(s) && (
              <button className="btn ghost" onClick={() => run("listen", { loop: true })}>
                {t.loop}
              </button>
            )}
          </>
        )}
        <button className={`btn ghost ${rate < 1 ? "on" : ""}`} onClick={() => setRate((r) => (r < 1 ? 1 : 0.85))} disabled={!!playing}>
          {rate < 1 ? t.slow : t.normal}
        </button>
        {s.lines.some((l) => l.mel) && (
          <button className={`btn ghost ${guide ? "on" : ""}`} aria-pressed={guide} onClick={() => setGuide((g) => !g)} disabled={!!playing}>
            {t.guide}
          </button>
        )}
        <button className={`btn ghost ${showTr ? "on" : ""}`} aria-pressed={showTr} onClick={() => setShowTr((v) => !v)}>
          {t.meaning}
        </button>
        <button className={`btn ghost ${showNotes ? "on" : ""}`} aria-pressed={showNotes} onClick={() => setShowNotes((v) => !v)}>
          {t.notes}
        </button>
      </div>

      {playing === "sing" && (
        <div className="talk-mic" aria-hidden>
          <span className="talk-mic-dot">🎤</span>
          <span className="talk-bars">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          <b>{counting ? t.count : err ? t.singOnly : t.singing}</b>
        </div>
      )}
      {playing && playing !== "sing" && counting && <p className="note">{t.count}</p>}

      <ol className="kar-lyrics" ref={box}>
        {s.lines.map((l, i) => {
          const sung = heard ? modelHits(l.t, heard) : null;
          return (
            <li key={i} data-i={i} className={`${i === active ? "now" : ""} ${l.chorus ? "chorus" : ""}`}>
              <button className="kar-line" onClick={() => sayLine(l.t)} lang={s.lang}>
                {sung
                  ? sung.map((w, k) => (
                      <span key={k} className={w.hit ? "hit" : ""}>
                        {w.word}{" "}
                      </span>
                    ))
                  : l.t}
              </button>
              {showTr && <small className="kar-tr">{l.tr}</small>}
              {showNotes && l.note && <small className="kar-note">💡 {l.note}</small>}
            </li>
          );
        })}
      </ol>
      <p className="note">{t.tap}</p>
      {err && <p className="note">{err}</p>}
      {!rec && <p className="note">{t.noMic}</p>}

      {heard && (playing === "" || playing === "back") && (
        <section className="kar-result card" role="status">
          <p>
            <b>{t.caught(pct)}</b>
          </p>
          {take && (
            <>
              <div className="kar-mix">
                <label>
                  {t.voice}
                  <input type="range" min={0} max={1} step={0.05} value={voiceVol} onChange={(e) => (setVoiceVol(+e.target.value), takeEl.current && (takeEl.current.volume = +e.target.value))} />
                </label>
                <label>
                  {t.music}
                  <input type="range" min={0} max={1} step={0.05} value={musicVol} onChange={(e) => (setMusicVol(+e.target.value), band.current?.setVolume(+e.target.value))} />
                </label>
              </div>
              <button className="btn" onClick={playBack}>
                {t.take}
              </button>
            </>
          )}
        </section>
      )}
      <p className="note">{mayKeep ? t.privacy : t.noTake}</p>
      <p className="note">{t.headphones}</p>
    </div>
  );
}
