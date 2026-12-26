import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/** 26 Dec (#45): the browser's speech recognition may send audio to its maker, so no page may promise more than
 *  "Loop Deck keeps no recordings of your voice". Comments are allowed to explain; shown strings are checked. */
const BANNED = [/never leaves/i, /nunca sale/i, /no sale de tu/i, /recorded or sent/i, /no se graba ni se env/i, /nothing (you say )?is recorded/i, /no se graba nada/i, /voice isn't recorded/i, /tu voz no se graba/i];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|json)$/.test(f) ? [p] : [];
  });
}

describe("honest microphone wording everywhere (26 Dec, #45)", () => {
  it("no shown text promises that voice audio isn't recorded or sent", () => {
    for (const f of [...files("components"), ...files("app"), ...files("content")]) {
      const shown = readFileSync(f, "utf8")
        .split("\n")
        .filter((l) => !/^\s*(\/\/|\*|\/\*)/.test(l))
        .join("\n");
      for (const b of BANNED) expect(b.test(shown), `${f}: ${b}`).toBe(false);
    }
  });
});
