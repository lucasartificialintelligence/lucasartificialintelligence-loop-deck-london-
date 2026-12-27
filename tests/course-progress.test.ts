import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { courseHrefs, courseProgress, newBadges, PASS } from "@/lib/course-progress";
import { COURSE_MAP } from "@/content/course-map";
import { courseOf } from "@/lib/stars";
import { idRows } from "../scripts/gen-ids";

describe("finishing the course (27 Dec): one clear rule", () => {
  it("80% of a stage's activities earns its badge; all 5 badges earn the trophy", () => {
    expect(PASS).toBe(0.8);
    for (const c of ["en", "es"] as const) {
      const none = courseProgress(c, new Set());
      expect(none).toMatchObject({ pct: 0, badges: 0, trophy: false });
      expect(none.stages).toHaveLength(5);
      expect(none.total).toBe(courseHrefs(c).length);
      const first = COURSE_MAP[c][0]!;
      const hs = [...new Set(first.cando.flatMap((d) => d.links.map((l) => l.href)))];
      const need = Math.ceil(hs.length * 0.8);
      const almost = courseProgress(c, new Set(hs.slice(0, need - 1)));
      expect(almost.stages[0]).toMatchObject({ complete: false, left: 1 });
      const enough = courseProgress(c, new Set(hs.slice(0, need)));
      expect(enough.stages[0]!.complete).toBe(true);
      expect(enough.next?.id).toBe(COURSE_MAP[c][1]!.id);
      const all = courseProgress(c, new Set(courseHrefs(c)));
      expect(all).toMatchObject({ pct: 100, badges: 5, trophy: true, next: null });
      expect(newBadges(all, {})).toContain(`${c}:trophy`);
    }
  });
  it("a badge once earned is never taken away", () => {
    const p = courseProgress("es", new Set(), { "es:a1": "2027-01-01T00:00:00Z" });
    expect(p.stages[0]!.complete).toBe(true);
    expect(newBadges(p, { "es:a1": "x" })).toEqual([]);
  });
  it("the rule is said on both course homes, the course map and the library", () => {
    for (const f of ["app/page.tsx", "app/spanish/page.tsx", "app/map/page.tsx", "app/stars/page.tsx"]) expect(readFileSync(f, "utf8")).toMatch(/<CourseGoal course=/);
  });
  it("stars count for the right course: every Spanish id starts with es, no English one does", () => {
    for (const r of idRows()) expect(courseOf(r.id), r.id).toBe(r.course);
  });
});
