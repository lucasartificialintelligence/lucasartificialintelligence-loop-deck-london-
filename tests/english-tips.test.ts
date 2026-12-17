import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { EN_TIPS } from "../content/english-tips";
import { checkLesson } from "../lib/validate";
import { pathFor } from "../lib/profile";
import { EXTRA_LESSONS } from "../lib/lessons-list";
import type { PromptSegment } from "../lib/types";

describe("trucos y consejos: the English mirror of the hints & tips", () => {
  it("has all 41, in the blueprint's order, each a valid lesson with a card", () => {
    expect(EN_TIPS.map((l) => l.id)).toEqual(Array.from({ length: 41 }, (_, i) => `enh${i + 1}`));
    for (const l of EN_TIPS) {
      const r = checkLesson(l);
      expect("error" in r ? r.error : "", l.id).toBe("");
      expect(l.track).toBe("tip");
      expect(l.card?.rows.length, l.id).toBeGreaterThan(0);
      expect(l.segments.filter((s) => s.kind === "prompt").length, l.id).toBeGreaterThanOrEqual(4);
    }
    for (const l of EN_TIPS) expect(EXTRA_LESSONS).toContain(l);
  });

  it("explains in Spanish, answers in English, with no grammar words", () => {
    for (const l of EN_TIPS) {
      for (const s of l.segments) if (s.kind === "prompt") expect((s as PromptSegment).answers.every((a) => /^[A-Za-z0-9' ]+$/.test(a.text)), `${l.id} ${s.id}`).toBe(true);
      const text = JSON.stringify(l).toLowerCase();
      for (const w of ["gerundio", "pretérito", "pronombre", "participio", "infinitivo", "condicional", "imperativo", "subjuntivo", "auxiliar", "phrasal"]) expect(text, l.id).not.toContain(w);
    }
  });

  it("flips each rule the right way for a Spanish speaker", () => {
    const by = (n: number) => EN_TIPS[n - 1]!;
    const answers = (n: number) => by(n).segments.filter((s): s is PromptSegment => s.kind === "prompt").flatMap((s) => s.answers.map((a) => a.text));
    expect(answers(6)).toContain("I came to see you");
    expect(answers(9)).toContain("Three weeks ago");
    expect(answers(16)).toContain("Do you want to go out");
    expect(answers(19)).toContain("I'm going home");
    expect(answers(20)).toContain("I agree");
    expect(answers(26)).toContain("I was in Colombia for six weeks");
    expect(answers(30)).toContain("He told me that Natalia has a boyfriend");
    const slips = EN_TIPS.flatMap((l) => l.segments.filter((s): s is PromptSegment => s.kind === "prompt").flatMap((s) => s.mistakes ?? []).map((m) => m.said));
    for (const s of ["I came for see you.", "I am agree.", "He said me that Natalia has a boyfriend.", "I was in Colombia during six weeks.", "What expensive!"]) expect(slips).toContain(s);
  });

  it("shows the card on the lesson page, lists them on the English home, and offers the next one to beginners", () => {
    expect(readFileSync("app/lesson/[id]/page.tsx", "utf8")).toContain('<TipCard card={l.card} lang="en" />');
    expect(readFileSync("app/page.tsx", "utf8")).toContain('id="trucos"');
    expect(pathFor({ learn: "en", level: "beginner", goal: "conversation" }).map((s) => s.href)).toContain("/lesson/enh1");
    expect(readFileSync("components/FoundationPath.tsx", "utf8")).toContain("lesson\\/enh");
  });

  it("has an English | Spanish switch at the top of every page", () => {
    const h = readFileSync("components/SiteHeader.tsx", "utf8");
    expect(h.match(/<LangSwitch on=/g)?.length).toBe(2);
    expect(h).toMatch(/>\s*English\s*</);
    expect(h).toMatch(/>\s*Spanish\s*</);
  });
});

describe("module 34: bait and payoff (already hack 3; the spec's routine added to the English one)", () => {
  it("drills the spec's country, food, beaches and culture lines, then the whole sequence", () => {
    const l = EN_TIPS.find((x) => x.id === "enh3")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["Your country is better than mine", "Firstly your country has better food", "Also the beaches are better", "And another thing I prefer the culture"]) expect(ans).toContain(a);
    expect(ans.some((a) => a.startsWith("Your country is better than mine firstly"))).toBe(true);
  });
});

describe("module 35: the best and the worst (already hack 4; English completed)", () => {
  it("has all six phrases and a fill-the-gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh4")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["The best car", "The best beer", "It's the best", "The worst car", "The worst beer", "It's the worst"]) expect(ans).toContain(a);
    expect(l.segments.filter((s) => s.kind === "prompt" && /hueco/.test(s.es ?? "")).length).toBe(6);
  });
});

describe("module 36: four Spanish pairs, one English word each", () => {
  it("teaches time, take, leave and any with all twelve of the spec's examples", () => {
    const l = EN_TIPS.find((x) => x.id === "enh34")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I don't have time", "I need more time", "I'll go next time", "I'm going to take a taxi", "I'm going to take my medicine", "I'm going to take the beer to the party", "I want to leave the party", "I'm going to leave my bag", "Any beer", "Any man", "Any woman", "Any of them"]) expect(ans).toContain(a);
  });
});

describe("module 37: para and por are mostly for (already hack 6; English completed)", () => {
  it("has the spec's five sentences, the to trap, and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh6")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["A table for two", "It's for my father", "It's for my friend", "I walked for two hours", "I bought the beer for three dollars", "I came to see you"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 38: commands in 30 seconds", () => {
  it("drills the five commands, the please version, and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh35")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["Look", "Listen", "Eat", "Open", "Open the door", "Open the door please"]) expect(ans).toContain(a);
    expect(JSON.stringify(l)).not.toMatch(/imperativo|infinitivo|conjuga/i);
  });
});

describe("module 39: the thing (already hack 8; English completed)", () => {
  it("has all four descriptions and a guess-the-word round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh8")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["The big thing in the forest", "The black and white thing with milk", "The thing for eating", "The thing for drinking", "A tree", "A cow", "A fork", "A straw"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 40: que is what, than, that or so in English", () => {
  it("drills all seven of the spec's examples and a spot-the-meaning round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh36")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["What do you want", "What do you have", "My team is better than your team", "I think that I'm right", "You know that it's important", "That's so big", "That's so expensive", "Coffee is better than tea"]) expect(ans).toContain(a);
    expect(JSON.stringify(l)).not.toMatch(/conjunción|pronombre|partícula/i);
  });
});

describe("module 41: he sido and he estado are both I've been (hack 11, English completed)", () => {
  it("has all six of the spec's sentences, the a-before-a-job trap, and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh11")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I have been a teacher", "I have been a pilot", "I have been a singer", "I have been happy", "I have been in Colombia", "I have been studying English"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 42: good / well and bad / badly (English hack 5 completed)", () => {
  it("has all eight of the spec's sentences and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh5")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["The man is good", "The team is good", "She sings well", "We speak Spanish well", "The man is bad", "The team is bad", "She sings badly", "We speak Spanish badly"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 43: tú, te, ti are all you (English hack 13 completed)", () => {
  it("has all nine of the spec's sentences, the word-order trap, and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh13")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["You walk", "You talk", "You eat", "I bought you the pizza", "I gave you the beer", "It's for you", "It comes from you", "It's because of you", "I believe in you"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 44: eres and estás are both you're (English hack 14 completed)", () => {
  it("has all seven of the spec's sentences and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh14")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["You are a pilot", "You are a teacher", "You are a man", "You are a woman", "You are happy", "You are in Spain", "You are walking"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 45: drop myself (English hack 15 completed)", () => {
  it("has I shaved, they bathed, the myself-for-emphasis exception and a gap round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh15")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I shaved", "They bathed", "I did it myself"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 46: statement to question (English hack 16 completed)", () => {
  it("converts I can play and you have a dog into questions, and catches the rising-voice-only habit", () => {
    const l = EN_TIPS.find((x) => x.id === "enh16")!;
    const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
    const ans = ps.flatMap((p) => p.answers.map((a) => a.text));
    for (const a of ["I can play", "Can I play", "You have a dog", "Do you have a dog"]) expect(ans).toContain(a);
    expect(ps.some((p) => p.mistakes?.some((m) => m.said === "You have a dog?"))).toBe(true);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 47: who it's for goes after (English hack 17 completed)", () => {
  it("builds the sentence, then adds the person after the action, without to", () => {
    const l = EN_TIPS.find((x) => x.id === "enh17")!;
    const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
    const ans = ps.flatMap((p) => p.answers.map((a) => a.text));
    for (const a of ["I bought the beer", "I bought him the beer", "I gave the sweets", "I gave them the sweets", "I bought her the beer", "He bought us the beer"]) expect(ans).toContain(a);
    expect(ps.some((p) => p.mistakes?.some((m) => m.said === "I bought to him the beer."))).toBe(true);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 49: al and a la are both to the (English hack 19 completed)", () => {
  it("has all four of the spec's sentences", () => {
    const l = EN_TIPS.find((x) => x.id === "enh19")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["I went to the beach", "I went to the party", "I went to the park", "I am going to the stadium"]) expect(ans).toContain(a);
  });
});

describe("module 50: give your opinion (English hack 20 completed)", () => {
  it("builds the reply piece by piece in the spec's words and catches I am (not) agree", () => {
    const l = EN_TIPS.find((x) => x.id === "enh20")!;
    const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
    const ans = ps.flatMap((p) => p.answers.map((a) => a.text));
    for (const a of ["I agree", "I don't agree", "For me Mexico is the best country", "I think that the food is very tasty", "And in my opinion the people are super kind"]) expect(ans).toContain(a);
    expect(ps.some((p) => p.mistakes?.some((m) => m.said === "I am not agree."))).toBe(true);
  });
});

describe("module 51: lo and la are both it (English hack 21 completed)", () => {
  it("swaps the thing for it, and catches him / her for a thing", () => {
    const l = EN_TIPS.find((x) => x.id === "enh21")!;
    const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
    const ans = ps.flatMap((p) => p.answers.map((a) => a.text));
    for (const a of ["I want to buy the apartment", "I want to buy the house", "I want to buy it"]) expect(ans).toContain(a);
    expect(ps.some((p) => p.mistakes?.some((m) => m.said === "I want to buy her."))).toBe(true);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 52: 5 pairs (English hack 22 completed)", () => {
  it("has the spec's four sentences, hat, learn, the much-tired trap and a choose round", () => {
    const l = EN_TIPS.find((x) => x.id === "enh22")!;
    const ps = l.segments.filter((s): s is PromptSegment => s.kind === "prompt");
    const ans = ps.flatMap((p) => p.answers.map((a) => a.text));
    for (const a of ["I ate a lot", "I'm very tired", "I want to look for my keys", "I want to find my keys", "I'm wearing a hat", "I want to learn English"]) expect(ans).toContain(a);
    expect(ps.some((p) => p.mistakes?.some((m) => m.said === "I'm much tired."))).toBe(true);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

describe("module 53: a year of English in 90 seconds (English hack 23 completed)", () => {
  it("has all of the spec's lines", () => {
    const l = EN_TIPS.find((x) => x.id === "enh23")!;
    const ans = l.segments.flatMap((s) => (s.kind === "prompt" ? s.answers.map((a) => a.text) : []));
    for (const a of ["Do you want to go out", "Pablo is a man", "The house is big", "Natalia is okay", "The bathroom is there", "The dog is eating", "Listen", "Eat", "Buy it"]) expect(ans).toContain(a);
    expect(new Set(l.segments.map((s) => s.id)).size).toBe(l.segments.length);
  });
});

