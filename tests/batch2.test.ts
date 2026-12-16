import { describe, expect, it } from "vitest";
import { browserKind, listenNote, micHelp } from "../lib/browser";
import { WEEK_GOAL, weekSessions, weeksInARow } from "../lib/streak";

describe("browser-specific help", () => {
  it("tells the browsers apart", () => {
    expect(browserKind("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1")).toBe("ios-safari");
    expect(browserKind("Mozilla/5.0 (iPhone) CriOS/120 Mobile Safari")).toBe("ios-other");
    expect(browserKind("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36")).toBe("android-chrome");
    expect(browserKind("Mozilla/5.0 (X11; Linux) Gecko/20100101 Firefox/121.0")).toBe("firefox");
    expect(browserKind("Mozilla/5.0 (Windows NT 10.0) Chrome/120 Safari/537.36 Edg/120")).toBe("edge");
  });
  it("says what to do in each", () => {
    expect(listenNote("firefox", false)).toMatch(/Firefox/);
    expect(listenNote("desktop-chrome", true)).toBeNull();
    expect(micHelp("ios-safari")[0]).toMatch(/aA/);
  });
});

describe("four sessions a week", () => {
  const now = new Date("2026-12-17T12:00:00Z");
  const day = (d: string) => ({ at: `${d}T10:00:00Z` });
  it("counts days with practice this week, not every day", () => {
    expect(weekSessions([day("2026-12-14"), day("2026-12-14"), day("2026-12-16")], now)).toBe(2);
    expect(WEEK_GOAL).toBe(4);
  });
  it("counts weeks in a row that hit four", () => {
    const last = ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10"].map(day);
    const before = ["2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03"].map(day);
    expect(weeksInARow([...last, ...before], now)).toBe(2);
    expect(weeksInARow(before, now)).toBe(0);
  });
});
