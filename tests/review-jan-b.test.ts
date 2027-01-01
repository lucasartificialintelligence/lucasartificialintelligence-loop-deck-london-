/** The second 1 Jan review: lockout message, exact-part resume, repair bank, course banner, requests, phrases locked. */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { pinFail, pinCheck, pinLockedFor } from "@/lib/supabase";
import { groupRequests } from "@/lib/usage-view";

const f = (p: string) => readFileSync(p, "utf8");
describe("second 1 Jan review", () => {
  it("#27 after ten wrong PINs the studio says it's locked, and for how long", async () => {
    process.env.STUDIO_PIN = "4321";
    const req = () => new Request("http://x/", { headers: { "x-studio-pin": "0000", "x-forwarded-for": "9.9.9.9" } });
    for (let k = 0; k < 10; k++) pinCheck(req());
    expect(pinLockedFor(req())).toBeGreaterThan(0);
    const r = pinFail(req());
    expect(r.status).toBe(429);
    expect((await r.json()).error).toMatch(/Locked for \d+ minutes?/);
    expect(pinFail(new Request("http://x/", { headers: { "x-forwarded-for": "1.1.1.1" } })).status).toBe(401);
  });
  it("#22 attempts send numbers only; #23 sharing is off by default", () => {
    const p = f("components/Player.tsx");
    const line = p.split("\n").find((l) => l.includes('send("/api/attempts"'))!;
    expect(line).not.toMatch(/heard|text|transcript|name/);
    expect(f("lib/store.ts")).toContain("share: false");
  });
  it("#4 resume card: the exact part", () => {
    expect(f("components/Player.tsx")).toContain("parte ${k + 1}/${list.length}");
    expect(f("components/Continue.tsx")).toContain("sigues en la parte");
  });
  it("#9 course banner and a confirm before switching mid-lesson; #20 repair bank in both players", () => {
    for (const p of ["components/Player.tsx", "components/SpanishPlayer.tsx"]) {
      expect(f(p)).toContain("<LearningBanner");
      expect(f(p)).toContain("<RepairBank");
    }
    expect(f("components/SiteHeader.tsx")).toContain("Your place in this lesson is saved.");
  });
  it("#13 requests grouped, however they're typed", () => {
    const g = groupRequests([{ text: "How do I say ¡Salud!?" }, { text: "how do i say salud" }, { text: "Cheers?" }]);
    expect(g[0]).toEqual({ text: "How do I say ¡Salud!?", n: 2 });
  });
  it("#16 pronunciation estimate and word recognition are labelled apart; #28 phrases, not points", () => {
    expect(f("components/MakePlay.tsx")).toContain("pronunciation, the phone's estimate");
    expect(f("components/LockedCount.tsx")).toContain("Locked in:");
    expect(f("app/today/page.tsx")).toContain("<LockedCount");
  });
});
