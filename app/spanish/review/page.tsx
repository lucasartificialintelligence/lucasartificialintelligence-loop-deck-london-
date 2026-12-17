"use client";
/** The 2-minute warm-up: your trouble phrases (lib/trouble.ts) as one short lesson, said again until they stick. */
import { useEffect, useState } from "react";
import SpanishPlayer from "@/components/SpanishPlayer";
import { ES_ALL } from "@/content/spanish";
import { loadTrouble, troubleFor } from "@/lib/trouble";
import type { EsLesson, EsPrompt } from "@/lib/spanish";

export default function Review() {
  const [lesson, setLesson] = useState<EsLesson | null>(null);
  useEffect(() => {
    const ps: EsPrompt[] = [];
    for (const t of troubleFor(loadTrouble(), "es", 12)) {
      if (t.kind !== "phrase") continue;
      const p = ES_ALL.find((l) => l.id === t.lessonId)?.segments.find((s): s is EsPrompt => s.kind === "prompt" && s.id === t.promptId);
      if (p) ps.push({ ...p, id: `${t.lessonId}-${p.id}`.slice(0, 30) });
    }
    setLesson({
      id: "review",
      module: 0,
      title: "Warm-up: your trouble phrases",
      goal: "The phrases you found hardest, once more.",
      minutes: 2,
      segments: ps.length
        ? [{ id: "s01", kind: "say", lang: "en", text: "A quick warm-up: the phrases you found hardest. Take your time." }, ...ps.slice(0, 6)]
        : [{ id: "s01", kind: "say", lang: "en", text: "Nothing to warm up yet: your trouble phrases will collect here as you practise." }],
    });
  }, []);
  return (
    <div lang="en">
      <p className="note">
        <a href="/spanish">← Spanish</a>
      </p>
      <h1>Warm-up: your trouble phrases</h1>
      {lesson && <SpanishPlayer lesson={lesson} />}
    </div>
  );
}
