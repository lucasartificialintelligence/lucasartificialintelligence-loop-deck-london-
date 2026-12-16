"use client";
/**
 * The weekly and monthly tests (lib/periodic.ts), built on this phone from the learner's own lessons and recall, then
 * played like any lesson. /test/week and /test/month.
 */
import { use, useEffect, useState } from "react";
import Player from "@/components/Player";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { loadAttempts } from "@/lib/store";
import { dueNow } from "@/lib/recall";
import { history, monthlyTest, weeklyTest } from "@/lib/periodic";
import type { Lesson } from "@/lib/types";

export default function TestPage({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = use(params);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [past, setPast] = useState<{ id: string; score: number }[]>([]);
  useEffect(() => {
    const all = loadAttempts();
    setLesson(kind === "month" ? monthlyTest(all, ALL_LESSONS) : weeklyTest(all, ALL_LESSONS, dueNow(3).map((d) => d.prompt)));
    setPast(history(all, kind === "month" ? "mo" : "wk"));
  }, [kind]);
  if (!lesson) return <p className="note">Preparando tu prueba…</p>;
  return (
    <>
      <p className="note">
        {kind === "month" ? "Prueba del mes" : "Prueba de la semana"} · {lesson.minutes} min
      </p>
      <h1>{lesson.titleEs}</h1>
      <p className="note">{lesson.goalEs}</p>
      {past.length > 0 && <p className="note">Anteriores: {past.slice(-4).map((p) => `${p.score}%`).join(" → ")}</p>}
      <Player lesson={lesson} stems={{}} />
    </>
  );
}
