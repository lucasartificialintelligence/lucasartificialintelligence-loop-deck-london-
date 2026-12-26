import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { levelOf, spanLabel, aboveLevel } from "../lib/activity-level";
import { LEVEL_MAP } from "../content/level-map";
import { READINGS } from "../content/readings";
import { EPISODES } from "../lib/podcasts";
import sitemap from "../app/sitemap";

describe("every activity shows its level (19 Dec)", () => {
  it("the generated map still matches the readings and podcasts", () => {
    for (const r of READINGS) expect(LEVEL_MAP[`/leer/${r.id}`], r.id).toBe(r.level);
    for (const e of EPISODES) expect(LEVEL_MAP[`/podcasts/${e.episode_id}`], e.episode_id).toBeTruthy();
  });
  it("labs are advanced, sounds beginner, podcasts and the street their own CEFR", () => {
    expect(spanLabel(levelOf("/hotseat?c=es")!, "en")).toBe("⭐ Advanced · C1–C2");
    expect(spanLabel(levelOf("/sounds/es/1")!, "en")).toBe("🌱 Beginner · A1–A2");
    expect(spanLabel(levelOf("/podcasts/es_pod_001_finanzas")!, "en")).toBe("📚 Intermediate · B1–B2");
    expect(spanLabel(levelOf("/podcasts/en_pod_003_family")!, "es")).toBe("🌱📚 Principiante–Intermedio · A2–B1");
    expect(spanLabel(levelOf("/aeropuerto?c=es")!, "en")).toBe("🌱📚 Beginner–Intermediate · A2–B1");
    expect(spanLabel(levelOf("/lesson/lab-schwa")!, "en")).toBe("🌈 All levels");
  });
  it("a scene's call, dictation, map and summary share its lesson's level", () => {
    const l = levelOf("/spanish/esh40")!;
    for (const p of ["/llamada/esh40", "/dictado/esh40", "/mapa/esh40", "/resumen/esh40"]) expect(levelOf(p), p).toEqual(l);
  });
  it("every lesson, scene, call, dictation, sound session, reading and lab in the sitemap has a level", async () => {
    const urls = (await sitemap()).map((u) => new URL(u.url).pathname);
    const acts = urls.filter((u) => /^\/(lesson|spanish|llamada|dictado|mapa|resumen|leer|sounds|alphabet|podcasts|hotseat|briefing|pivot|ladder|repair|interrupt|tone|blind|radar|audit|dialects|sesenta|calle|aeropuerto)\/./.test(u) || /^\/(hotseat|sesenta|calle|aeropuerto|briefing|pivot|ladder|repair|interrupt|tone|blind|radar|audit|dialects)$/.test(u));
    const missing = acts.filter((u) => !levelOf(u));
    expect(missing).toEqual([]);
    expect(acts.length).toBeGreaterThan(300);
  });
  it("'above your level' only when the activity starts higher than yours", () => {
    expect(aboveLevel(levelOf("/hotseat")!, "beginner")).toBe(true);
    expect(aboveLevel(levelOf("/hotseat")!, "advanced")).toBe(false);
    expect(aboveLevel(levelOf("/aeropuerto")!, "beginner")).toBe(false);
    expect(aboveLevel(levelOf("/lesson/lab-th")!, "beginner")).toBe(false);
    expect(readFileSync("components/WhereAmI.tsx", "utf8")).toContain("Above your level");
  });
  it("26 Dec (#9): every Classroom lesson, film, chapter and storybook badge says exactly what its card says", async () => {
    const { generated } = await import("../scripts/gen-level-map");
    const { levelOf } = await import("../lib/activity-level");
    for (const [path, v] of Object.entries(generated())) {
      expect(LEVEL_MAP[path], path).toBe(v);
      expect(levelOf(path)?.cefr, path).toBe(v.split(":")[1]);
    }
    expect(levelOf("/advanced")?.cefr).toBe("C1–C2");
    expect(levelOf("/advanced?c=es")?.cefr).toBe("C1–C2");
  });
});
