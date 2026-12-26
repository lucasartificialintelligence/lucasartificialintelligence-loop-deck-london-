import { describe, expect, it } from "vitest";
import { execSync } from "node:child_process";
import { recLang } from "../lib/say-check";

describe("one shared microphone helper (26 Dec, #13)", () => {
  it("decides the recogniser's language in one place", () => {
    expect(recLang("es")).toBe("es-ES");
    expect(recLang("en")).toBe("en-GB");
  });
  it("no screen works out the microphone language for itself any more", () => {
    const hits = execSync(`grep -rln 'listen(' components | xargs grep -ln '"es-ES" : "en-GB"\\|"en-GB" : "es-ES"' || true`).toString().trim();
    expect(hits).toBe("");
  });
  it("every learner screen listens through the shared helpers (the owner's recording studio and Read along's live follow aside)", () => {
    const direct = execSync(`grep -rln 'getUserMedia\\|webkitSpeechRecognition\\|new SpeechRecognition' components app || true`).toString().trim().split("\n").filter(Boolean);
    expect(direct.filter((f) => !f.startsWith("app/studio/") && f !== "components/ReadAlong.tsx")).toEqual([]);
  });
});
