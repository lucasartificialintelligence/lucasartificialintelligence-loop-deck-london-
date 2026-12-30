/**
 * Content checks (30 Dec, the third 30 #28): run on every deploy, across everything learners see. Banned names, doses,
 * the honest microphone wording, line length for each stage, and parity between the two courses.
 */
import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PRINTABLES, phrasesOf } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { BRANCHES } from "@/content/more-2";
import { FIXES, MESSAGES, STRESS, SWAPS, STORIES, WHY, WORK } from "@/content/more-3";
import { parity } from "@/lib/quality";

const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : /\.(ts|tsx)$/.test(f) ? [join(d, f)] : []));
const files = [...walk("app"), ...walk("components"), ...walk("content")];
// Comments are for developers; the checks look at what ships as text.
const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
const text = files.map((f) => [f, strip(readFileSync(f, "utf8"))] as const);

describe("content checks on every deploy", () => {
  it("never names Duolingo or Michel Thomas", () => {
    for (const [f, s] of text) expect(s, f).not.toMatch(/duolingo|michel thomas/i);
  });
  it("no medical doses anywhere a learner reads", () => {
    for (const [f, s] of text.filter(([f]) => f.startsWith("content"))) expect(s, f).not.toMatch(/\b\d+\s?(mg|ml)\b|every \d+ hours|cada \d+ horas|tablets a day|pastillas al día/i);
  });
  it("never claims the voice never leaves the phone, or that nothing is recorded", () => {
    for (const [f, s] of text) expect(s, f).not.toMatch(/never leaves (the|your) phone|nunca sale del (móvil|teléfono)|nothing (you say )?is recorded/i);
  });
  it("A1 lines stay short enough to say in one breath (16 words at most)", () => {
    const a1 = [...PRINTABLES.es, ...PRINTABLES.en].filter((p) => p.level === "A1").flatMap((p) => phrasesOf(p).map((l) => [p.id, l] as const));
    for (const [id, l] of a1) expect(l.split(/\s+/).length, `${id}: ${l}`).toBeLessThanOrEqual(16);
    for (const s of [...SCENES.es, ...SCENES.en]) for (const st of s.steps) expect(st.you.split(/\s+/).length, `${s.id}: ${st.you}`).toBeLessThanOrEqual(20);
    for (const b of [...BRANCHES.es, ...BRANCHES.en].filter((b) => b.level === "A1")) for (const n of b.nodes) for (const o of n.options ?? []) expect(o.you.split(/\s+/).length, o.you).toBeLessThanOrEqual(12);
  });
  it("the third 30's drills mirror across the two courses", () => {
    // Why cards follow each course's own slips, so their numbers differ by design.
    for (const r of parity().filter((r) => !r.what.startsWith("Why cards"))) expect(r.en, r.what).toBe(r.es);
    expect(SWAPS.es.map((s) => s.swaps.length)).toEqual(SWAPS.en.map((s) => s.swaps.length));
    expect(STRESS.es.length).toBe(STRESS.en.length);
    expect(FIXES.es.length).toBe(FIXES.en.length);
    expect(MESSAGES.es.length).toBe(MESSAGES.en.length);
    expect(STORIES.es.length).toBe(STORIES.en.length);
    expect(WORK.es.map((w) => w.id)).toEqual(WORK.en.map((w) => w.id));
  });
  it("stress answers point at a real word; why cards have three lines each", () => {
    for (const c of ["es", "en"] as const) {
      for (const s of STRESS[c]) expect(s.line.split(" ")[s.stress], s.line).toBeTruthy();
      for (const [t, w] of Object.entries(WHY[c])) expect(w.say, t).toHaveLength(3);
    }
  });
  it("the front-desk packs give no medical advice and send emergencies to the right number", () => {
    const r = WORK.es.find((w) => w.id === "reception")!;
    expect(JSON.stringify(r)).toContain("112");
    expect(JSON.stringify(WORK.en.find((w) => w.id === "reception"))).toContain("999");
    for (const w of [...WORK.es, ...WORK.en].filter((w) => w.id === "reception")) expect(w.note).toMatch(/medical advice|consejos médicos/);
  });
  it("no invented names collide with a pupil-name field: seat numbers only on teacher tools", () => {
    for (const f of ["components/TeacherMore.tsx", "components/TeacherMore3.tsx"]) expect(readFileSync(f, "utf8"), f).not.toMatch(/pupil'?s? name"|placeholder=\{?["'](pupil|student|alumno) name/i);
  });
});
