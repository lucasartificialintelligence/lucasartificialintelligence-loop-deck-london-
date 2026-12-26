import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { FILMS } from "../content/films";
import { SEX_OF } from "../lib/cast";

describe("every character's voice matches who they are (26 Dec, #18)", () => {
  it("every film character has a sex, and it matches the cast list", () => {
    for (const f of FILMS)
      for (const who of ["local", "visitor"] as const) {
        const c = f.cast[who];
        expect(c.sex, `${f.id} ${c.name}`).toMatch(/^[fm]$/);
        expect(SEX_OF[c.name], c.name).toBe(c.sex);
      }
  });
  it("every podcast speaker has a sex", () => {
    for (const file of readdirSync("content/podcasts")) {
      const e = JSON.parse(readFileSync(`content/podcasts/${file}`, "utf8")) as { speakers: Record<string, string> };
      for (const n of Object.keys(e.speakers)) expect(SEX_OF[n], `${file}: ${n}`).toMatch(/^[fm]$/);
    }
  });
  it("films, podcasts, storybooks and read-along never speak without a set voice (the dog's bark aside)", () => {
    for (const comp of ["FilmPlayer", "PodcastPlayer", "StoryBook", "ReadAlong", "Classroom", "AdvIntro"]) {
      const src = readFileSync(`components/${comp}.tsx`, "utf8");
      const calls = src.split("speak(").slice(1).map((c) => c.slice(0, 260)).filter((c) => !c.includes("b.bark"));
      for (const c of calls) expect(/sex:/.test(c), `${comp}: speak(${c.slice(0, 60)}`).toBe(true);
    }
  });
});
