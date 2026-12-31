/**
 * The course's lessons and their spoken lines, for server pages as well as client ones (31 Dec): moved here from
 * ProductExtras and TeacherExtras, which re-export them.
 */
import { COURSE_MAP } from "@/content/course-map";
import { enIndex, esIndex } from "@/lib/traps";

type C = "en" | "es";

export function courseLessons(course: C) {
  const seen = new Set<string>();
  return COURSE_MAP[course].flatMap((s) =>
    s.cando.flatMap((d) =>
      d.links
        .map((l) => ({ id: /^\/(lesson|spanish)\/([\w-]+)$/.exec(l.href.split("?")[0]!)?.[2], href: l.href, label: l.label }))
        .filter((x): x is { id: string; href: string; label: { en: string; es: string } } => !!x.id && !seen.has(x.id) && !!seen.add(x.id)),
    ),
  );
}

export function lessonLines(course: C, lessonId: string): string[] {
  const idx = course === "es" ? esIndex() : enIndex();
  const out: string[] = [];
  for (const [k, v] of idx as Map<string, { p: { answers: unknown[] } }>) {
    if (!k.startsWith(`${lessonId}:`)) continue;
    const a = v.p.answers[0] as { text?: string } | string | undefined;
    const t = typeof a === "string" ? a : a?.text;
    if (t) out.push(t);
  }
  return [...new Set(out)];
}
