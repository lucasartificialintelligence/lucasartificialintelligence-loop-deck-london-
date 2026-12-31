"use client";
/** Pick a lesson, then run it as slides (#16) or as an audio-only, keyboard-only lesson (#14). */
import { useMemo, useState } from "react";
import { courseLessons, lessonLines } from "@/lib/course-lines";
import { AudioLesson, Slides } from "@/components/More4";

export default function LessonPick({ course, mode, start }: { course: "en" | "es"; mode: "slides" | "audio"; start?: string }) {
  const en = course === "es";
  const lessons = useMemo(() => courseLessons(course).filter((l) => lessonLines(course, l.id).length), [course]);
  const [id, setId] = useState(start && lessons.some((l) => l.id === start) ? start : lessons[0]?.id);
  const l = lessons.find((x) => x.id === id);
  const lines = useMemo(() => (id ? lessonLines(course, id) : []), [course, id]);
  return (
    <>
      <label className="noprint">
        {en ? "Lesson" : "Lección"}{" "}
        <select value={id} onChange={(e) => setId(e.target.value)}>
          {lessons.map((x) => (
            <option key={x.id} value={x.id}>
              {x.label[en ? "en" : "es"]}
            </option>
          ))}
        </select>
      </label>
      {l && (mode === "slides" ? <Slides key={id} course={course} lines={lines} title={l.label[en ? "en" : "es"]} /> : <AudioLesson key={id} course={course} lines={lines} title={l.label[en ? "en" : "es"]} />)}
    </>
  );
}
