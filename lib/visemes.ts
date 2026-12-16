/**
 * Mouth shapes (visemes) from the words being spoken: the device voice says which word it is on, and each word's
 * letters give a short run of shapes. Not phoneme recognition: a readable, honest approximation that shows the
 * shapes Spanish doesn't use (th between the teeth, f/v on the lip, the round oo, the wide ee).
 */
export type Viseme = "rest" | "open" | "wide" | "round" | "th" | "fv" | "closed";

export function visemesOf(word: string): Viseme[] {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const out: Viseme[] = [];
  for (let i = 0; i < w.length && out.length < 6; i++) {
    const c = w[i]!;
    const two = w.slice(i, i + 2);
    if (two === "th") {
      out.push("th");
      i++;
    } else if (two === "oo" || two === "ou" || two === "ow") {
      out.push("round");
      i++;
    } else if (c === "f" || c === "v") out.push("fv");
    else if (c === "m" || c === "b" || c === "p") out.push("closed");
    else if (c === "o" || c === "u" || c === "w") out.push("round");
    else if (c === "a") out.push("open");
    else if (c === "e" || c === "i" || c === "y") out.push("wide");
  }
  return out.length ? out : ["open"];
}

/** The word a voice is on, from the character index the device reports. */
export function wordAt(text: string, charIndex: number): string {
  const rest = text.slice(charIndex);
  return (rest.match(/^[\p{L}']+/u) || [""])[0];
}
