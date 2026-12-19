"use client";
/**
 * Karaoke Room (19 Dec): an original song with the band played by the browser, lyrics that light up line by line,
 * the meaning and a plain-words note a tap away, 0.85× or 1.0×, the chorus on a loop, and a soft guide tune.
 * Sing along: the phone listens and lights up the words it caught (its estimate, never a mark). Your take can be played
 * back with the music, from this page's memory only: never uploaded, wiped when you record again or leave. Not in
 * school mode, and not if "keep my last answer" is off.
 */
import { useEffect, useRef, useState } from "react";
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
    noTake: "Sing along and see which words the phone caught. Your voice isn't recorded.",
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
    noTake: "Canta y mira qué palabras ha captado el teléfono. Tu voz no se graba.",
    headphones: "Consejo: con auriculares el teléfono te oye mejor por encima de la música.",
    noMic: "Aquí el navegador no te oye: canta siguiendo la letra.",
    count: "Prepárate…",
  },
};

export default function Karaoke({ s, school = false }: { s: Song; school?: boolean }) {
  const ui = s.lang === "es" ? "en" : "es";
  const t = T[ui];
  const [rate, setRate] = useState(0.85);
  const [guide, setGuide] = useState(true);
  const [showTr, setShowTr] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [playing, setPlaying] = useState<"" | "listen" | "sing" | "back">("");
  const [active, setActive] = useState(-1);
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
  };

  const run = (mode: "listen" | "sing" | "back", o: { loop?: boolean } = {}) => {
    halt();
    const ch = chorusRange(s);
    const b = playSong(s, { rate, guide: mode === "back" ? false : guide, volume: mode === "back" ? musicVol : 0.8, ...(o.loop && ch ? { from: ch[0], to: ch[1], loops: 3 } : {}) });
    band.current = b;
    setPlaying(mode);
    setCounting(true);
    tick.current = setInterval(() => {
      const now = b.now();
      setCounting(now < 0);
      const k = b.at(now);
      setActive(k < 0 ? -1 : b.order[k]!);
    }, 100);
    void b.done.then(() => {
      if (band.current === b) halt();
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
      const h = await listen({ ms: (b.total + 1) * 1000, signal: ac.signal, done: finished.signal, keepAudio: mayKeep, lang: s.lang === "es" ? "es-ES" : "en-GB", expect: words, onWords: (w) => setHeard(w) });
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

  const caught = heard ? modelHits(s.lines.map((l) => l.t).join(" "), heard) : [];
  const pct = caught.length ? Math.round((100 * caught.filter((w) => w.hit).length) / caught.length) : 0;

  return (
    <div className="kar">
      <p className="note">{s.blurb}</p>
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
