/**
 * A sample level report for people deciding whether to try Loop Deck (28 Dec, the owner's list: "show prospective users
 * what they will receive"). An invented learner after three weeks: always labelled as a sample on the page, never saved,
 * never mixed with anyone's own data.
 */
import { COURSE_MAP } from "@/content/course-map";
import { enIndex, esIndex } from "@/lib/traps";
import type { Answer, Confidence } from "@/lib/report-extras";

const lessonIdOf = (href: string) => /^\/(lesson|spanish)\/([\w-]+)$/.exec(href.split("?")[0]!)?.[2] ?? null;

export function demoData(course: "en" | "es", now = Date.now()) {
  const stages = COURSE_MAP[course];
  const hrefs = (i: number) => [...new Set(stages[i]!.cando.flatMap((d) => d.links.map((l) => l.href)))];
  const a1 = hrefs(0);
  // Lessons first in A2, so the sample has A2 scores to show.
  const a2 = hrefs(1).sort((x, y) => Number(!lessonIdOf(x)) - Number(!lessonIdOf(y)));
  // The whole of A1 but two, and a third of A2.
  const done = new Set([...a1.slice(0, a1.length - 2), ...a2.slice(0, Math.ceil(a2.length / 3))]);
  const earned: Record<string, string> = { [`${course}:${stages[0]!.id}`]: new Date(now - 9 * 86_400_000).toISOString() };
  const idx = course === "es" ? esIndex() : enIndex();
  const day = (n: number, h = 0) => new Date(now - n * 86_400_000 + h * 3_600_000).toISOString();
  const answers: Answer[] = [];
  let k = 0;
  for (const href of [...done]) {
    const id = lessonIdOf(href);
    if (!id) continue;
    const keys = [...idx.keys()].filter((x) => x.startsWith(`${id}:`)).slice(0, 4);
    keys.forEach((key, j) => {
      // First try three weeks ago, better on the second go; one lesson stays under target.
      const weak = k === 1;
      answers.push({ key, lessonId: id, score: weak ? 55 + j * 3 : 58 + j * 4, at: day(20 - k, j) });
      answers.push({ key, lessonId: id, score: weak ? 62 + j * 2 : 84 + j * 3, at: day(6 - Math.min(k, 5), j) });
    });
    k++;
  }
  answers.sort((a, b) => a.at.localeCompare(b.at));
  const scores = new Map<string, number[]>();
  for (const a of answers) (scores.get(a.lessonId) ?? scores.set(a.lessonId, []).get(a.lessonId)!).push(a.score);
  const conf: Confidence[] = [
    { at: day(20), n: 2 },
    { at: day(13), n: 3 },
    { at: day(6), n: 4 },
  ];
  return { done, earned, answers, scores, conf, lastAt: answers[answers.length - 1]?.at ?? null };
}
