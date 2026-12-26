import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

describe("parity between the two courses (26 Dec, #23)", () => {
  it("Spanish lessons can be saved for the Tube, like English ones", () => expect(readFileSync("components/SpanishPlayer.tsx", "utf8")).toContain("<SaveOffline"));
  it("English lessons show two dots per phrase, like Spanish ones", () => expect(readFileSync("components/Player.tsx", "utf8")).toContain("<Pips"));
  it("both lesson players listen for again / slower / skip", () => {
    expect(readFileSync("components/SpanishPlayer.tsx", "utf8")).toContain("voiceCommand(");
    expect(readFileSync("components/Player.tsx", "utf8")).toMatch(/SLOWER\.test|AGAIN\.test/);
  });
});
