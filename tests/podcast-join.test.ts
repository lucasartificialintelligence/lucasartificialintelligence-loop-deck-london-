import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { JOIN, REACT, catchable, heardNow } from "../content/podcast-join";
import { EPISODES } from "../lib/podcasts";

describe("join the podcast (20 Dec)", () => {
  it("every episode has a side to take and two questions from its own hosts, mid-episode", () => {
    for (const e of EPISODES) {
      const j = JOIN[e.episode_id];
      expect(j, e.episode_id).toBeTruthy();
      expect(j!.side.options.length).toBe(2);
      expect(j!.side.prompt).toBeGreaterThanOrEqual(0);
      expect(j!.side.prompt).toBeLessThan(e.hot_seat_prompts.length);
      expect(j!.asks.length).toBe(2);
      for (const a of j!.asks) {
        expect(Object.keys(e.speakers), a.q).toContain(a.by);
        expect(a.after, a.q).toBeGreaterThan(0);
        expect(a.after, a.q).toBeLessThan(e.transcript.length - 1);
        expect(a.tr && a.model, a.q).toBeTruthy();
      }
    }
  });
  it("the side leads to the matching topic", () => {
    expect(EPISODES.find((e) => e.episode_id === "es_pod_001_finanzas")!.hot_seat_prompts[JOIN.es_pod_001_finanzas!.side.prompt]!.prompt).toMatch(/Half each/);
    expect(EPISODES.find((e) => e.episode_id === "es_pod_003_familia")!.hot_seat_prompts[JOIN.es_pod_003_familia!.side.prompt]!.prompt).toMatch(/screens/);
  });
  it("phrase catcher: at least three of the four phrases can be caught in each episode, in the form said; not on a line without it", () => {
    for (const e of EPISODES) expect(e.key_phrases.slice(0, 4).filter((k) => catchable(e.transcript, k.phrase)).length, e.episode_id).toBeGreaterThanOrEqual(3);
    const roles = EPISODES.find((x) => x.episode_id === "es_pod_002_roles")!;
    expect(heardNow(roles.transcript, 3, "echar una mano")).toBe(true); // said as «echaba una mano»
    expect(heardNow(roles.transcript, 4, "la carga mental")).toBe(true); // «la famosa carga mental»
    expect(heardNow(roles.transcript, 7, "repartir")).toBe(true); // «nos repartimos»
    const en = EPISODES.find((x) => x.episode_id === "en_pod_002_roles")!;
    expect(heardNow(en.transcript, 10, "to keep score")).toBe(true); // «not keeping score»
    const e = EPISODES.find((x) => x.episode_id === "es_pod_001_finanzas")!;
    expect(heardNow(e.transcript, 1, "a medias")).toBe(true);
    expect(heardNow(e.transcript, 9, "a medias")).toBe(false);
    expect(heardNow(e.transcript, 5, "EN PROPORCION a lo que gana cada uno")).toBe(true);
  });
  it("the player: modes, turns with the wave line, nothing recorded or sent; the hot seat has a 20-second take", () => {
    const p = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(p).toContain("<MicWave");
    expect(p).toContain("askMe(ask");
    expect(p).toContain("myLine(l.text");
    expect(p).not.toMatch(/fetch\(|MediaRecorder|keepAudio: true/);
    const h = readFileSync("components/HotSeat.tsx", "utf8");
    expect(h).toContain("[20, SECONDS]");
    expect(h).toContain("<MicWave");
    expect(REACT.es.quiet && REACT.en.quiet).toBeTruthy();
  });
  it("20 Dec, round two: the debate question brings back your side, a breath before your line, the episode's phrases in the debrief, the quiz in a drawer", () => {
    for (const e of EPISODES) expect(JOIN[e.episode_id]!.asks.filter((a) => a.withSide).length, e.episode_id).toBeLessThanOrEqual(1);
    expect(JOIN.es_pod_001_finanzas!.asks[0]!.withSide).toBe(true);
    const p = readFileSync("components/PodcastPlayer.tsx", "utf8");
    expect(p).toContain("Tú elegiste «");
    expect(p).toContain("ready: true");
    expect(p).toContain('<details className="pod-checks card"');
    expect(p).toContain("phrases={e.key_phrases");
    const h = readFileSync("components/HotSeat.tsx", "utf8");
    expect(h).toContain("catchable([{ text }], x)");
    // the debrief's matching: «echaba una mano» counts for «echar una mano»
    expect(catchable([{ text: "yo antes echaba una mano en casa" }], "echar una mano")).toBe(true);
    expect(catchable([{ text: "no sé" }], "echar una mano")).toBe(false);
  });
});
