/**
 * "Just this bit" (20 Dec): when an answer was mostly right but one or two words didn't come out, practise only those
 * words instead of the whole sentence again. Finds the shortest stretch of the answer that covers the missed words
 * (three words at most, so it stays a "bit"); null when the answer was right, or too much of it went wrong to help.
 */
export type WordMark = { word: string; status: "ok" | "near" | "missed" };

export function missedBit(marks: WordMark[]): string | null {
  const bad = marks.map((m, i) => (m.status === "ok" ? -1 : i)).filter((i) => i >= 0);
  if (!bad.length || bad.length > 2 || marks.length < 3) return null;
  const from = bad[0]!;
  const to = bad[bad.length - 1]!;
  if (to - from + 1 > 3) return marks[from]!.word;
  // One missed word on its own is hard to say naturally: take its neighbour too (the word after, or before at the end).
  if (from === to) return from < marks.length - 1 ? `${marks[from]!.word} ${marks[from + 1]!.word}` : `${marks[from - 1]!.word} ${marks[from]!.word}`;
  return marks.slice(from, to + 1).map((m) => m.word).join(" ");
}
