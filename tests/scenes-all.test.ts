import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EXTENSIONS, sceneFor } from "../content/roleplays";
import { EN_TIPS } from "../content/english-tips";
import { ES_TIPS } from "../content/spanish-tips";
import { judge, OK } from "../lib/roleplay";
import { pathFor as pathForStages } from "../lib/profile";

describe("an animated scene for every hack (17 Dec)", () => {
  it("every hack on both courses has exactly one scene", () => {
    for (const l of [...EN_TIPS, ...ES_TIPS]) expect(EXTENSIONS.filter((s) => s.hack === l.id), l.id).toHaveLength(1);
    const ids = EXTENSIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it("every turn is answerable, and its own example answers count", () => {
    for (const s of EXTENSIONS) {
      expect(s.turns.length, s.id).toBeGreaterThanOrEqual(4);
      expect(s.turns.some((t) => t.curve), `${s.id} has a curveball`).toBe(true);
      for (const t of s.turns) {
        expect(t.whisper, `${s.id}: ${t.say}`).toContain(": «");
        expect(t.means.length).toBeGreaterThan(3);
        for (const a of t.answers.slice(0, 3)) expect(judge(t, a).score, `${s.id}: «${a}»`).toBeGreaterThanOrEqual(OK);
      }
    }
  });
  it("the scenes are easy to find: menu, homes, the top of every hack, and /escenas", () => {
    const read = (p: string) => readFileSync(p, "utf8");
    expect(read("components/SiteHeader.tsx")).toContain('href="/escenas"');
    expect(read("components/SiteHeader.tsx")).toContain('href="/escenas?c=es"');
    expect(read("app/page.tsx")).toContain('href="/escenas"');
    expect(read("app/spanish/page.tsx")).toContain('href="/escenas?c=es"');
    expect(read("app/lesson/[id]/page.tsx")).toContain("<SceneBanner");
    expect(read("app/spanish/[id]/page.tsx")).toContain("<SceneBanner");
    expect(sceneFor("enh1")?.setting).toBe("cafe");
  });
});

describe("scene polish (17 Dec, later)", () => {
  it("every example answer in every scene has its meaning in the learner's language", async () => {
    const { MEANS } = await import("../content/scene-meanings");
    const { ROLEPLAYS } = await import("../content/roleplays");
    const { cueFor } = await import("../lib/roleplay");
    for (const p of [...ROLEPLAYS, ...EXTENSIONS]) for (const t of p.turns) for (const x of cueFor(t).examples) expect(MEANS[p.lang][x], `${p.id}: «${x}»`).toBeTruthy();
  });
  it("bolds the key words, whatever the accents and capitals", async () => {
    const { boldKeys } = await import("../lib/roleplay");
    expect(boldKeys("Llevo tres horas trabajando", ["llevo"])).toEqual([
      { text: "Llevo", key: true },
      { text: " tres horas trabajando", key: false },
    ]);
    expect(boldKeys("Mira, está ahí", ["mira"])[0]).toEqual({ text: "Mira,", key: true });
  });
  it("wraps the speech bubble onto at most three lines", async () => {
    const { wrap } = await import("../lib/roleplay");
    expect(wrap("Pareces cansado. ¿Qué pasa?", 22, 3)).toEqual(["Pareces cansado. ¿Qué", "pasa?"]);
    const long = wrap("Oh, I'm so sorry, we're out of chicken today. Would you like the beef or the fish?", 24, 3);
    expect(long).toHaveLength(3);
    expect(long[2]!.endsWith("…")).toBe(true);
  });
  it("folds the intro once the scene starts", () => {
    expect(readFileSync("app/roleplay/[id]/page.tsx", "utf8")).toContain('className="rp-intro"');
    expect(readFileSync("app/globals.css", "utf8")).toContain("body.rp-playing .rp-intro { display: none; }");
  });
});

describe("scene life (17 Dec, night)", () => {
  it("characters react, the room moves gently, and both sides of the table have life", () => {
    const d = readFileSync("components/DinnerScene.tsx", "utf8");
    const r = readFileSync("components/RolePlay.tsx", "utf8");
    const css = readFileSync("app/globals.css", "utf8");
    for (const m of ['"listen"', '"lean"', '"surprised"']) expect(d).toContain(m);
    for (const c of ["ds-sway", "ds-steam", "ds-cheers", "ds-tail", "ds-dance", "ds-drift"]) {
      expect(d).toContain(c);
      expect(css).toContain(`.${c}`);
    }
    expect(r).toContain('setCompMood("listen")');
    expect(r).toContain('if (tu.curve) setCompMood("surprised")');
    expect(r).toContain("const again = async");
    expect(r).toContain("you={you}");
    // Motion stays off for people who ask their phone for less of it.
    expect(css).toMatch(/prefers-reduced-motion: reduce\) \{ \.dscene \* \{ animation: none !important; \} \}/);
  });
});

describe("Module 54: stop saying yo quiero / ordering like a native (17 Dec)", () => {
  it("is on both tracks, after hack 30 / 36, in Conversation, with its own scene", async () => {
    const { ES_TIP_CHAPTERS } = await import("../content/spanish-tips");
    const { EN_TIP_CHAPTERS } = await import("../content/english-tips");
    expect(ES_TIPS.map((l) => l.id)).toContain("esh31");
    expect(EN_TIPS.map((l) => l.id)).toContain("enh37");
    expect(ES_TIP_CHAPTERS.find((c) => c.tag === "Speaking")?.ids).toContain("esh31");
    expect(EN_TIP_CHAPTERS.find((c) => c.tag === "Hablar")?.ids).toContain(37);
    expect(sceneFor("esh31")?.setting).toBe("cafe");
    expect(sceneFor("enh37")?.setting).toBe("cafe");
    const es = ES_TIPS.find((l) => l.id === "esh31")!;
    expect(es.card?.rows.map((r) => r.say)).toEqual(["¿Me das un/una…?", "¿Me pones…?", "¿Tendrás…?"]);
    expect(JSON.stringify(es)).not.toMatch(/feminine|masculine|conditional|subjunctive/i);
    const en = EN_TIPS.find((l) => l.id === "enh37")!;
    expect(en.card?.rows.map((r) => r.say)).toEqual(["Can I get…?", "Could I have…?", "Do you happen to have…?"]);
  });
});

describe("Module 58: 10 everyday commands (17 Dec)", () => {
  it("is on both tracks with all ten, the -te / -lo rule, no yourself, and its own scene", () => {
    const es = ES_TIPS.find((l) => l.id === "esh32")!;
    const say = es.segments.flatMap((s) => (s.kind === "prompt" ? s.answers : []));
    for (const c of ["Venga", "Diga", "Relájate", "Espérate", "Fíjate", "Olvídalo", "Imagínate", "Apúrate", "Vete", "Déjalo"]) expect(say).toContain(c);
    expect(JSON.stringify(es)).not.toMatch(/imperative|enclitic|pronominal|pronoun/i);
    const en = EN_TIPS.find((l) => l.id === "enh38")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const c of ["Come on", "Tell me", "Relax", "Wait", "Check it out", "Forget it", "Imagine", "Hurry up", "Go away", "Leave it"]) expect(ans).toContain(c);
    expect(ans.some((a) => /yourself/i.test(a))).toBe(false);
    expect(sceneFor("esh32")?.setting).toBe("park");
    expect(sceneFor("enh38")?.setting).toBe("park");
  });
});

describe("Module 60: entiendo vs comprendo (17 Dec)", () => {
  it("both tracks, entiendo as the safe default, no «I comprehend» as an answer, and a scene each", () => {
    const es = ES_TIPS.find((l) => l.id === "esh33")!;
    expect(es.card?.rows.map((r) => r.say)).toEqual(["Entiendo", "Comprendo"]);
    expect(JSON.stringify(es)).not.toMatch(/cognate|semantic|lexical|register/i);
    const en = EN_TIPS.find((l) => l.id === "enh39")!;
    const ans = en.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    expect(ans).toContain("I understand the problem");
    expect(ans.some((a) => /comprehend/i.test(a))).toBe(false);
    expect(sceneFor("esh33")?.setting).toBe("cafe");
    expect(sceneFor("enh39")?.setting).toBe("cafe");
  });
});

describe("Intermediate (B1–B2) paths (17 Dec): friction and storytelling, not café basics", () => {
  it("both tracks follow the 5 steps and end on the dinner scene, with no beginner basics", async () => {
    const { pathFor } = await import("../lib/profile");
    const es = pathFor({ learn: "es", level: "intermediate", goal: "conversation" }).map((s) => s.href);
    expect(es).toEqual(["/spanish/esh34", "/spanish/esh43", "/spanish/esh26", "/spanish/esh45", "/spanish/esh19", "/spanish/esh35", "/spanish/esh38", "/spanish/esh44", "/spanish/esh39", "/spanish/esh42", "/spanish/esh41", "/spanish/esh25", "/spanish/esh40", "/spanish/esrs", "/roleplay/gauntlet-es", "/roleplay/dinner-es"]);
    const en = pathFor({ learn: "en", level: "intermediate", goal: "conversation" }).map((s) => s.href);
    expect(en.slice(0, 16)).toEqual(["/lesson/enh40", "/lesson/enh49", "/lesson/enh30", "/lesson/enh51", "/lesson/enh20", "/lesson/enh41", "/lesson/enh44", "/lesson/enh50", "/lesson/enh45", "/lesson/enh48", "/lesson/enh47", "/lesson/enh27", "/lesson/enh46", "/lesson/lab-mle", "/roleplay/gauntlet-en", "/roleplay/dinner-en"]);
    for (const h of ["/spanish/esf7", "/spanish/es01", "/spanish/es10", "/sounds/es/3", "/lesson/l01", "/sounds/en/1"]) {
      expect(es).not.toContain(h);
      expect(en).not.toContain(h);
    }
  });
  it("the two new B1–B2 skills exist on both tracks with scenes", () => {
    for (const id of ["esh34", "esh35"]) expect(ES_TIPS.some((l) => l.id === id)).toBe(true);
    for (const id of ["enh40", "enh41"]) expect(EN_TIPS.some((l) => l.id === id)).toBe(true);
    expect(sceneFor("esh35")?.turns.some((t) => t.curve)).toBe(true);
    expect(sceneFor("enh41")?.setting).toBe("restaurant");
  });
});

describe("B1–B2 lesson flow (17 Dec): focus tags, jump-to, curveball, two tones, pocket cheat sheet", () => {
  it("every intermediate step has a focus line, and the path offers scenes to jump to", async () => {
    const { pathFor } = await import("../lib/profile");
    for (const learn of ["es", "en"] as const) for (const s of pathFor({ learn, level: "intermediate", goal: "conversation" }).slice(0, 16)) expect(s.focus, s.href).toBeTruthy();
    const start = readFileSync("app/start/page.tsx", "utf8");
    expect(start).toContain("No account needed");
    expect(start).toContain("JUMP[learn!]");
  });
  it("the hacks on the path carry a 3-line cheat sheet, and the new ones a curveball and two tones", () => {
    for (const id of ["esh34", "esh35", "esh26", "esh19"]) expect(ES_TIPS.find((l) => l.id === id)?.recap?.ojo, id).toBeTruthy();
    for (const id of ["enh40", "enh41", "enh30", "enh20"]) expect(EN_TIPS.find((l) => l.id === id)?.recap?.ojo, id).toBeTruthy();
    const fix = JSON.stringify(ES_TIPS.find((l) => l.id === "esh35"));
    expect(fix).toContain("se me pasó por completo");
    expect(fix).toContain("¿qué me recomiendas?");
    expect(readFileSync("app/spanish/[id]/page.tsx", "utf8")).toContain("<PocketRecap");
  });
});

describe("B1–B2 polish (17 Dec, night)", () => {
  it("steps show time and turns, copy is clean, the new situations exist on both tracks with scenes", async () => {
    const { pathFor } = await import("../lib/profile");
    const es = pathFor({ learn: "es", level: "intermediate", goal: "fluent" });
    expect(es[0]!.meta).toMatch(/^~\d+ min · \d+ spoken turns/);
    expect(es[15]!.meta).toMatch(/turns · \d+ curveballs$/);
    expect(es.find((s) => s.href === "/spanish/esh19")!.note).not.toMatch(/not, then para/);
    expect(es.find((s) => s.href === "/spanish/esh35")!.note).toContain("pedí. ¿Puedes");
    const en = pathFor({ learn: "en", level: "intermediate", goal: "fluent" });
    expect(en[0]!.meta).toMatch(/frases en voz alta/);
    for (const id of ["esh36", "esh37"]) expect(sceneFor(id)?.turns.some((t) => t.curve), id).toBe(true);
    for (const id of ["enh42", "enh43"]) expect(sceneFor(id)?.turns.some((t) => t.curve), id).toBe(true);
    const start = readFileSync("app/start/page.tsx", "utf8");
    expect(start).toContain("scene-esh37");
    expect(start).toContain("scene-enh42");
    expect(start).not.toContain("Gossip from the party");
  });
});

describe("beyond drills (17 Dec): curveball tones, clutch phrases, repairs", () => {
  it("each B1–B2 scene's curveball offers polite, firm and casual ways, each with its own reaction, and all count", async () => {
    const { judge, toneOf, OK } = await import("../lib/roleplay");
    for (const id of ["esh34", "esh35", "esh36", "esh37", "enh40", "enh41", "enh42", "enh43"]) {
      const c = sceneFor(id)!.turns.find((t) => t.curve)!;
      expect(c.tones?.map((x) => x.tone), id).toEqual(["polite", "firm", "casual"]);
      for (const x of c.tones!) {
        expect(judge(c, x.say).score, `${id}: ${x.say}`).toBeGreaterThanOrEqual(OK);
        expect(toneOf(c, x.say)?.tone).toBe(x.tone);
        expect(new Set(c.tones!.map((y) => y.reply)).size).toBe(3);
      }
    }
  });
  it("clutch phrases pin and unpin, and the scene praises a repair instead of scoring it", async () => {
    const mem = new Map<string, string>();
    (globalThis as unknown as { localStorage: Storage }).localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) } as Storage;
    const { toggleClutch, loadClutch, isPinned } = await import("../lib/clutch");
    toggleClutch({ lang: "es", say: "Me ha surgido algo", means: "Something's come up" });
    expect(isPinned(loadClutch(), "es", "Me ha surgido algo")).toBe(true);
    toggleClutch({ lang: "es", say: "Me ha surgido algo", means: "Something's come up" });
    expect(loadClutch()).toEqual([]);
    const rp = readFileSync("components/RolePlay.tsx", "utf8");
    expect(rp).toContain("setRepairs((n) => n + 1)");
    expect(rp).toContain("t.repairs(repairs)");
    expect(readFileSync("app/page.tsx", "utf8")).toContain('href="/frases"');
    expect(readFileSync("app/spanish/page.tsx", "utf8")).toContain('href="/frases?c=es"');
  });
});

describe("one-page hack maps (17 Dec)", () => {
  it("every hack on both tracks has a map with phrases, how it works, a check, and its own scene's dialogue", async () => {
    const { hackMap } = await import("../lib/hackmap");
    let withOjo = 0;
    for (const l of [...EN_TIPS, ...ES_TIPS]) {
      const m = hackMap(l.id)!;
      expect(m, l.id).toBeTruthy();
      expect(m.phrases.length, l.id).toBeGreaterThanOrEqual(2);
      expect(m.check.length, l.id).toBe(3);
      expect(m.check.every((c) => c.cue && c.answer), l.id).toBe(true);
      expect(m.dialogue.length, l.id).toBe(4);
      expect(m.how.length, l.id).toBeGreaterThan(0);
      expect(m.ui).toBe(l.id.startsWith("enh") ? "es" : "en");
      if (m.ojo.length) withOjo++;
    }
    expect(withOjo).toBeGreaterThan(60);
    const lesson = readFileSync("app/spanish/[id]/page.tsx", "utf8");
    expect(lesson).toContain("/mapa/${l.id}");
  });
});

describe("B1–B2 path, final polish (17 Dec)", () => {
  it("every intermediate step has a Watch out line, Step 1 says how to use each filler, Step 6 says why it's last", async () => {
    const { pathFor } = await import("../lib/profile");
    for (const learn of ["es", "en"] as const) {
      const steps = pathFor({ learn, level: "intermediate", goal: "fluent" }).slice(0, 16);
      for (const s of steps) expect(s.ojo, s.href).toBeTruthy();
    }
    const es = pathFor({ learn: "es", level: "intermediate", goal: "fluent" });
    expect(es[0]!.note).toContain("A ver to buy a beat");
    expect(es[15]!.note).toContain("when the plan shifts");
    const start = readFileSync("app/start/page.tsx", "utf8");
    expect(start).toContain("doneSteps(");
    expect(start).toContain('"Next up"');
    expect(start).toContain('at: "/spanish/esh35" }');
  });
});

describe("scene warm-up and calm mode (17 Dec)", () => {
  it("checks the aim phrase against what you said, ignoring accents and … gaps", async () => {
    const { aimUsed } = await import("../lib/roleplay");
    expect(aimUsed("¿Puedes revisar la cuenta?", ["vale puedes revisar la cuenta por favor"])).toBe(true);
    expect(aimUsed("Quiero el…, por favor.", ["quiero el pescado por favor"])).toBe(true);
    expect(aimUsed("Me ha surgido algo", ["no puedo ir"])).toBe(false);
  });
  it("offers calm or curveballs, and a warm-up aim, on the scene's start screen", () => {
    const rp = readFileSync("components/RolePlay.tsx", "utf8");
    expect(rp).toContain("if (calm) turns = turns.filter((x) => !x.curve);");
    expect(rp).toContain("t.withCurves");
    expect(rp).toContain("t.aimDone(aim)");
  });
});

describe("quick wins (17 Dec, late): say it smoother, 60 seconds no prep", () => {
  it("builds a rapid-fire round of short B1–B2 sentences for each course", async () => {
    const { quickPool, quickRound } = await import("../lib/quickdrill");
    for (const c of ["es", "en"] as const) {
      expect(quickPool(c).length, c).toBeGreaterThan(30);
      const r = quickRound(c, 20, 42);
      expect(r).toHaveLength(20);
      expect(new Set(r.map((x) => x.cue)).size).toBeGreaterThan(15);
      expect(r.every((x) => x.answers[0]!.split(/\s+/).length <= 9)).toBe(true);
    }
    expect(readFileSync("components/RolePlay.tsx", "utf8")).toContain("Say it again, smoother");
    expect(readFileSync("app/start/page.tsx", "utf8")).toContain('href: "/sesenta?c=es"');
  });
});

describe("interruptions and the remixed dinner (17 Dec, midnight)", () => {
  it("remixes the dinner with one meal twist and one bill twist, different with a different seed, all answerable", async () => {
    const { remixTurns, withCutIn, judge, OK, cueFor } = await import("../lib/roleplay");
    const { TWISTS, CUTIN } = await import("../content/remix");
    const { ROLEPLAYS } = await import("../content/roleplays");
    const { MEANS } = await import("../content/scene-meanings");
    for (const lang of ["es", "en"] as const) {
      const dinner = ROLEPLAYS.find((r) => r.lang === lang)!;
      const a = remixTurns(dinner.turns, TWISTS[lang], 7);
      expect(a.length).toBe(dinner.turns.length + 2);
      expect(a.at(-1)).toEqual(dinner.turns.at(-1));
      const seen = new Set<string>();
      for (let s = 1; s < 40; s++) seen.add(remixTurns(dinner.turns, TWISTS[lang], s * 9973).map((x) => x.say).join("|"));
      expect(seen.size).toBeGreaterThan(3);
      for (const t of [...TWISTS[lang], CUTIN[lang].staff, CUTIN[lang].back, CUTIN[lang].phone]) {
        for (const x of cueFor(t).examples) {
          expect(judge(t, x).score, x).toBeGreaterThanOrEqual(OK);
          expect(MEANS[lang][x], x).toBeTruthy();
        }
      }
      const cut = withCutIn(dinner.turns, CUTIN[lang], true);
      expect(cut[2]).toBe(CUTIN[lang].staff);
      expect(cut[3]).toBe(CUTIN[lang].back);
      expect(withCutIn(dinner.turns, CUTIN[lang], false)[2]).toBe(CUTIN[lang].phone);
    }
  });
});

describe("four more B1–B2 modules (18 Dec)", () => {
  it("requests, word rescue, reading the room and real-life problems exist on both tracks, with scenes and tones", async () => {
    const { judge, toneOf, OK } = await import("../lib/roleplay");
    for (const id of ["esh38", "esh39", "esh40", "esh41"]) expect(ES_TIPS.find((l) => l.id === id)?.recap?.ojo, id).toBeTruthy();
    for (const id of ["enh44", "enh45", "enh46", "enh47"]) expect(EN_TIPS.find((l) => l.id === id)?.recap?.ojo, id).toBeTruthy();
    for (const id of ["esh38", "esh39", "esh40", "esh41", "enh44", "enh45", "enh46", "enh47"]) {
      const c = sceneFor(id)!.turns.find((t) => t.curve)!;
      expect(c.tones?.map((x) => x.tone), id).toEqual(["polite", "firm", "casual"]);
      for (const x of c.tones!) {
        expect(judge(c, x.say).score, `${id}: ${x.say}`).toBeGreaterThanOrEqual(OK);
        expect(toneOf(c, x.say)?.tone, `${id}: ${x.say}`).toBe(x.tone);
      }
    }
  });
});

describe("stages, phone, chat flow, making your case, hooks and the gauntlet (18 Dec, night)", () => {
  it("both paths come in three stages with five, six and five steps", () => {
    for (const learn of ["es", "en"] as const) {
      const steps = pathForStages({ learn, level: "intermediate", goal: "conversation" });
      const starts = steps.map((s, i) => (s.stage ? i : -1)).filter((i) => i >= 0);
      expect(starts, learn).toEqual([0, 5, 11]);
      expect(steps[15]!.href).toMatch(/dinner-/);
      expect(steps[14]!.href).toMatch(/gauntlet-/);
    }
  });
  it("the new hacks have scenes with three tones, and the gauntlet is all curveballs after the order", async () => {
    const { judge, toneOf, OK } = await import("../lib/roleplay");
    const { rolePlay } = await import("../content/roleplays");
    for (const id of ["esh42", "esh43", "esh44", "esh45", "enh48", "enh49", "enh50", "enh51"]) {
      const c = sceneFor(id)!.turns.find((t) => t.curve)!;
      for (const x of c.tones!) {
        expect(judge(c, x.say).score, `${id}: ${x.say}`).toBeGreaterThanOrEqual(OK);
        expect(toneOf(c, x.say)?.tone).toBe(x.tone);
      }
    }
    for (const id of ["gauntlet-es", "gauntlet-en"]) {
      const g = rolePlay(id)!;
      expect(g.turns.filter((t) => t.curve).length, id).toBe(4);
      expect(g.turns[0]!.curve).toBeFalsy();
    }
  });
});

describe("word by word, two kinds of Watch out, clear speed (18 Dec, night)", () => {
  it("every intermediate hack's cheat sheet can be read word by word, with no grammar words", () => {
    const ids = [...Array.from({ length: 12 }, (_, i) => `esh${34 + i}`), ...Array.from({ length: 12 }, (_, i) => `enh${40 + i}`)];
    for (const id of ids) {
      const l = [...ES_TIPS, ...EN_TIPS].find((x) => x.id === id)!;
      const rows = (l as { card: { rows: { lit?: string }[] } }).card.rows;
      for (const r of rows) {
        expect(r.lit, id).toBeTruthy();
        expect(r.lit!).not.toMatch(/subjunctive|infinitive|gerund|verb|noun|pronoun|subjuntivo|infinitivo|verbo|pronombre/i);
      }
    }
    expect(readFileSync("components/TipCard.tsx", "utf8")).toContain('className="tiplit"');
  });
  it("every intermediate Watch out is either tone or how it's built, and scenes offer a clearer speed", () => {
    for (const learn of ["es", "en"] as const)
      for (const s of pathForStages({ learn, level: "intermediate", goal: "conversation" }).slice(0, 16)) expect(["tone", "built"], s.href).toContain(s.ojoKind);
    const rp = readFileSync("components/RolePlay.tsx", "utf8");
    expect(rp).toContain('"loopdeck.rp.clear"');
    expect(rp).toContain("rate * 0.8");
  });
});

describe("audit fixes (18 Dec, night)", () => {
  it("voice commands work the same on both tracks, and a real answer is never taken as a command", async () => {
    const { voiceCommand } = await import("../lib/drill");
    expect(voiceCommand("otra vez")).toBe("again");
    expect(voiceCommand("más despacio")).toBe("slower");
    expect(voiceCommand("skip")).toBe("skip");
    expect(voiceCommand("salta")).toBe("skip");
    expect(voiceCommand("quiero el pollo por favor")).toBeNull();
    const es = readFileSync("components/SpanishPlayer.tsx", "utf8");
    expect(es).toContain("voiceCommand(heard.text)");
    expect(es).toContain("r.score < PHRASE.near");
  });
  it("players never get machine-translated, no flat white is left, Lesson 1 recordings are opt-in, Mate is hidden while off", async () => {
    for (const f of ["components/Player.tsx", "components/SpanishPlayer.tsx", "components/RolePlay.tsx"]) expect(readFileSync(f, "utf8"), f).toContain('translate="no"');
    const { execSync } = await import("node:child_process");
    const left = execSync("grep -rniI 'flat white' app components lib content || true", { encoding: "utf8" })
      .split("\n")
      .filter((l: string) => l && !/keys: \[\[/.test(l));
    expect(left).toEqual([]);
    expect(readFileSync("components/Player.tsx", "utf8")).toContain("keepsCapsule()");
    expect(readFileSync("components/SiteHeader.tsx", "utf8")).toContain('{mate && <a href="/mate">');
    for (const f of ["app/privacidad/page.tsx", "content/packs2.ts"]) expect(readFileSync(f, "utf8")).not.toMatch(/no sale de tu móvil|nunca sale de él/);
  });
});

describe("one door on both homes (18 Dec)", () => {
  it("one start button in the hero, and the extra tools wait in a single Extras drawer", () => {
    for (const f of ["app/page.tsx", "app/spanish/page.tsx"]) {
      const s = readFileSync(f, "utf8");
      expect(s.match(/className="btn big"/g)?.length, f).toBe(1);
      expect(s, f).toContain('<details className="extras">');
      const drawer = s.slice(s.indexOf('<details className="extras">'), s.indexOf("</details>", s.indexOf('<details className="extras">')));
      for (const tool of ["/calentamiento", "/frases", "/sesenta", "/escenas", "/roleplay/dinner-"]) expect(drawer, `${f}: ${tool}`).toContain(tool);
      expect(s, f).not.toContain('className="scenebanner"');
    }
  });
});

describe("the 1-minute call (18 Dec)", () => {
  it("picks the opener, the curveball and the last line, with a starter pill, for every hack with a scene", async () => {
    const { callTurns, starter, callSummary } = await import("../lib/call");
    for (const s of EXTENSIONS.filter((r) => r.hack)) {
      const t = callTurns(s);
      expect(t.length, s.id).toBeGreaterThanOrEqual(2);
      expect(t[0], s.id).toBe(s.turns[0]);
      if (s.turns.some((x) => x.curve)) expect(t.some((x) => x.curve), s.id).toBe(true);
      for (const x of t) expect(starter(x.answers[0]!).endsWith("…"), s.id).toBe(true);
    }
    expect(starter("Lo siento, pero el sábado no puedo")).toBe("Lo siento…");
    expect(starter("Soy Sam")).toBe("Soy…");
    expect(callSummary(["memory", "helped", "memory"], "en")).toContain("2 of 3");
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    expect(c).toContain('translate="no"');
    expect(c).not.toMatch(/getUserMedia\(\{[^}]*video/);
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8")).toContain("<CallCard id={l.id}");
    expect(readFileSync("components/CallCard.tsx", "utf8")).toContain("/llamada/");
  });
});

describe("the 1-minute call, polished (18 Dec)", () => {
  it("rings, guards against echo, forgives silence, falls back when the mic dies, goes cold on a return visit, and remembers the best call", () => {
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    for (const x of ["ring()", "hangUpClick()", "await wait(450, ts)", "FATAL_MIC.includes(error)", "!heard.length", "setShowPill(!cold && (len === 1 || i === 0))", "noteTrouble(", "saveCall(hackId"]) expect(c, x).toContain(x);
  });
  it("keeps the best call, not the latest", async () => {
    const store: Record<string, string> = {};
    (globalThis as { localStorage?: unknown }).localStorage = { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => void (store[k] = v), removeItem: (k: string) => void delete store[k] };
    const { saveCall, loadCall } = await import("../lib/call");
    saveCall("esh38", { memory: 3, of: 3, at: "x" });
    saveCall("esh38", { memory: 1, of: 3, at: "y" });
    expect(loadCall("esh38")?.memory).toBe(3);
  });
});

describe("calls of 1, 3 and 5 minutes (18 Dec)", () => {
  it("1 minute is three lines, 3 minutes the whole scene plus a phone interruption, 5 minutes chains two more scenes, capped", async () => {
    const { callPlan, relatedScenes } = await import("../lib/call");
    for (const s of EXTENSIONS.filter((r) => r.hack)) {
      const one = callPlan(s, 1), three = callPlan(s, 3), five = callPlan(s, 5, relatedScenes(s, EXTENSIONS));
      expect(one.length, s.id).toBeLessThanOrEqual(3);
      expect(three.length, s.id).toBe(s.turns.length + (s.turns.length >= 3 ? 1 : 0));
      expect(three.some((t) => t.cutin), s.id).toBe(s.turns.length >= 3);
      expect(five.length, s.id).toBeGreaterThan(three.length);
      expect(five.length, s.id).toBeLessThanOrEqual(13);
      for (const r of relatedScenes(s, EXTENSIONS)) expect(r.lang, s.id).toBe(s.lang);
    }
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    expect(c).toContain("len === 1 || i === 0");
  });
});

describe("the call feels like a call (18 Dec)", () => {
  it("has Calling…, a clock, expressions by state, Repeat / Skip / End in a thumb bar, a missed-line recap and street speed", () => {
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    for (const x of ['t.calling', 'padStart(2, "0")', "call-video is-${state || \"idle\"}", 'control("repeat")', 'control("skip")', "retry(i)", "hearIt(i)", "run(true)", "street ? 1.1 : (embedded?.rate ?? 0.9)"]) expect(c, x).toContain(x);
    // Street speed and repeats never touch the best-call badge.
    expect(c).toContain("if (len === 1 && !street) saveCall");
    const css = readFileSync("app/globals.css", "utf8");
    expect(css).toContain(".call-video.is-calling .callchar");
    expect(css).toContain(".call-bar");
  });
});

describe("save from the call (18 Dec)", () => {
  it("a ☆ on the answer you were shown and on every line of the end screen, with its meaning", () => {
    const c = readFileSync("components/CallFinale.tsx", "utf8");
    expect(c.match(/onClick=\{\(\) => pin\(/g)?.length).toBe(2);
    expect(c).toContain("toggleClutch({ lang: play.lang, say, means: means[say]");
    expect(readFileSync("app/llamada/[id]/page.tsx", "utf8")).toContain("MEANS[s.lang][a]");
  });
});

describe("level up the basics (18 Dec)", () => {
  it("8 beginner hacks on each course get a B1–B2 version with a scene, tones, a cheat sheet and word-by-word, linked both ways", async () => {
    const { LEVEL_UP, LEVEL_FROM } = await import("../content/levelup");
    const { judge, toneOf, OK } = await import("../lib/roleplay");
    expect(Object.keys(LEVEL_UP).length).toBeGreaterThanOrEqual(70);
    for (const [from, to] of Object.entries(LEVEL_UP)) {
      const all = [...ES_TIPS, ...EN_TIPS] as { id: string; recap?: { ojo: string }; card?: { rows: { lit?: string }[] } }[];
      expect(all.some((x) => x.id === from), from).toBe(true);
      const l = all.find((x) => x.id === to)!;
      expect(l, to).toBeTruthy();
      expect(l.recap?.ojo, to).toBeTruthy();
      for (const r of l.card!.rows) expect(r.lit, to).toBeTruthy();
      expect(LEVEL_UP[LEVEL_FROM[to]!]).toBe(to);
      const c = sceneFor(to)!.turns.find((t) => t.curve)!;
      for (const x of c.tones!) {
        expect(judge(c, x.say).score, `${to}: ${x.say}`).toBeGreaterThanOrEqual(OK);
        expect(toneOf(c, x.say)?.tone, `${to}: ${x.say}`).toBe(x.tone);
      }
    }
    for (const f of ["app/lesson/[id]/page.tsx", "app/spanish/[id]/page.tsx"]) expect(readFileSync(f, "utf8")).toContain("LEVEL_UP[l.id]");
    const learner = [...ES_TIPS.filter((x) => Number(x.id.slice(3)) >= 46 && Number(x.id.slice(3)) <= 63).map((x) => JSON.stringify(x.card) + x.goal), ...EN_TIPS.filter((x) => Number(x.id.slice(3)) >= 52).map((x) => JSON.stringify((x as { card?: unknown }).card))].join(" ");
    expect(learner).not.toMatch(/subjunctive|reflexive|pronoun|infinitive|imperfect|pluperfect|subjuntivo|reflexivo|pronombre|infinitivo|pretérito/i);
  });
});

describe("every level's path looks like the beginner's (18 Dec)", () => {
  it("uses the same staged boxes, numbered circles, next-up badge and big start button", async () => {
    const { readFileSync } = await import("node:fs");
    const c = readFileSync("app/start/page.tsx", "utf8");
    expect(c).toContain('className={`fpath${level === "advanced" ? " pro" : ""}`}'); // advanced adds a "pro" look (18 Dec)
    expect(c).toContain("fstep pic ${state}");
    expect(c).toContain('className="btn fgo"');
    expect(c).not.toContain('className="links"');
  });
});
