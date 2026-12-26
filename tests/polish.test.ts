import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ago, labKey, lastLab } from "../lib/lab-progress";
import { pathFor } from "../lib/profile";

describe("polish pass (18 Dec): progress, resume, next step, mic hygiene", () => {
  it("labs are recorded per course, and the latest one is found", () => {
    expect(labKey("/hotseat?c=es")).toBe("/hotseat?c=es");
    expect(labKey("/hotseat")).toBe("/hotseat");
    expect(labKey("/briefing?c=es&x=1")).toBe("/briefing?c=es");
    const rec = { "/hotseat?c=es": { at: "2026-12-18T10:00:00Z", n: 1 }, "/pivot?c=es": { at: "2026-12-18T11:00:00Z", n: 2 }, "/tone": { at: "2026-12-18T12:00:00Z", n: 1 } };
    expect(lastLab("es", rec)?.href).toBe("/pivot?c=es");
    expect(lastLab("en", rec)?.href).toBe("/tone");
    expect(ago("2026-12-18T11:00:00Z", "en", Date.parse("2026-12-18T11:30:00Z"))).toBe("30 min ago");
    expect(ago("2026-12-17T10:00:00Z", "es", Date.parse("2026-12-18T10:00:00Z"))).toBe("ayer");
  });
  it("every advanced lab on the path can be ticked off, on both courses", () => {
    const page = readFileSync("lib/where.ts", "utf8"); // doneSteps moved here (19 Dec), shared with the level tabs
    expect(page).toContain("labs[labKey(h)]");
    expect(page).toContain("sounds:${snd[1]}${snd[2]}");
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "advanced", goal: "conversation" });
      // Every step is a lesson, a scene, a sound session or a lab that records itself.
      for (const s of steps) expect(/^\/(lesson|spanish|roleplay|sounds|practice|test)\//.test(s.href) || /^\/(practice|test\/month)$/.test(s.href) || /^\/(hotseat|briefing|pivot|ladder|repair|interrupt|tone|blind|radar|audit|dialects)(\?c=es)?$/.test(s.href), s.href).toBe(true);
    }
  });
  it("every lab ends with the next step and marks itself done; the path comes back without the questions", () => {
    for (const f of ["HotSeat", "AdvLab", "DevilLadder", "RepairClinic", "FrictionLab", "EarLab"]) expect(readFileSync(`components/${f}.tsx`, "utf8"), f).toContain("<PathNext course={course} />");
    expect(readFileSync("components/PathNext.tsx", "utf8")).toContain("markLab()");
    const page = readFileSync("app/start/page.tsx", "utf8");
    expect(page).toContain("Coming back (18 Dec");
    expect(page).toContain('className="fresume"');
  });
  it("leaving the page stops the mic and the voice", () => {
    const live = readFileSync("lib/live-listen.ts", "utf8");
    expect(live).toContain('window.addEventListener("pagehide", () => typeof speechSynthesis !== "undefined" && speechSynthesis.cancel())');
    expect(live).toContain('document.addEventListener("visibilitychange", onHide)');
    // 26 Dec (#13): the hot seat now uses the shared long-answer listener, which does this.
    expect(readFileSync("components/HotSeat.tsx", "utf8")).toContain("liveListen(");
  });
});
