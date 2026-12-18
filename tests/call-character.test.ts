import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { callerFor } from "../lib/callers";

describe("the call as a video call with a drawn caller (18 Dec)", () => {
  it("each scene always rings the same drawn person, named for the language of the call", () => {
    expect(callerFor("cafe-1", "es")).toEqual(callerFor("cafe-1", "es"));
    const es = new Set(Array.from({ length: 40 }, (_, i) => callerFor(`s${i}`, "es").name));
    const en = new Set(Array.from({ length: 40 }, (_, i) => callerFor(`s${i}`, "en").name));
    expect([...es].sort()).toEqual(["Dani", "Javi", "Lucía", "Marta"]);
    expect([...en].sort()).toEqual(["Ellie", "Priya", "Sam", "Tom"]);
  });
  it("is drawn and moved on the phone: no camera, no photo, nothing recorded", () => {
    const c = readFileSync("components/CallCharacter.tsx", "utf8");
    expect(c).not.toMatch(/getUserMedia|MediaRecorder|<video|<image|\.jpg|\.png/);
    expect(c).toContain("onVoice(");
    for (const s of ["listening", "help", "ok", "calling"]) expect(c).toContain(`"${s}"`);
    const f = readFileSync("components/CallFinale.tsx", "utf8");
    expect(f).toContain("<CallCharacter caller={caller} state={state} />");
    expect(f).toContain('className="call-you call-pip"');
    expect(f).toContain("No camera on either side");
  });
});
