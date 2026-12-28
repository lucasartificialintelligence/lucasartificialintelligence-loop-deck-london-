"use client";
/**
 * Make your own (28 Dec, #29 and #30): a teacher types their own phrases and gets a print-ready sheet in one of the
 * cut-and-make formats, or leaves boxes empty for a blank template to fill in by hand. The draft is kept on this device
 * only. A sheet like this carries the teacher's words, not a pupil's.
 */
import { useEffect, useMemo, useState } from "react";
import MakeSheet from "@/components/MakeSheet";
import { MakePrint } from "@/components/MakePlay";
import type { Printable } from "@/content/printables";

type Kind = "cube" | "spinner" | "dominoes" | "bingo" | "cards" | "labels" | "tents";
const KEY = "loopdeck.make.draft";
const SIZES: Record<Kind, number> = { cube: 6, spinner: 8, dominoes: 8, bingo: 16, cards: 12, labels: 18, tents: 4 };

export default function MakeCreate({ course }: { course: "en" | "es" }) {
  const ui = course === "es" ? "en" : "es";
  const en = ui === "en";
  const [kind, setKind] = useState<Kind>("spinner");
  const [title, setTitle] = useState("");
  const [frame, setFrame] = useState("");
  const [text, setText] = useState("");
  const [canNow, setCanNow] = useState("");
  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(`${KEY}.${course}`) || "null") as { kind: Kind; title: string; frame: string; text: string; canNow: string } | null;
      if (d) (setKind(d.kind), setTitle(d.title), setFrame(d.frame), setText(d.text), setCanNow(d.canNow));
    } catch {
      /* private mode */
    }
  }, [course]);
  useEffect(() => {
    try {
      localStorage.setItem(`${KEY}.${course}`, JSON.stringify({ kind, title, frame, text, canNow }));
    } catch {
      /* private mode */
    }
  }, [kind, title, frame, text, canNow, course]);

  const lines = text.split("\n").map((l) => l.trim());
  const n = SIZES[kind];
  const at = (i: number) => lines[i] ?? "";
  const pair = (i: number): [string, string] => {
    const [a = "", b = ""] = at(i).split("|").map((x) => x.trim());
    return [a, b];
  };
  const piece = useMemo<Printable>(() => {
    const base = { id: `${course}-custom`, topic: "classroom" as const, level: "A1" as const, icon: "✏️", title: { en: title || "My sheet", es: title || "Mi hoja" }, canNow: canNow || (en ? "…" : "…"), sound: "" };
    const list = (k: number) => Array.from({ length: k }, (_, i) => at(i));
    switch (kind) {
      case "cube":
        return { ...base, kind: "cube", faces: Array.from({ length: 6 }, (_, i) => pair(i)) };
      case "spinner":
        return { ...base, kind: "spinner", frame: frame || "___", items: list(8) };
      case "dominoes":
        return { ...base, kind: "dominoes", pairs: Array.from({ length: 8 }, (_, i) => pair(i)) };
      case "bingo":
        return { ...base, kind: "bingo", words: list(16) };
      case "cards":
        return { ...base, kind: "grid", style: "card", cols: 3, rows: 4, cards: Array.from({ length: 12 }, (_, i) => ({ lines: [pair(i)[0], pair(i)[1]].filter(Boolean) })) };
      case "labels":
        return { ...base, kind: "grid", style: "label", cols: 3, rows: 6, cards: list(18).map((t) => ({ lines: [t] })) };
      case "tents":
        return {
          ...base,
          kind: "tents",
          cards: Array.from({ length: 4 }, (_, i) => {
            const [role = "", ...rest] = at(i).split("|").map((x) => x.trim());
            return { role, situation: "", lines: rest.slice(0, 4), goal: "" };
          }),
        };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, title, frame, text, canNow, course]);

  const hint: Record<Kind, string> = en
    ? {
        cube: "6 lines: question | follow-up",
        spinner: "8 lines: one word or phrase each (and the sentence above, with ___ for the gap)",
        dominoes: "8 lines: question | answer (the cards link up into a loop)",
        bingo: "16 lines: one word or phrase each",
        cards: "12 lines: front | gloss (optional)",
        labels: "18 lines: one label each",
        tents: "4 lines: role | line 1 | line 2 | line 3 | line 4",
      }
    : {
        cube: "6 líneas: pregunta | pregunta siguiente",
        spinner: "8 líneas: una palabra o frase cada una (y la frase de arriba, con ___ para el hueco)",
        dominoes: "8 líneas: pregunta | respuesta (las tarjetas forman un círculo)",
        bingo: "16 líneas: una palabra o frase cada una",
        cards: "12 líneas: frente | traducción (opcional)",
        labels: "18 líneas: una etiqueta cada una",
        tents: "4 líneas: papel | frase 1 | frase 2 | frase 3 | frase 4",
      };
  const names: Record<Kind, string> = en
    ? { cube: "🎲 Question cube", spinner: "🌀 Spinner", dominoes: "🁫 Dominoes", bingo: "🎱 Bingo", cards: "🃏 Cards", labels: "🏷️ Labels", tents: "🎭 Role cards" }
    : { cube: "🎲 Cubo", spinner: "🌀 Ruleta", dominoes: "🁫 Dominó", bingo: "🎱 Bingo", cards: "🃏 Tarjetas", labels: "🏷️ Etiquetas", tents: "🎭 Tarjetas de rol" };
  const filled = lines.filter(Boolean).length;
  return (
    <div className="mk-create">
      <div className="no-print">
        <div className="row mk-modes" role="radiogroup" aria-label={en ? "Format" : "Formato"}>
          {(Object.keys(names) as Kind[]).map((k) => (
            <button key={k} role="radio" aria-checked={kind === k} className={`rp-chip small ${kind === k ? "on" : ""}`} onClick={() => setKind(k)}>
              {names[k]}
            </button>
          ))}
        </div>
        <div className="mk-form">
          <label>
            {en ? "Title" : "Título"}
            <input value={title} maxLength={70} onChange={(e) => setTitle(e.target.value)} placeholder={en ? "e.g. At the bakery" : "p. ej. En la panadería"} />
          </label>
          {kind === "spinner" && (
            <label>
              {en ? "The sentence (use ___ for the gap)" : "La frase (usa ___ para el hueco)"}
              <input value={frame} maxLength={60} onChange={(e) => setFrame(e.target.value)} placeholder={course === "es" ? "¿Me pone ___, por favor?" : "Could I have ___, please?"} />
            </label>
          )}
          <label>
            {hint[kind]} · {filled}/{n}
            <textarea rows={9} value={text} onChange={(e) => setText(e.target.value)} lang={course} />
          </label>
          <label>
            {en ? "«I can now…» (optional)" : "«Ya sé…» (opcional)"}
            <input value={canNow} maxLength={80} onChange={(e) => setCanNow(e.target.value)} placeholder={en ? "e.g. buy bread at a bakery" : "p. ej. comprar pan en una panadería"} />
          </label>
          <p className="note">
            {en
              ? "Leave lines empty for a blank template to fill in by hand. Your draft stays on this device. Please check the language before you print."
              : "Deja líneas vacías para una plantilla en blanco que se rellena a mano. Tu borrador se queda en este dispositivo. Revisa el idioma antes de imprimir."}
          </p>
          <p className="row">
            <button className="btn ghost small" onClick={() => (setText(""), setTitle(""), setFrame(""), setCanNow(""))}>
              {en ? "Clear: start a blank template" : "Borrar: plantilla en blanco"}
            </button>
          </p>
        </div>
        <MakePrint ui={ui} />
      </div>
      <div className="mk-pages">
        <MakeSheet p={piece} ui={ui} />
      </div>
    </div>
  );
}
