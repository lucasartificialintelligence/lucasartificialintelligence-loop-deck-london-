import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { pageOf, usageOn } from "../lib/usage";

describe("usage counts (26 Dec, #49) stay off until the owner says yes", () => {
  it("off by default, on only when set", () => {
    expect(usageOn({})).toBe(false);
    expect(usageOn({ NEXT_PUBLIC_USAGE_COUNTS: "on" })).toBe(true);
  });
  it("sends only the page and the course, never a query string or id", () => {
    expect(pageOf("/cine/es_cine_001_perdido", "?c=es&id=123")).toBe("/cine/es_cine_001_perdido?c=es");
    expect(pageOf("/review", "?email=a@b.c")).toBe("/review");
  });
  it("the server keeps nothing unless switched on, and stores only page and day", () => {
    const r = readFileSync("app/api/usage/route.ts", "utf8");
    expect(r).toContain('process.env.USAGE_COUNTS !== "on"');
    expect(r).toMatch(/insert\(\{ page, day:/);
    expect(r).not.toMatch(/ipOf|user-agent|headers\.get/);
  });
  it("the privacy page says so when it's on", () => expect(readFileSync("app/privacidad/page.tsx", "utf8")).toContain("NEXT_PUBLIC_USAGE_COUNTS"));
});
