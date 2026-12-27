import { describe, expect, it } from "vitest";
import { idRows } from "../scripts/gen-ids";
import { ES_ALL } from "@/content/spanish";
import { ES_TIPS } from "@/content/spanish-tips";
import { EN_TIPS } from "@/content/english-tips";
import { levelOf } from "@/lib/activity-level";

describe("9. The Spanish course is no smaller than the English one", () => {
  it("as many modules, and as many hacks", () => {
    const n = (c: "en" | "es") => idRows().filter((r) => r.course === c).length;
    expect(n("es")).toBeGreaterThanOrEqual(n("en"));
    expect(ES_TIPS.length).toBeGreaterThanOrEqual(EN_TIPS.length);
  });
  it("every new module has six prompts or more, every answer list is non-empty, and each shows a level", () => {
    for (const l of ES_ALL.filter((x) => /^(esr|espack|esc|eslab|esboss|esx)\d/.test(x.id) || /^esh(6[4-9])$/.test(x.id))) {
      const ps = l.segments.filter((s) => s.kind === "prompt");
      expect(ps.length, l.id).toBeGreaterThanOrEqual(6);
      for (const s of ps) expect(s.kind === "prompt" && s.answers.length > 0).toBe(true);
      expect(levelOf(`/spanish/${l.id}`), l.id).not.toBeNull();
    }
  });
});
