/**
 * The language guard (28 Dec, Gemini's honourable mention: "a persistent language guard so the Spanish and English tracks
 * never blur together"). Every link a course hands a learner must open that same course: the header, the menu and the
 * voices follow the page's track (lib/track.ts), so a Spanish-course link that opens an English-course page is a bug.
 */
import { describe, expect, it } from "vitest";
import { COURSE_MAP } from "@/content/course-map";
import { spanishTrack } from "@/lib/track";
import { newsFor, newsHref } from "@/content/news";
import { demoData } from "@/lib/demo-report";

const trackOf = (href: string) => {
  const u = new URL(href, "https://x.test");
  return spanishTrack(u.pathname, u.searchParams.get("learn"), u.searchParams.get("c")) ? "es" : "en";
};

describe("language guard: a course's links stay in that course", () => {
  for (const course of ["es", "en"] as const) {
    it(`course map (${course})`, () => {
      const wrong = COURSE_MAP[course].flatMap((s) => s.cando.flatMap((d) => d.links.map((l) => l.href))).filter((h) => trackOf(h) !== course);
      expect(wrong).toEqual([]);
    });
    it(`what's new (${course})`, () => {
      const wrong = newsFor(course).flatMap((n) => n.items.map((x) => newsHref(x, course)).filter((h): h is string => !!h)).filter((h) => trackOf(h) !== course);
      expect(wrong).toEqual([]);
    });
  }
  it("the sample report keeps each course's own lessons", () => {
    for (const course of ["es", "en"] as const) for (const a of demoData(course).answers) expect(a.lessonId.startsWith("es"), a.lessonId).toBe(course === "es");
  });
});
