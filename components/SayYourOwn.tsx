"use client";
/**
 * "Now say one of your own" (26 Dec, #4): the last step after a lesson or story. Say (or type) a line about your own
 * life with the pattern you've just learned. Only the words are checked, and nothing is kept.
 */
import { useEffect, useRef, useState } from "react";
import { YOUR_OWN } from "@/content/your-own";
import { MIC_NOTE, hearFree, micOk, ownLine } from "@/lib/say-check";
import { micReason, primeMic, releaseMic } from "@/lib/listen";
import { chime } from "@/lib/audio";

const T = {
  en: { title: "Now say one of your own", say: "🎙️ Say it", listening: "Listening…", type: "Or type it", check: "Check", eg: "For example", good: (k: string) => `✓ You used «${k}» in a line of your own. That's the whole point.`, copied: "That's one from the board. Try one about your own life.", short: "A bit longer: a few words about you.", missing: "Close! Try it with the words from the lesson.", again: "Another one" },
  es: { title: "Ahora di una tuya", say: "🎙️ Dilo", listening: "Te escucho…", type: "O escríbela", check: "Comprobar", eg: "Por ejemplo", good: (k: string) => `✓ Has usado «${k}» en una frase tuya. De eso se trata.`, copied: "Esa es de la pizarra. Prueba con una de tu vida.", short: "Un poco más larga: unas palabras sobre ti.", missing: "¡Casi! Prueba con las palabras de la clase.", again: "Otra" },
};

export default function SayYourOwn({ lessonId, course, copies = [] }: { lessonId: string; course: "en" | "es"; copies?: string[] }) {
  const own = YOUR_OWN[lessonId];
  const ui = course === "es" ? "en" : "es";
  const t = T[ui];
  const [said, setSaid] = useState("");
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => () => (ctl.current?.abort(), releaseMic()), []);
  if (!own) return null;
  const res = said ? ownLine(said, own.keys, copies) : null;
  const verdict = !res ? "" : res.copied ? t.copied : res.words < 3 ? t.short : res.used ? t.good(res.used.trim()) : t.missing;
  const go = async () => {
    ctl.current?.abort();
    const a = new AbortController();
    ctl.current = a;
    setBusy(true);
    setErr("");
    try {
      await primeMic();
      const h = await hearFree(course, { signal: a.signal, onWords: setSaid });
      setSaid(h);
      if (h && ownLine(h, own.keys, copies).used) chime();
    } catch (e) {
      setErr(micReason(String((e as Error)?.message ?? e), ui));
    } finally {
      setBusy(false);
      releaseMic();
    }
  };
  return (
    <div className="own">
      <h3>💬 {t.title}</h3>
      <p>{own.ask}</p>
      <p className="muted">
        {t.eg}: <i lang={course}>{own.example}</i>
      </p>
      <p className="rvq-actions">
        {micOk() && (
          <button type="button" className="btn" disabled={busy} onClick={go}>
            {busy ? t.listening : said ? t.again : t.say}
          </button>
        )}
        <input className="wk-type" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder={t.type} aria-label={t.type} lang={course} onKeyDown={(e) => e.key === "Enter" && typed.trim() && setSaid(typed)} />
        <button type="button" className="btn ghost" disabled={!typed.trim()} onClick={() => setSaid(typed)}>
          {t.check}
        </button>
      </p>
      {said && (
        <p className="own-said" lang={course}>
          “{said}”
        </p>
      )}
      {verdict && !busy && <p className={res?.used && !res.copied && res.words >= 3 ? "own-ok" : "muted"}>{verdict}</p>}
      {err && <p className="muted">{err}</p>}
      <p className="muted small">{MIC_NOTE[ui]}</p>
    </div>
  );
}
