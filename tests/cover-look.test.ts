import { describe, expect, it } from "vitest";
import { coverLook, person, PLACES } from "@/lib/cover-look";
import { EN_TIPS } from "@/content/english-tips";
import { ES_TIPS } from "@/content/spanish-tips";

describe("cover pictures vary (27 Dec, the owner: 'the same picture over and over')", () => {
  it("cards side by side never share both place and layout, and the layout always changes", () => {
    for (const [list, title] of [[EN_TIPS, (l: (typeof EN_TIPS)[number]) => l.titleEs], [ES_TIPS, (l: (typeof ES_TIPS)[number]) => l.title]] as const) {
      const looks = list.map((l, i) => coverLook({ id: l.id, n: i + 1, title: (title as (x: typeof l) => string)(l) }));
      for (let i = 1; i < looks.length; i++) {
        const a = looks[i - 1]!;
        const b = looks[i]!;
        expect(a.place === b.place && a.layout === b.layout, `cards ${i} and ${i + 1}`).toBe(false);
      }
      // Across a course, at least 10 different places are used.
      expect(new Set(looks.map((x) => x.place)).size).toBeGreaterThanOrEqual(10);
    }
  });
  it("a lesson keeps its own people, and the two people in a picture differ", () => {
    expect(person("enh52", 0)).toEqual(person("enh52", 0));
    const l = coverLook({ id: "enh52", n: 52, title: "x" });
    expect(l.cast[0]!.shirt).not.toBe(l.cast[1]!.shirt);
    expect(l.cast[0]!.hair).not.toBe(l.cast[1]!.hair);
  });
  it("titles point to fitting places, and a scene keeps its real place", () => {
    expect(coverLook({ id: "a", n: 1, title: "Ask for a train ticket" }).place).toBe("station");
    expect(coverLook({ id: "a", n: 1, title: "Se me ha caído el vaso" }).place).toBe("kitchen");
    expect(coverLook({ id: "a", n: 2, title: "Make a phone call" }).layout).toBe("phone");
    expect(coverLook({ id: "a", n: 3, setting: "pub" }).place).toBe("pub");
    expect(PLACES.length).toBe(16);
  });
});
