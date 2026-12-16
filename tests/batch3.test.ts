import { describe, expect, it } from "vitest";
import { hashPin, isSealed, pinMatches, seal, unseal } from "../lib/crypto";
import { within } from "../lib/supabase";

describe("passphrase-protected backups and the progress lock", () => {
  it("seals and opens with the right passphrase only", async () => {
    const s = await seal('{"app":"loopdeck-london"}', "correct horse");
    expect(isSealed(s)).toBe(true);
    expect(s.data).not.toMatch(/loopdeck/);
    expect(await unseal(s, "correct horse")).toBe('{"app":"loopdeck-london"}');
    expect(await unseal(s, "wrong")).toBeNull();
  });
  it("keeps the PIN only as a salted hash", async () => {
    const h = await hashPin("1234");
    expect(h).not.toMatch(/1234/);
    expect(await pinMatches("1234", h)).toBe(true);
    expect(await pinMatches("1235", h)).toBe(false);
  });
});

describe("falling back when the database is slow", () => {
  it("gives up after the time limit", async () => {
    expect(await within(new Promise((r) => setTimeout(() => r("late"), 200)), 20)).toBeNull();
    expect(await within(Promise.resolve("fast"), 200)).toBe("fast");
  });
});
