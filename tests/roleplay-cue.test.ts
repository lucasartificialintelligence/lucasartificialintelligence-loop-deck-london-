import { allCss } from "./css-all";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { cueFor } from "../lib/roleplay";
import { ROLEPLAYS, EXTENSIONS } from "../content/roleplays";

describe("roleplay: what to say next (17 Dec)", () => {
  it("turns the whisper into a goal and up to three examples", () => {
    const c = cueFor({ whisper: "Tell them to eat it: «Cómelo.»", answers: ["Cómelo", "Come", "Pruébalo", "cómelo"] });
    expect(c.goal).toBe("Tell them to eat it");
    expect(c.examples).toEqual(["Cómelo", "Come", "Pruébalo"]);
  });
  it("every turn of every scene has a goal and at least one example", () => {
    for (const p of [...ROLEPLAYS, ...EXTENSIONS])
      for (const t of p.turns) {
        const c = cueFor(t);
        expect(c.goal.length, `${p.id}: ${t.say}`).toBeGreaterThan(3);
        expect(c.goal.length).toBeLessThan(t.whisper.length);
        expect(c.examples.length).toBeGreaterThan(0);
      }
  });
  it("the scene stays pinned, old lines fold away, and the page isn't machine-translated", () => {
    const s = readFileSync("components/RolePlay.tsx", "utf8");
    expect(s).toContain('className="rp-history"');
    expect(s).toContain('translate="no"');
    expect(s).not.toContain("rp-kitbar");
    expect(s).not.toMatch(/scrollIntoView[^\n]*\[lines/); // no scrolling as the chat grows (one scroll to the scene on start is fine)
    expect(allCss()).toMatch(/\.rp-stagecol \{ position: sticky/);
  });
});
