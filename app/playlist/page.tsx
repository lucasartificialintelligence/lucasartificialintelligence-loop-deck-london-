"use client";
/** A playlist cut to the minutes you have: what's due in recall, your weakest habit, and a little ear work. */
import { useEffect, useState } from "react";
import Player from "@/components/Player";
import { ALL_LESSONS, CORE_LESSONS } from "@/lib/lessons-list";
import { loadAttempts, loadSettings } from "@/lib/store";
import { dueNow } from "@/lib/recall";
import { results } from "@/lib/results";
import { DIALECT_WATCH } from "@/lib/smart-coach";
import { playlist } from "@/lib/growth";
import { trapsFor } from "@/lib/traps";
import type { Lesson } from "@/lib/types";

const CHOICES = [2, 3, 5, 15, 20, 30];

export default function Playlist() {
  const [min, setMin] = useState(20);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  useEffect(() => {
    const m = Number(new URLSearchParams(location.search).get("min"));
    setMin(CHOICES.includes(m) ? m : 20);
  }, []);
  useEffect(() => {
    const weak = results(loadAttempts(), CORE_LESSONS).weakTags[0] ?? DIALECT_WATCH[loadSettings().flavour] ?? null;
    // Your traps first (17 Dec: the commute session built from your own mistakes), then what's due for review.
    const traps = trapsFor("en", 20).flatMap((t) => (t.en ? [{ lessonId: t.lessonId, prompt: t.en }] : []));
    setLesson(playlist(min, [...traps, ...dueNow(20)], weak, ALL_LESSONS));
  }, [min]);
  return (
    <>
      <h1>🎧 Tu trayecto: {min} minutos</h1>
      <p className="note">Manos libres, con cascos: primero las frases que más te cuestan, luego lo que toca repasar, tu sonido más flojo y un poco de oído, cortado a tu tiempo (aproximado).</p>
      <div className="row">
        {CHOICES.map((m) => (
          <button key={m} className={`btn ${m === min ? "" : "ghost"}`} onClick={() => (setLesson(null), setMin(m))}>
            {m} min
          </button>
        ))}
      </div>
      {lesson && <Player key={lesson.id} lesson={lesson} stems={{}} />}
    </>
  );
}
