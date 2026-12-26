import { allCss } from "./css-all";
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

// 19 Dec: the owner's Mac showed Safari's spinning wheel on the call, the hot seat and the podcast pages.
describe("no endless redrawing (Safari's spinning wheel)", () => {
  it("the call's blurred room is its own still layer; the person only redraws on screen, in a visible tab, slowly when idle", () => {
    const c = readFileSync("components/CallCharacter.tsx", "utf8");
    expect(c).toContain("const Room = memo(function Room()");
    expect(c).toContain("<Room />");
    // The blur filter lives only in the still room, never in the layer that moves.
    const fg = c.slice(c.indexOf("export default function CallCharacter"), c.indexOf("function Mouth("));
    expect(fg).not.toContain("feGaussianBlur");
    expect(fg).toContain("IntersectionObserver");
    expect(fg).toContain("document.hidden");
    expect(fg).toContain("busy ? 41 : 83");
  });
  it("the podcast studio animates only while playing and on screen", () => {
    const s = readFileSync("components/PodcastStudio.tsx", "utf8");
    expect(s).toContain("if (!playing || !visible) {");
    expect(s).toContain("}, [playing, visible]);");
    expect(s).toContain("document.hidden");
  });
  it("no frosted-glass blur over moving pictures", () => {
    const css = allCss();
    for (const sel of [".call-video .call-you.call-pip{", ".street-talk{", ".hs-stage .hs-actions{", ".earlab > .hs-actions{"]) {
      const rule = css.slice(css.indexOf(sel), css.indexOf("}", css.indexOf(sel)));
      expect(rule, sel).not.toContain("backdrop-filter");
    }
  });
});
