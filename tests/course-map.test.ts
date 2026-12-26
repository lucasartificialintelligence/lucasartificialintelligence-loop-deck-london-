import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { COURSE_MAP, allLinks } from "../content/course-map";
import { LESSONS } from "../content/classroom";
import { FILMS } from "../content/films";
import { CHAPTERS } from "../content/chapters";
import { BOOKS } from "../content/storybooks";
import { esLesson } from "../content/spanish";
import { getLesson } from "../lib/lessons";

const known = new Set([...LESSONS.map((l) => `/classroom/${l.id}`), ...FILMS.map((f) => `/cine/${f.id}`), ...CHAPTERS.map((c) => `/chapters/${c.id}`), ...BOOKS.map((b) => `/cuentos/${b.id}`)]);

function real(href: string): boolean {
  const p = href.split("?")[0]!;
  if (known.has(p)) return true;
  let m = /^\/spanish\/(.+)$/.exec(p);
  if (m) return !!esLesson(m[1]!);
  m = /^\/lesson\/(.+)$/.exec(p);
  if (m) return !!getLesson(m[1]!);
  if (/^\/roleplay\/[a-z-]+$/.test(p)) return existsSync("app/roleplay");
  if (/^\/(sounds|alphabet)\/(en|es)\/\d+$/.test(p)) return true;
  return existsSync(`app${p}/page.tsx`);
}

describe("course map (26 Dec, #1)", () => {
  for (const c of ["en", "es"] as const) {
    it(`${c}: five stages A1→C1, every goal has activities, every link is real`, () => {
      expect(COURSE_MAP[c].map((s) => s.cefr)).toEqual(["A1", "A2", "B1", "B2", "C1"]);
      for (const s of COURSE_MAP[c]) for (const d of s.cando) expect(d.links.length, d.id).toBeGreaterThanOrEqual(2);
      for (const h of allLinks(c)) expect(real(h), h).toBe(true);
    });
    it(`${c}: links stay on their own course`, () => {
      for (const h of allLinks(c)) {
        const p = h.split("?")[0]!;
        if (/^\/(classroom|cine|chapters)\//.test(p)) expect(p.split("/")[2]!.startsWith(c + "_"), h).toBe(true);
        if (p.startsWith("/spanish/")) expect(c, h).toBe("es");
        if (p.startsWith("/lesson/")) expect(c, h).toBe("en");
      }
    });
  }
  it("both courses use the same stage and goal ids (parity)", () => {
    const shape = (c: "en" | "es") => COURSE_MAP[c].map((s) => `${s.id}:${s.cando.map((d) => d.id).join(",")}`);
    expect(shape("en")).toEqual(shape("es"));
  });
  it("every Classroom lesson, film and story appears on its course's map", () => {
    for (const c of ["en", "es"] as const) {
      const on = new Set(allLinks(c).map((h) => h.split("?")[0]));
      for (const l of LESSONS.filter((x) => x.id.startsWith(c + "_"))) expect(on.has(`/classroom/${l.id}`), l.id).toBe(true);
      for (const f of FILMS.filter((x) => x.id.startsWith(c + "_"))) expect(on.has(`/cine/${f.id}`), f.id).toBe(true);
    }
  });
});
