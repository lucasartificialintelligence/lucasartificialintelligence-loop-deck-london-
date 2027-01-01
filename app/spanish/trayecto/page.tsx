"use client";
/**
 * The commute session for the Spanish course (the owner, 17 Dec: "a real hands-free commute mode… built from your due
 * phrases"): your traps first, then sentences from hacks you've started, then the next ones, cut to the minutes you
 * have (about 25 s a sentence). Played by the Spanish player: earphones in, eyes free.
 */
import { useEffect, useState } from "react";
import SpanishPlayer from "@/components/SpanishPlayer";
import { esIndex, trapsFor } from "@/lib/traps";
import { ES_TIPS } from "@/content/spanish-tips";
import type { EsLesson, EsPrompt, EsSegment } from "@/lib/spanish";

const CHOICES = [2, 3, 5, 10, 20, 30];

function build(min: number): EsLesson {
  const want = Math.round((min * 60) / 25);
  const seen = new Set<string>();
  const out: EsSegment[] = [{ id: "i1", kind: "say", lang: "en", text: `Your ${min}-minute commute: the sentences you keep missing first, then more from your hacks. Earphones in, eyes on the road.` }];
  const add = (key: string, p: EsPrompt) => {
    if (seen.has(key) || out.length > want) return;
    seen.add(key);
    out.push({ ...p, id: key.replace(/[^a-z0-9]/gi, "").slice(0, 28) });
  };
  for (const t of trapsFor("es", 20)) if (t.es) add(t.key, t.es);
  let started: Set<string> = new Set();
  try {
    started = new Set((JSON.parse(localStorage.getItem("loopdeck.es.attempts") || "[]") as { lessonId: string }[]).map((a) => a.lessonId));
  } catch {
    /* private mode */
  }
  const tips = [...ES_TIPS.filter((l) => started.has(l.id)), ...ES_TIPS.filter((l) => !started.has(l.id))];
  for (const l of tips) for (const s of l.segments) if (s.kind === "prompt") add(`${l.id}:${s.id}`, s as EsPrompt);
  void esIndex;
  out.push({ id: "end", kind: "say", lang: "en", text: "That's your commute done. See you tomorrow." });
  return { id: `commute-${min}`, module: 0, title: `${min}-minute commute`, goal: "Your traps first, then your hacks.", minutes: min, segments: out };
}

export default function Trayecto() {
  const [min, setMin] = useState(20);
  const [lesson, setLesson] = useState<EsLesson | null>(null);
  // 1 Jan 2027 (review): 2, 3 or 5 minutes from Today, via ?min=.
  useEffect(() => {
    const m = Number(new URLSearchParams(location.search).get("min"));
    if (CHOICES.includes(m)) setMin(m);
  }, []);
  useEffect(() => setLesson(build(min)), [min]);
  return (
    <div lang="en">
      <header className="lhero" style={{ ["--c" as string]: "#38bdf8" }}>
        <a className="lhero-back" href="/spanish">
          ← Spanish
        </a>
        <div className="lhero-main">
          <span className="lhero-icon" aria-hidden="true">
            🎧
          </span>
          <div>
            <div className="lhero-kicker">
              <span>Hands-free</span>
              <span>{min} min</span>
            </div>
            <h1>Your commute session</h1>
            <p>Earphones in, no need to look: the sentences you keep missing first, then more from your hacks, cut to your journey.</p>
          </div>
        </div>
      </header>
      <div className="row" style={{ marginBottom: 12 }}>
        {CHOICES.map((m) => (
          <button key={m} className={`btn ${m === min ? "" : "ghost"}`} onClick={() => (setLesson(null), setMin(m))}>
            {m} min
          </button>
        ))}
      </div>
      {lesson && <SpanishPlayer key={lesson.id} lesson={lesson} />}
    </div>
  );
}
