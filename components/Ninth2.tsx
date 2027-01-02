"use client";
/**
 * The ninth set (1 Jan 2027): the A/B test lesson (#22) and the European Portuguese pilot (#25). The pilot uses its
 * own voice and ears (lib/pt-voice.ts). Loop Deck keeps no recordings of your voice.
 */
import "@/styles/feat-ninth.css";
import { useEffect, useRef, useState } from "react";
import { speak } from "@/lib/audio";
import { deviceId } from "@/lib/store";
import { usageOn } from "@/lib/usage";
import { honestCap } from "@/lib/score";
import { canRecognise } from "@/lib/listen";
import { abSide } from "@/lib/studio-ninth";
import { SayCheck } from "@/components/MakePlay";
import { AB_TESTS } from "@/content/ab-tests";
import { PT_UNITS } from "@/content/portuguese";
import { hearPt, ptVoice, speakPt } from "@/lib/pt-voice";

const beacon = (page: string) => {
  try {
    if (usageOn()) navigator.sendBeacon?.("/api/usage", JSON.stringify({ page }));
  } catch {
    /* nothing */
  }
};

export function AbLesson({ id }: { id: string }) {
  const t = AB_TESTS.find((x) => x.id === id)!;
  const c = t.course;
  const en = c === "es";
  const [side, setSide] = useState<"a" | "b" | null>(null);
  const [i, setI] = useState(0);
  const [left, setLeft] = useState(0);
  const [done, setDone] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => {
    const s = abSide(deviceId(), id);
    setSide(s);
    beacon(`/ab/${id}/${s}`);
    return () => ctl.current?.abort();
  }, [id]);
  const v = side ? t[side] : null;
  const line = t.lines[i]!;
  const model = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return speak(line.say, { lang: c, voice: "a", sex: "f", flavour: c === "es" ? "spain" : "neutral", rate: 0.9, signal: ctl.current.signal }).catch(() => {});
  };
  useEffect(() => {
    if (!v) return;
    if (v.modelFirst) void model();
    else setLeft(v.think);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, side]);
  useEffect(() => {
    if (left <= 0) return;
    const h = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(h);
  }, [left]);
  if (!v) return null;
  const next = () => {
    if (i + 1 < t.lines.length) setI(i + 1);
    else {
      setDone(true);
      beacon(`/ab/${id}/${side}/done`);
    }
  };
  if (done) return <p className="note">{en ? "Done! That's the whole lesson." : "¡Hecho! Esa es toda la lección."}</p>;
  return (
    <div className="card big-line">
      <p className="small muted">
        {i + 1} / {t.lines.length}
      </p>
      <p className="say-big">{line.cue}</p>
      {!v.modelFirst && left > 0 ? <p>{en ? `Have a go in your head… ${left}` : `Piénsalo… ${left}`}</p> : <p className="say-big">{line.say}</p>}
      <button className="btn ghost" onClick={() => void model()}>
        🔊 {en ? "Hear it" : "Escúchalo"}
      </button>
      <SayCheck key={line.say} target={line.say} lang={c} ui={en ? "en" : "es"} onScore={() => (v.modelFirst ? undefined : void model())} />
      <button className="btn" onClick={next}>
        {en ? "Next" : "Siguiente"} →
      </button>
    </div>
  );
}

export function PtPilotCourse({ units = PT_UNITS }: { units?: { id: string; title: string; lines: { pt: string; en: string; sounds: string }[] }[] } = {}) {
  const [u, setU] = useState(0);
  const [i, setI] = useState(0);
  const [kind, setKind] = useState<"pt-PT" | "pt-BR" | "none" | null>(null);
  const [res, setRes] = useState<{ n: number; heard: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [can, setCan] = useState(false);
  const ctl = useRef<AbortController | null>(null);
  useEffect(() => {
    const pick = () => setKind(ptVoice().kind);
    pick();
    setCan(canRecognise());
    if (typeof speechSynthesis !== "undefined") speechSynthesis.addEventListener?.("voiceschanged", pick);
    return () => {
      ctl.current?.abort();
      if (typeof speechSynthesis !== "undefined") speechSynthesis.removeEventListener?.("voiceschanged", pick);
    };
  }, []);
  const unit = units[u]!;
  const line = unit.lines[i]!;
  const fresh = () => {
    ctl.current?.abort();
    ctl.current = new AbortController();
    return ctl.current.signal;
  };
  const hear = () => void speakPt(line.pt, fresh());
  const check = async () => {
    setBusy(true);
    try {
      const r = await hearPt(line.pt, fresh());
      const n = honestCap(r.share * 100, r.share >= 0.7);
      setRes({ n, heard: r.heard });
      // 2 Jan 2027 (#29): missed lines come back on /portuguese/review; a clean one leaves the queue.
      try {
        const k = "loopdeck.pt.missed";
        const q = (JSON.parse(localStorage.getItem(k) || "[]") as string[]).filter((x) => x !== line.pt);
        localStorage.setItem(k, JSON.stringify(n < 60 ? [...q, line.pt].slice(-40) : q));
      } catch {
        /* not kept */
      }
    } catch {
      setRes({ n: 0, heard: "" });
    }
    setBusy(false);
  };
  const go = (ui: number, li: number) => (setU(ui), setI(li), setRes(null));
  return (
    <>
      {kind === "none" && <p className="note">This phone has no Portuguese voice, so you'll see the lines and the sounds-like guide but won't hear them. Adding a Portuguese voice in your phone's settings fixes that.</p>}
      {kind === "pt-BR" && <p className="note">This phone only has a Brazilian Portuguese voice. It's understandable, but Portugal sounds different: vowels are swallowed and many s's sound like «sh».</p>}
      <div className="chips">
        {units.map((x, k) => (
          <button key={x.id} className={`rp-chip small ${k === u ? "on" : ""}`} aria-pressed={k === u} onClick={() => go(k, 0)}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="card big-line" lang="pt-PT">
        <p className="small muted" lang="en">
          {i + 1} / {unit.lines.length} · {line.en}
        </p>
        <p className="say-big">{line.pt}</p>
        <p lang="en">
          Sounds like: <strong>{line.sounds}</strong>
        </p>
        <div className="row" lang="en">
          <button className="btn ghost" onClick={hear} disabled={kind === "none"}>
            🔊 Hear it
          </button>
          {can ? (
            <button className="btn" onClick={() => void check()} disabled={busy}>
              {busy ? "Listening…" : "🎙️ Say it"}
            </button>
          ) : (
            <span className="small muted">This browser can't listen, so say it out loud without a score.</span>
          )}
        </div>
        {res && (
          <p lang="en">
            {res.heard ? (
              <>
                Pronunciation, the phone's estimate: <strong>{res.n}%</strong> · heard «<span lang="pt-PT">{res.heard}</span>»
              </>
            ) : (
              "Nothing heard. Try a bit closer to the phone."
            )}
          </p>
        )}
      </div>
      <div className="row" lang="en">
        <button className="btn ghost" disabled={i === 0} onClick={() => go(u, i - 1)}>
          ← Back
        </button>
        <button className="btn" disabled={i >= unit.lines.length - 1} onClick={() => go(u, i + 1)}>
          Next →
        </button>
      </div>
    </>
  );
}
