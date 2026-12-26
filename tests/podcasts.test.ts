import { allCss } from "./css-all";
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

describe("podcast studio and tidier player (19 Dec)", () => {
  it("drawn studio tied to the speaker; mode badge; one toggle row; hot seat right under the transcript; 2x2 phrases on phones", () => {
    const p = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(p).toContain("<PodcastStudio speakers={Object.keys(e.speakers)} active={l.speaker} playing={playing} />");
    expect(p).toContain("{file ? t.studio : t.device}");
    expect(p).not.toContain("t.voices");
    expect(p.indexOf('pod-hot ${')).toBeGreaterThan(p.indexOf('className="pod-lines"'));
    expect(p.indexOf('pod-hot ${')).toBeLessThan(p.indexOf('className="pod-checks card"'));
    const st = readFileSync("components/PodcastStudio.tsx", "utf8");
    expect(st).toContain("onVoice(");
    expect(st).not.toMatch(/<image|\.jpg|\.png|\.webp/i);
    for (const e of EPISODES) for (const n of Object.keys(e.speakers)) expect(st, n).toContain(`${n}: {`);
    const css = allCss();
    expect(css).toContain(".pod-phrases { grid-template-columns: repeat(2, minmax(0, 1fr)); }");
    expect(css).toContain(".pod-toggles { display: flex; flex-wrap: nowrap;");
  });
});

describe("each question points at the line that answers it (19 Dec)", () => {
  it("evidence is a real line's start and its exact words; the player plays from it; the score stays on the device", async () => {
    const { EPISODES: eps, lineAt: at } = await import("../lib/podcasts");
    for (const e of eps)
      for (const c of e.checks) {
        const l = e.transcript[at(e, c.evidence_seconds)]!;
        expect(l.start, `${e.episode_id}: ${c.q}`).toBe(c.evidence_seconds);
        expect(l.text).toBe(c.evidence_quote);
      }
    const p = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(p).toContain("playFrom(lineAt(e, c.evidence_seconds))");
    expect(p).toContain('markDone(e.episode_id, "quiz"');
    expect(readFileSync("components/PodcastList.tsx", "utf8")).toContain("prog[e.episode_id]!.quiz");
  });
});

describe("Gemini review fixes (19 Dec)", () => {
  it("each course's own voices; speed restarts from setSpeed (no effect); no questions = no score; hot seat lights up after listening", () => {
    const p = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(p).toContain('const flavour = e.lang === "es" ? "spain" : "neutral";');
    expect(p).not.toContain('flavour: "spain"');
    expect(p).not.toMatch(/\}, \[rate\]\);/);
    expect(p).toContain("rateRef.current = r;");
    expect(p).toContain("e.checks.length > 0 && Object.keys(next).length === e.checks.length");
    expect(p).toContain('done?.listened && !hot ? "ready" : ""');
    expect(p).toContain("open[k.phrase]");
  });
});
