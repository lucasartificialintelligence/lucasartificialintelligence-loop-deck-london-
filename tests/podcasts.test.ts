import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { EPISODES, episodes, episode, lineAt, skipTo } from "../lib/podcasts";

describe("podcasts (19 Dec)", () => {
  it("every episode file is loaded, with the spec's fields", () => {
    const files = readdirSync("content/podcasts").filter((f) => f.endsWith(".json"));
    expect(EPISODES.length).toBe(files.length);
    for (const e of EPISODES) {
      for (const k of ["episode_id", "lang", "audience", "topic", "title", "level", "duration_seconds", "audio_url", "summary", "key_phrases", "transcript", "hot_seat_prompts"]) expect(e, `${e.episode_id}.${k}`).toHaveProperty(k);
      expect(["consumer", "school_safe"]).toContain(e.audience);
      expect(e.key_phrases.length).toBeGreaterThanOrEqual(4);
      expect(e.hot_seat_prompts.length).toBe(3);
      for (const p of e.hot_seat_prompts) expect(p.prompt && p.model, e.episode_id).toBeTruthy();
      for (const l of e.transcript) {
        expect(Object.keys(e.speakers), e.episode_id).toContain(l.speaker);
        expect(l.end).toBeGreaterThan(l.start);
      }
      for (let n = 1; n < e.transcript.length; n++) expect(e.transcript[n]!.start).toBeGreaterThanOrEqual(e.transcript[n - 1]!.end);
      expect(e.duration_seconds).toBeGreaterThanOrEqual(e.transcript.at(-1)!.end);
      for (const c of e.checks) expect(c.a).toBeLessThan(c.o.length);
    }
  });
  it("the same three for both courses: money, roles, family; family is the school-safe one", () => {
    for (const c of ["es", "en"] as const) {
      expect(episodes(c).map((e) => e.topic).sort()).toEqual(["Managing Finances", "Raising Families", "Relationship Roles"]);
      expect(episodes(c, { school: true }).map((e) => e.topic)).toEqual(["Raising Families"]);
    }
    expect(episode("es_pod_001_finanzas")?.audience).toBe("consumer");
    expect(episode("nope")).toBeNull();
  });
  it("follows along by time, and skips 15 seconds", () => {
    const e = episode("es_pod_001_finanzas")!;
    expect(lineAt(e, 0)).toBe(0);
    expect(lineAt(e, e.transcript[5]!.start + 0.5)).toBe(5);
    expect(skipTo(e, 0, -15)).toBe(0);
    expect(e.transcript[skipTo(e, 0, 15)]!.start).toBeLessThanOrEqual(15.05);
    expect(skipTo(e, e.transcript.length - 1, 15)).toBe(e.transcript.length - 1);
  });
  it("no server, no listener audio; reuses the hot seat; class only gets school-safe episodes", () => {
    const files = ["lib/podcasts.ts", "components/PodcastPlayer.tsx", "components/PodcastList.tsx", "app/podcasts/page.tsx", "app/podcasts/[id]/page.tsx"].map((f) => readFileSync(f, "utf8")).join("\n");
    expect(files).not.toMatch(/fetch\(|MediaRecorder|getUserMedia|supabase/i);
    const player = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(player).toContain('import HotSeat from "./HotSeat"');
    expect(player).toContain("prompts={e.hot_seat_prompts}");
    expect(readFileSync("app/podcasts/[id]/page.tsx", "utf8")).toContain('e.audience !== "school_safe"');
    expect(readFileSync("app/tutor/page.tsx", "utf8")).toContain("/podcasts?school=1");
  });
  it("written for both courses, nothing borrowed: no real podcast names, no flat white", () => {
    const all = JSON.stringify(EPISODES);
    expect(all).not.toMatch(/flat white|Duolingo|Michel Thomas|Coffee Break|Notes in Spanish/i);
  });
});
