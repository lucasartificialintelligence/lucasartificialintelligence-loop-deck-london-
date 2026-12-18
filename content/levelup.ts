/**
 * Level up (18 Dec, the owner: "develop those Spanish hacks in the intermediate as well"): each beginner hack's B1–B2
 * follow-up, same topic, one step harder. Both courses. The beginner hack's page links to its level-up, and back.
 */
export const LEVEL_UP: Record<string, string> = {
  esh1: "esh46", esh2: "esh47", esh6: "esh48", esh7: "esh49", esh10: "esh50", esh15: "esh51", esh17: "esh52", esh29: "esh53",
  enh26: "enh52", enh33: "enh53", enh6: "enh54", enh35: "enh55", enh36: "enh56", enh15: "enh57", enh17: "enh58", enh32: "enh59",
};
/** The beginner hack a level-up grows from. */
export const LEVEL_FROM: Record<string, string> = Object.fromEntries(Object.entries(LEVEL_UP).map(([a, b]) => [b, a]));
