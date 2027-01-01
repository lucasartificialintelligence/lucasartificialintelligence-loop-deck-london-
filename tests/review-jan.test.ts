/** The 1 Jan review: honest scoring, a capability check, the goal first, quick sessions, speaking time. */
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { honestCap, verdict } from "@/lib/score";
import { checkLine } from "@/components/MakePlay";
import { capabilitySummary } from "@/components/CapabilityCheck";
import { GOAL_STEPS } from "@/lib/profile";
import { sessionsOf } from "@/lib/talk-time";
import { byBrowser } from "@/lib/usage-view";

const page = (href: string) => {
  const p = href.split("?")[0]!;
  return existsSync(`app${p}/page.tsx`) || (/^\/lesson\//.test(p) && existsSync("app/lesson/[id]/page.tsx")) || (/^\/work\//.test(p) && existsSync("app/work/[id]/page.tsx")) || (/^\/spanish\/es[a-z]*\d+$/.test(p) && existsSync("app/spanish/[id]/page.tsx"));
};

describe("the 1 Jan review", () => {
  it("#5 never 100%; a match is 70–95; a near miss is at most 45", () => {
    expect(honestCap(100, true)).toBe(95);
    expect(honestCap(80, false)).toBe(45);
    expect(checkLine("en", "I need help", ["i need help"]).score).toBe(95);
    expect(checkLine("en", "I need a taxi", ["i need"]).score).toBeLessThanOrEqual(45);
    expect(verdict(80, "en").label).toBe("Recognised");
    expect(verdict(40, "en").label).toBe("Close");
    expect(verdict(10, "es").label).toBe("No reconocida");
    expect(verdict(null, "en").key).toBe("off");
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("It heard");
  });
  it("#1 says plainly when scoring is off, and labels self-marking", () => {
    expect(capabilitySummary({ voice: true, recog: false, mic: "untested" }, "en")).toMatch(/can't score pronunciation here/);
    expect(readFileSync("components/MakePlay.tsx", "utf8")).toContain("scoring is off");
    expect(readFileSync("components/SpanishPlayer.tsx", "utf8")).toContain("Self-marking");
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("Te corriges tú");
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain("<CapabilityCheck");
  });
  it("#1/#10 recognition problems by browser, counted per device", () => {
    const r = byBrowser([{ browser: "ios-safari", code: "misheard", device_id: "a" }, { browser: "ios-safari", code: "no-speech", device_id: "a" }, { browser: "android-chrome", code: "misheard", device_id: "b" }]);
    expect(r[0]).toMatchObject({ browser: "ios-safari", total: 2, devices: 1, perDevice: 2 });
    expect(readFileSync("components/Player.tsx", "utf8")).toContain('code: "misheard"');
  });
  it("#3 three goal steps per goal, both courses, every one a real page", () => {
    for (const c of ["en", "es"] as const) for (const [g, steps] of Object.entries(GOAL_STEPS[c])) {
      expect(steps, `${c} ${g}`).toHaveLength(3);
      for (const s of steps) expect(page(s.href), s.href).toBe(true);
    }
  });
  it("#4 speaking time from the attempts", () => {
    const t0 = Date.parse("2027-01-01T08:00:00Z");
    const rows = [0, 60, 120, 180].map((s) => ({ at: new Date(t0 + s * 1000).toISOString(), ms: 3000 }));
    const [s] = sessionsOf(rows);
    expect(s!.spokenSec).toBe(12);
    expect(s!.minutes).toBe(3);
  });
  it("#6 quick three minutes without changing the saved setting", () => {
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("quickMin.current || s.sessionMin");
    expect(readFileSync("components/More4.tsx", "utf8")).toContain("min=3");
  });
  it("#8 success stays silent by default, with two choices", () => {
    const s = readFileSync("lib/success.ts", "utf8");
    expect(s).toContain('"ding" | "nice" | "off"');
    expect(readFileSync("app/accessibility/page.tsx", "utf8")).toContain("<SuccessSetting");
  });
  it("#11 the privacy message, without claiming the voice never leaves the phone", () => {
    const p = readFileSync("app/privacidad/page.tsx", "utf8");
    expect(p).toContain("Tu móvil escucha. Loop Deck guarda la nota en tu móvil, no la grabación.");
    expect(p).not.toMatch(/never leaves|nunca sale/i);
  });
  it("level check, not 'placement test', on screen", () => {
    for (const f of ["app/trial/page.tsx", "components/More2Home.tsx", "components/Continue.tsx", "components/ExamAim.tsx"]) expect(readFileSync(f, "utf8"), f).not.toMatch(/prueba de nivel|placement test|the placement"/i);
  });
});
