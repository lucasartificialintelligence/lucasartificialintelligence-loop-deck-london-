import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { HUBS, HUB_ORDER } from "../content/hubs";
import { OUT_UNITS } from "../content/outabout-module";
import { FILMS } from "../content/films";
import { LESSONS } from "../content/classroom";
import { esLesson } from "../content/spanish";

const real = (h: string) => {
  const p = h.split("?")[0]!;
  if (/^\/cine\//.test(p)) return FILMS.some((f) => `/cine/${f.id}` === p);
  if (/^\/classroom\//.test(p)) return LESSONS.some((l) => `/classroom/${l.id}` === p);
  if (/^\/(sounds|alphabet)\/(en|es)$/.test(p)) return true;
  if (/^\/spanish\//.test(p)) return !!esLesson(p.split("/")[2]!);
  if (/^\/gym\/[\w-]+$/.test(p)) return existsSync("app/gym/[tool]/page.tsx");
  if (/^\/work\/(hospitality|reception|care|building|retail|delivery|nurse|chef|developer|cleaner|driver|teacher|hair|warehouse|admin|security)$/.test(p)) return existsSync("app/work/[id]/page.tsx");
  return p === "/" || existsSync(`app${p}/page.tsx`);
};

describe("hubs, Today and Out and about (26 Dec, #28–30)", () => {
  it("five hubs, every link real", () => {
    expect(HUB_ORDER).toHaveLength(5);
    for (const k of HUB_ORDER) for (const it of HUBS[k].items) for (const h of it.href) if (h) expect(real(h), h).toBe(true);
  });
  it("the menu opens on Today and five hub groups, on both courses", () => {
    const m = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(m.match(/className="navhub"/g)?.length).toBe(10);
    expect(m).toContain('href="/today?c=es"');
    expect(m).toContain('href="/today"');
  });
  it("Out and about: three units, each ending in a final challenge, every link real on both courses", () => {
    expect(OUT_UNITS).toHaveLength(3);
    for (const u of OUT_UNITS) {
      expect(u.steps.at(-1)!.final, `unit ${u.n}`).toBe(true);
      for (const s of u.steps) for (const h of s.href) expect(real(h), h).toBe(true);
    }
  });
});
