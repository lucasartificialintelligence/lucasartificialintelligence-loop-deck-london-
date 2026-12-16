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
import type { Lesson } from "@/lib/types";

const CHOICES = [5, 15, 30];

export default function Playlist() {
  const [min, setMin] = useState(15);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  useEffect(() => {
    const m = Number(new URLSearchParams(location.search).get("min"));
    setMin(CHOICES.includes(m) ? m : 15);
  }, []);
  useEffect(() => {
    const weak = results(loadAttempts(), CORE_LESSONS).weakTags[0] ?? DIALECT_WATCH[loadSettings().flavour] ?? null;
    setLesson(playlist(min, dueNow(20), weak, ALL_LESSONS));
  }, [min]);
  return (
    <>
      <h1>Lista de {min} minutos</h1>
      <p className="note">Repaso de lo que toca, tu sonido más flojo y un poco de oído, cortado para que quepa en tu tiempo (aproximado).</p>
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
