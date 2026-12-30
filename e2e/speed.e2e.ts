/**
 * The speed budget (30 Dec, the third 30 #29): key pages must stay light enough for an old phone on a slow
 * connection. Measured 30 Dec: about 490–590 KB of script and 530–640 KB in all, compressed. The budget leaves room
 * to grow a little; going over it fails the build so the weight gets looked at, not ignored.
 */
import { expect, test } from "@playwright/test";

export const BUDGET = { scriptKB: 700, totalKB: 850, loadMs: 6000 };
const PAGES = ["/", "/today", "/spanish/es01", "/lesson/l01", "/make/es-cube-food?c=es", "/real-life/es-twist-card?c=es", "/stars?c=es", "/branch/es-br-cafe?c=es"];

for (const path of PAGES) {
  test(`speed budget ${path}`, async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "measured once, on desktop");
    await page.goto(path, { waitUntil: "load" });
    const r = await page.evaluate(() => {
      const e = performance.getEntriesByType("resource") as PerformanceResourceTiming[];
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming;
      const js = e.filter((x) => x.initiatorType === "script" || /\.js(\?|$)/.test(x.name));
      return { script: js.reduce((a, x) => a + (x.encodedBodySize || 0), 0) / 1024, total: (e.reduce((a, x) => a + (x.encodedBodySize || 0), 0) + (nav.encodedBodySize || 0)) / 1024, load: nav.loadEventEnd };
    });
    expect(r.script, `${path} script KB`).toBeLessThan(BUDGET.scriptKB);
    expect(r.total, `${path} total KB`).toBeLessThan(BUDGET.totalKB);
    expect(r.load, `${path} load ms`).toBeLessThan(BUDGET.loadMs);
  });
}
