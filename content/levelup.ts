/**
 * Level up (18 Dec, the owner: "develop those Spanish hacks in the intermediate as well"): each beginner hack's B1–B2
 * follow-up, same topic, one step harder. Both courses. The beginner hack's page links to its level-up, and back.
 */
export const LEVEL_UP: Record<string, string> = {
  esh1: "esh46", esh2: "esh47", esh6: "esh48", esh7: "esh49", esh10: "esh50", esh15: "esh51", esh17: "esh52", esh29: "esh53",
  // Batch 2 (conversation): three already had a B1–B2 version, so they point there.
  esh3: "esh43", esh8: "esh39", esh33: "esh36", esh19: "esh54", esh16: "esh55", esh31: "esh56", esh32: "esh57",
  enh26: "enh52", enh33: "enh53", enh6: "enh54", enh35: "enh55", enh36: "enh56", enh15: "enh57", enh17: "enh58", enh32: "enh59",
  enh3: "enh49", enh8: "enh45", enh39: "enh42", enh20: "enh60", enh16: "enh61", enh37: "enh62", enh38: "enh63",
};
/** The beginner hack a level-up grows from. */
export const LEVEL_FROM: Record<string, string> = Object.fromEntries(Object.entries(LEVEL_UP).map(([a, b]) => [b, a]));
