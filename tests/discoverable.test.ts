import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { FREE, GROUPS } from "../content/pricing";

// 21 Dec, the owner: "make sure that everything we built today is open to be viewed and also updated in the pricing".
describe("everything built is reachable from the menu and on the prices page", () => {
  const head = readFileSync("components/SiteHeader.tsx", "utf8");
  const HUBS = ["/cine", "/cuentos", "/chapters", "/classroom", "/aeropuerto", "/calle", "/podcasts", "/advanced", "/revision", "/direcciones", "/citizenship"];
  it("both courses' menus link every hub", () => {
    for (const h of HUBS) {
      expect(head, `Spanish course menu: ${h}`).toContain(`href="${h}?c=es"`);
      expect(head, `English course menu: ${h}`).toContain(`href="${h}"`);
    }
  });
  it("the free list names the films, storybooks, story chapters, classroom, street and passport control, on both courses", () => {
    for (const c of ["en", "es"] as const) {
      const txt = JSON.stringify(FREE[c]);
      for (const w of ["short films", "Storybooks", "story chapters", "classroom", "passport control"]) expect(txt.toLowerCase(), `${c}: ${w}`).toContain(w.toLowerCase());
    }
  });
  it("Plus says which labs it holds", () => {
    const plus = JSON.stringify(GROUPS.find((g) => g.id === "learners"));
    for (const w of ["Advanced speaking module", "Say it without the word", "Subtext radar", "Pass it on"]) expect(plus).toContain(w);
  });
  it("What's new lists the latest work in both languages", () => {
    const news = readFileSync("app/novedades/page.tsx", "utf8");
    for (const h of ['"/chapters"', '"/cuentos"', '"/cine"', '"/classroom"']) expect(news).toContain(h);
  });
  it("21 Dec: the eleven C1–C2 labs are one module of three units; every lab page shows where it sits", async () => {
    const { UNITS, ALL_STEPS } = await import("../content/advanced-module");
    expect(UNITS.length).toBe(3);
    expect(ALL_STEPS.length).toBe(11);
    expect(new Set(ALL_STEPS.map((s) => s.href)).size).toBe(11);
    for (const u of UNITS) expect(u.steps.filter((s) => s.final).length, u.id).toBe(1);
    for (const s of ALL_STEPS) {
      const page = readFileSync(`app${s.href}/page.tsx`, "utf8");
      expect(page, s.href).toContain(`<ModuleBar href="${s.href}"`);
      expect(page, s.href).toContain('"/advanced?c=es"');
    }
  });
});
