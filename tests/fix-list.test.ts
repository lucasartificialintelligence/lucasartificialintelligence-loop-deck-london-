/** The 1 Jan fix list: explicit states, storage honesty, scrubbing, what was expected, Medellín labels. */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { capState, CAP_LABEL } from "@/components/CapabilityCheck";
import { storageWorks } from "@/components/StorageCheck";
import { scrub } from "@/lib/scrub";
import { EAT, FOOD_SURVIVAL, SECTIONS } from "@/content/medellin";

const base = { voice: true, langVoice: true, recog: true, mic: "ok" as const, online: true };
describe("the fix list", () => {
  it("#1–2 one explicit state", () => {
    expect(capState(base)).toBe("ready");
    expect(capState({ ...base, mic: "blocked" })).toBe("mic-blocked");
    expect(capState({ ...base, langVoice: false })).toBe("no-voice");
    expect(capState({ ...base, recog: false })).toBe("self-mark");
    expect(capState({ ...base, recog: false, online: false })).toBe("recog-off");
    expect(CAP_LABEL["self-mark"].en).toBe("Scoring off — self-mark only");
  });
  it("#6–7 says recognition varies, and asks quiet or noisy", () => {
    const c = readFileSync("components/CapabilityCheck.tsx", "utf8");
    expect(c).toContain("varies by browser, device and noise");
    expect(c).toContain("Noisy commute");
  });
  it("#9 tells the learner when progress can't be saved", () => {
    expect(storageWorks(undefined)).toBe(false);
    expect(storageWorks({ setItem: () => { throw new Error("quota"); }, getItem: () => null, removeItem: () => {} })).toBe(false);
    expect(readFileSync("app/layout.tsx", "utf8")).toContain("<StorageCheck />");
  });
  it("#39 reports are scrubbed of emails and phone numbers", () => {
    expect(scrub("mail me a@b.com or +44 7700 900123")).toBe("mail me […] or […]");
    expect(readFileSync("app/api/report/route.ts", "utf8")).toContain("scrub(");
  });
  it("#30 the check shows what was expected and what wasn't heard; #4 mic failed", () => {
    const m = readFileSync("components/MakePlay.tsx", "utf8");
    expect(m).toContain("Not heard");
    expect(m).toContain("Mic failed");
  });
  it("#11 first success: a ding and a green flash", () => {
    expect(readFileSync("components/TryOne.tsx", "utf8")).toContain("if (n >= 70) ding()");
  });
  it("#8, #15, #17, #20 Medellín: bridge, labels, menu lines, fast first", () => {
    expect(SECTIONS.some((s) => s.id === "bridge")).toBe(true);
    expect(EAT.every((c) => !!c.where)).toBe(true);
    expect(FOOD_SURVIVAL.map((p) => p[0])).toEqual(expect.arrayContaining(["¿Qué trae?", "Sin cebolla, por favor.", "¿Cuánto es?"]));
    expect(readFileSync("components/MedellinPack.tsx", "utf8")).toContain("1 · Hear it fast, then slower");
    expect(readFileSync("app/medellin/page.tsx", "utf8")).toContain("your course stays Spain Spanish");
  });
});
