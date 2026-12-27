import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { checkPilot } from "@/lib/pilot";

const ok = { role: "teacher", size: "301-900", course: "spanish", term: "spring-2027", email: "Head@School.sch.uk " };

describe("4. School pilot requests", () => {
  it("takes the school contact's answers and a work email", () => {
    expect(checkPilot(ok)).toEqual({ role: "teacher", size: "301-900", course: "spanish", term: "spring-2027", email: "head@school.sch.uk", note: null });
  });
  it("refuses made-up answers and a missing email", () => {
    expect(checkPilot({ ...ok, role: "pupil" })).toHaveProperty("error");
    expect(checkPilot({ ...ok, email: "nope" })).toHaveProperty("error");
    expect(checkPilot(null)).toHaveProperty("error");
  });
  it("strips phone numbers and other emails from the note, and accepts nothing else", () => {
    const r = checkPilot({ ...ok, note: "call me on 07700 900123 or x@y.com", pupil: "Ana" });
    expect(r).toMatchObject({ note: "call me on […] or […]" });
    expect(r).not.toHaveProperty("pupil");
  });
  it("the summary keeps class totals only and stays on the device; the page stays out of search until checked", () => {
    const s = readFileSync("components/PilotSummary.tsx", "utf8");
    expect(s).not.toMatch(/fetch\(/);
    expect(readFileSync("app/schools/pilot/page.tsx", "utf8")).toMatch(/robots: \{ index: false \}/);
    expect(readFileSync("app/privacidad/page.tsx", "utf8")).toMatch(/Pedir un piloto/);
  });
});
