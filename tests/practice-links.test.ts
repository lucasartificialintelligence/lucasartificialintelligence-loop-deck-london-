import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { PRACTICE } from "../content/practice-links";
import { FILMS } from "../content/films";
import { SONGS } from "../content/karaoke";
import { LESSONS as CLASSES } from "../content/classroom";

const hackIds = new Set([...readFileSync("content/spanish-tips.ts", "utf8").matchAll(/id: "(esh\d+)"/g)].map((m) => m[1]!).concat([...readFileSync("content/english-tips.ts", "utf8").matchAll(/T\((\d+),/g)].map((m) => `enh${m[1]}`)));
const episodes = readdirSync("content/podcasts").map((f) => JSON.parse(readFileSync(`content/podcasts/${f}`, "utf8")) as { episode_id: string; transcript: { text: string }[] });
const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9ñ' ]/g, " ").replace(/\s+/g, " ").trim();

describe("Practise what you heard (20 Dec)", () => {
  it("every podcast, film and song has links", () => {
    for (const id of [...episodes.map((e) => e.episode_id), ...FILMS.map((f) => f.id), ...SONGS.map((s) => s.id)]) expect(PRACTICE[id]?.length ?? 0, id).toBeGreaterThanOrEqual(2);
  });
  it("every link goes somewhere real, in the same course", () => {
    for (const [id, links] of Object.entries(PRACTICE))
      for (const l of links) {
        const hack = l.href.match(/^\/lesson\/((?:esh|enh)\d+)$/)?.[1];
        const cls = l.href.match(/^\/classroom\/([a-z_]+)$/)?.[1];
        if (hack) {
          expect(hackIds.has(hack), `${id} → ${hack}`).toBe(true);
          expect(hack.startsWith(id.startsWith("es_") ? "esh" : "enh"), `${id} → ${hack} is the other course`).toBe(true);
        } else if (cls) expect(CLASSES.some((c) => c.id === cls), cls).toBe(true);
        else expect(l.href).toMatch(/^\/direcciones(\?c=es)?$/);
      }
  });
  it("every line quoted in a link is really in the episode, film or song", () => {
    const source = (id: string) =>
      plain(
        episodes.find((e) => e.episode_id === id)?.transcript.map((l) => l.text).join(" ") ??
          (FILMS.find((f) => f.id === id) ? JSON.stringify(FILMS.find((f) => f.id === id)) : JSON.stringify(SONGS.find((s) => s.id === id))),
      );
    for (const [id, links] of Object.entries(PRACTICE))
      for (const l of links) for (const q of l.why.match(/«([^»]+)»/g) ?? []) expect(source(id), `${id}: ${q}`).toContain(plain(q.replace(/[«»…]/g, "")));
  });
});
