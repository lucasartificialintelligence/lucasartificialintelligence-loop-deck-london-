import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { envBool, features } from "../lib/features";

describe("feature flags", () => {
  it("hides music unless LOOP_DECK_ENABLE_MUSIC_TOOLS is on", () => {
    expect(features({}).musicTools).toBe(false);
    expect(features({ LOOP_DECK_ENABLE_MUSIC_TOOLS: "false" }).musicTools).toBe(false);
    for (const v of ["true", "1", "yes", "ON"]) expect(features({ LOOP_DECK_ENABLE_MUSIC_TOOLS: v }).musicTools).toBe(true);
  });
  it("reads yes/no values with a fallback", () => {
    expect(envBool(undefined, true)).toBe(true);
    expect(envBool("  ", false)).toBe(false);
    expect(envBool("off", true)).toBe(false);
  });
  it("keeps the switch in the layout, behind the flag", () => {
    const layout = readFileSync(resolve(__dirname, "../app/layout.tsx"), "utf8");
    expect(layout).toMatch(/features\(\)\.musicTools && \(\s*<nav className="switch"/);
    expect(layout).toContain("🎵 Music");
  });
});
