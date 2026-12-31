/** The coverage map's numbers (31 Dec, the sixth set #13): pure, so it's tested and the studio page is static. */
import { COURSE_MAP } from "@/content/course-map";
import { lessonLines } from "@/lib/course-lines";

export function coverage(course: "en" | "es") {
  return COURSE_MAP[course].flatMap((s) =>
    s.cando.map((d) => {
      const ids = d.links.map((l) => /^\/(lesson|spanish)\/([\w-]+)/.exec(l.href)?.[2]).filter((x): x is string => !!x);
      const lines = new Set(ids.flatMap((id) => lessonLines(course, id))).size;
      return { stage: s.id, id: d.id, goal: d.goal.en, links: d.links.length, lines, thin: d.links.length < 2 || lines < 6 };
    }),
  );
}
