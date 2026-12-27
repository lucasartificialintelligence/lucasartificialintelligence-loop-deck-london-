/**
 * Record these first (27 Dec, growth #11): the lines learners hear most, so real recordings replace the device voice
 * where it matters. A line ranks higher the earlier its lesson comes (everyone does the first lessons; fewer reach the
 * later ones) and the more lessons say the same words. The studio's /studio/record-first page records them.
 */
import { ALL_LESSONS } from "./lessons-list";
import { recordable } from "./validate";
import { ES_ALL } from "@/content/spanish";

export type RecLine = { course: "en" | "es"; lessonId: string; lessonTitle: string; segmentId: string; voice: "guide" | "a" | "b" | "local"; lang: "en" | "es"; text: string; uses: number; score: number };

function rank(xs: Omit<RecLine, "uses" | "score">[], order: Map<string, number>, n: number): RecLine[] {
  const total = Math.max(1, order.size);
  const count = new Map<string, number>();
  for (const x of xs) count.set(`${x.lang}|${x.text.toLowerCase()}`, (count.get(`${x.lang}|${x.text.toLowerCase()}`) ?? 0) + 1);
  return xs
    .map((x) => {
      const uses = count.get(`${x.lang}|${x.text.toLowerCase()}`) ?? 1;
      const early = 1 - (order.get(x.lessonId) ?? total) / total;
      return { ...x, uses, score: Math.round((early * 10 + Math.min(uses, 5) * 2) * 10) / 10 };
    })
    .sort((a, b) => b.score - a.score || a.text.localeCompare(b.text))
    .slice(0, n);
}

/** The top n lines for a course, most-heard first. */
export function recordFirst(course: "en" | "es", n = 100): RecLine[] {
  if (course === "en") {
    const order = new Map(ALL_LESSONS.map((l, i) => [l.id, i]));
    const xs = ALL_LESSONS.flatMap((l) =>
      recordable(l)
        .filter((r) => ["guide", "a", "b", "local"].includes(r.voice) && r.text.trim().length > 1)
        .map((r) => ({ course: "en" as const, lessonId: l.id, lessonTitle: (l as { titleEs?: string }).titleEs ?? l.title, segmentId: r.id, voice: r.voice as RecLine["voice"], lang: (r.lang === "es" ? "es" : "en") as "en" | "es", text: r.text })),
    );
    return rank(xs, order, n);
  }
  const order = new Map(ES_ALL.map((l, i) => [l.id, i]));
  const xs = ES_ALL.flatMap((l) =>
    l.segments.map((s) =>
      s.kind === "say"
        ? { course: "es" as const, lessonId: l.id, lessonTitle: l.title, segmentId: s.id, voice: (s.lang === "es" ? "a" : "guide") as RecLine["voice"], lang: s.lang, text: s.text }
        : { course: "es" as const, lessonId: l.id, lessonTitle: l.title, segmentId: s.id, voice: "a" as const, lang: "es" as const, text: s.answers[0]! },
    ),
  );
  return rank(xs, order, n);
}
