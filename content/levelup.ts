/**
 * Level up (18 Dec, the owner: "develop those Spanish hacks in the intermediate as well"): each beginner hack's B1–B2
 * follow-up, same topic, one step harder. Both courses. The beginner hack's page links to its level-up, and back.
 */
export const LEVEL_UP: Record<string, string> = {
  esh1: "esh46", esh2: "esh47", esh6: "esh48", esh7: "esh49", esh10: "esh50", esh15: "esh51", esh17: "esh52", esh29: "esh53",
  // Batch 2 (conversation): three already had a B1–B2 version, so they point there.
  esh3: "esh43", esh8: "esh39", esh33: "esh36", esh19: "esh54", esh16: "esh55", esh31: "esh56", esh32: "esh57",
  // Batch 3 (the rest): several beginner hacks share one level-up.
  esh4: "esh58", esh5: "esh59", esh21: "esh59", esh28: "esh59", esh11: "esh60", esh12: "esh60", esh14: "esh60", esh25: "esh61",
  esh9: "esh62", esh22: "esh62", esh23: "esh62", esh18: "esh62", esh30: "esh63", esh24: "esh46", esh27: "esh53", esh26: "esh45", esh13: "esh52", esh20: "esh52",
  enh26: "enh52", enh33: "enh53", enh6: "enh54", enh35: "enh55", enh36: "enh56", enh15: "enh57", enh17: "enh58", enh32: "enh59",
  enh3: "enh49", enh8: "enh45", enh39: "enh42", enh20: "enh60", enh16: "enh61", enh37: "enh62", enh38: "enh63",
  enh4: "enh64", enh10: "enh64", enh22: "enh65", enh34: "enh65", enh7: "enh65", enh31: "enh65", enh5: "enh66", enh11: "enh66", enh14: "enh66",
  enh27: "enh67", enh24: "enh68", enh23: "enh68", enh9: "enh68", enh19: "enh68", enh25: "enh68", enh18: "enh69", enh1: "enh59", enh12: "enh59",
  enh29: "enh59", enh30: "enh51", enh13: "enh58", enh21: "enh58",
};
/** The beginner hack a level-up grows from (the first one listed, when several share it). */
export const LEVEL_FROM: Record<string, string> = {};
for (const [a, b] of Object.entries(LEVEL_UP)) LEVEL_FROM[b] ??= a;
