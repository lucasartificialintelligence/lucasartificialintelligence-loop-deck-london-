import { describe, expect, it } from "vitest";
import { countSession, shouldNudge, NUDGE_AFTER } from "@/lib/sessions";

class Mem implements Storage {
  m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  clear() {
    this.m.clear();
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  setItem(k: string, v: string) {
    this.m.set(k, v);
  }
}

describe("8. Add to home screen after the third visit", () => {
  it("counts a visit once per browser session", () => {
    const store = new Mem();
    let tab = new Mem();
    expect(countSession(store, tab)).toBe(1);
    expect(countSession(store, tab)).toBe(1);
    tab = new Mem();
    expect(countSession(store, tab)).toBe(2);
  });
  it("not before the third visit; never after no thanks; a week's rest after later", () => {
    const now = Date.UTC(2027, 0, 10);
    expect(NUDGE_AFTER).toBe(3);
    expect(shouldNudge(2, null, now)).toBe(false);
    expect(shouldNudge(3, null, now)).toBe(true);
    expect(shouldNudge(9, "never", now)).toBe(false);
    expect(shouldNudge(9, "installed", now)).toBe(false);
    expect(shouldNudge(9, `later:${now - 2 * 86400000}`, now)).toBe(false);
    expect(shouldNudge(9, `later:${now - 8 * 86400000}`, now)).toBe(true);
  });
});
