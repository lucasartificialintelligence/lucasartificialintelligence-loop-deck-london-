/**
 * The alphabet, the very first step (the owner, 17 Dec: "start bit by bit… learning the alphabet in each language…
 * it's too fast, too immediate… you can't learn when you're overwhelmed"). One letter at a time, slowly: hear its name,
 * say it, hear it again. Five or six letters a session, then a listening game: hear a word spelt out letter by letter
 * and say the word.
 *
 * "en": the English alphabet, explained in Spanish, for Spanish speakers (UK names: zed, aitch).
 * "es": the Spanish alphabet, explained in English, for English speakers (with ñ).
 *
 * Checking a single letter by speech recognition is hard (the recogniser may write "B", "bee" or "be"), so each letter
 * lists what the recogniser may write for it; anything else gets a second, slower go, then moves on and comes back at the
 * end. The spelling game is checked on the word, which recognisers handle well.
 */
export type AlphaLang = "en" | "es";
/** `other`: what the recogniser writes when the learner says the letter the other language's way (an English "ay" for
 * the Spanish A), with the note that explains it: a real, common slip, not a failure to be understood. */
export type Letter = { ch: string; name: string; hint: string; heard: string[]; other?: { heard: string[]; note: string } };
export type AlphaGroup = { n: number; title: string; letters: Letter[]; words: { word: string; spelt: string[] }[] };

const L = (ch: string, name: string, hint: string, heard: string[], other?: Letter["other"]): Letter => ({ ch, name, hint, heard: [ch.toLowerCase(), ...heard], ...(other ? { other } : {}) });

/** The English alphabet for Spanish speakers: hints in Spanish, comparing with Spanish sounds. */
const EN: AlphaGroup[] = [
  {
    n: 1,
    title: "A – F",
    letters: [
      L("A", "A", "Se dice «ei», como en «day». No es la a española.", ["ay", "eh", "hey", "eight"], { heard: ["ah", "ha", "huh"], note: "Esa era la A española, «a». En inglés, la A se dice «ei», como «day»." }),
      L("B", "B", "«bi», con los labios juntos.", ["bee", "be", "bea"]),
      L("C", "C", "«si», como «see».", ["see", "sea", "si"]),
      L("D", "D", "«di».", ["dee", "de"]),
      L("E", "E", "«i» larga, como «see». ¡Ojo! Suena como la i española.", ["ee", "he", "e"], { heard: ["eh", "a"], note: "Esa era la E española, «e». En inglés, la E se dice «i» larga." }),
      L("F", "F", "«ef», igual que en español casi.", ["ef", "eff", "if"]),
    ],
    words: [
      { word: "bed", spelt: ["B", "E", "D"] },
      { word: "cafe", spelt: ["C", "A", "F", "E"] },
      { word: "face", spelt: ["F", "A", "C", "E"] },
    ],
  },
  {
    n: 2,
    title: "G – L",
    letters: [
      L("G", "G", "«dyi», como el principio de «jeans». No es «ge».", ["gee", "jee", "ji", "g"]),
      L("H", "H", "«eich». Aquí la h sí se nombra.", ["aitch", "age", "haitch", "each", "h"]),
      L("I", "I", "«ai», como «hay». ¡Ojo! No es la i española.", ["eye", "aye", "ai", "hi"], { heard: ["ee", "e", "he"], note: "Esa era la I española, «i». En inglés, la I se dice «ai», como «eye»." }),
      L("J", "J", "«dyei», como el principio de «Jake».", ["jay", "jey"]),
      L("K", "K", "«kei», como «okay» sin la o.", ["kay", "okay", "ok", "cay"]),
      L("L", "L", "«el».", ["el", "elle", "ell", "hell"]),
    ],
    words: [
      { word: "jig", spelt: ["J", "I", "G"] },
      { word: "high", spelt: ["H", "I", "G", "H"] },
      { word: "like", spelt: ["L", "I", "K", "E"] },
    ],
  },
  {
    n: 3,
    title: "M – R",
    letters: [
      L("M", "M", "«em».", ["em", "um", "am"]),
      L("N", "N", "«en».", ["en", "in", "and"]),
      L("O", "O", "«ou», la o que se desliza un poco, como «go».", ["oh", "owe", "ou"]),
      L("P", "P", "«pi», con un soplo de aire.", ["pee", "pea"]),
      L("Q", "Q", "«kiu», como «queue» (la cola).", ["queue", "cue", "kew", "kiu"]),
      L("R", "R", "«ar», sin hacer vibrar la r.", ["are", "ar", "our", "ah"]),
    ],
    words: [
      { word: "map", spelt: ["M", "A", "P"] },
      { word: "room", spelt: ["R", "O", "O", "M"] },
      { word: "queen", spelt: ["Q", "U", "E", "E", "N"] },
    ],
  },
  {
    n: 4,
    title: "S – Z",
    letters: [
      L("S", "S", "«es».", ["es", "ess", "yes"]),
      L("T", "T", "«ti», como «tea».", ["tea", "tee", "ti"]),
      L("U", "U", "«iu», como «you».", ["you", "yu", "ewe", "hugh"]),
      L("V", "V", "«vi», con los dientes en el labio de abajo, que vibre. No es la b.", ["vee", "vi"]),
      L("W", "W", "«dábel iu»: la u doble.", ["double u", "double you", "w"]),
      L("X", "X", "«eks».", ["ex", "eggs", "x"]),
      L("Y", "Y", "«uai», como «why».", ["why", "wye", "y"]),
      L("Z", "Z", "«zed» en el Reino Unido (en Estados Unidos, «zi»).", ["zed", "said", "zee"]),
    ],
    words: [
      { word: "yes", spelt: ["Y", "E", "S"] },
      { word: "zoo", spelt: ["Z", "O", "O"] },
      { word: "van", spelt: ["V", "A", "N"] },
    ],
  },
];

/** The Spanish alphabet for English speakers: hints in English. */
const ES: AlphaGroup[] = [
  {
    n: 1,
    title: "The vowels: A E I O U",
    letters: [
      L("A", "a", "Like 'ah'. Short and clean, never 'ay'.", ["ah", "ha"], { heard: ["hey", "ey", "ei", "eh", "e"], note: "That was the English A, 'ay'. In Spanish, A is 'ah': mouth open, short, no slide." }),
      L("E", "e", "Like the 'e' in 'bed'. No slide into 'ay'.", ["eh", "he"], { heard: ["i", "y", "hi"], note: "That was the English E, 'ee'. In Spanish, E is 'eh', as in 'bed'." }),
      L("I", "i", "Like 'ee' in 'see', but short.", ["y", "hi", "ee"], { heard: ["ay", "ai", "hay", "hai"], note: "That was the English I, 'eye'. In Spanish, I is 'ee', short." }),
      L("O", "o", "A pure 'o', lips round. No slide into 'oo'.", ["oh", "ho"]),
      L("U", "u", "Like 'oo' in 'food', short.", ["hu", "uh", "oo"], { heard: ["yu", "iu", "you"], note: "That was the English U, 'you'. In Spanish, U is just 'oo', with no y in front." }),
    ],
    words: [],
  },
  {
    n: 2,
    title: "B – H",
    letters: [
      L("B", "be", "'beh'. In Spanish, b and v sound the same.", ["be"]),
      L("C", "ce", "'theh' in Spain, 'seh' in Latin America.", ["ce", "se", "ze"]),
      L("D", "de", "'deh', the tongue touching the top teeth.", ["de"]),
      L("F", "efe", "'EH-feh'.", ["efe"]),
      L("G", "ge", "'heh', from the throat.", ["ge", "je", "he"]),
      L("H", "hache", "'AH-cheh'. The letter is always silent in words: hola is 'ola'.", ["hache", "ache"]),
    ],
    words: [
      { word: "hola", spelt: ["H", "O", "L", "A"] },
      { word: "café", spelt: ["C", "A", "F", "E"] },
      { word: "bebe", spelt: ["B", "E", "B", "E"] },
    ],
  },
  {
    n: 3,
    title: "J – Ñ",
    letters: [
      L("J", "jota", "'HO-tah': the j is a rough h from the throat.", ["jota", "hota"]),
      L("K", "ka", "'kah'.", ["ka", "ca"]),
      L("L", "ele", "'EH-leh'.", ["ele"]),
      L("M", "eme", "'EH-meh'.", ["eme"]),
      L("N", "ene", "'EH-neh'.", ["ene"]),
      L("Ñ", "eñe", "'EH-nyeh': ny, as in 'canyon'.", ["eñe", "enie", "enye", "ñ"]),
    ],
    words: [
      { word: "niño", spelt: ["N", "I", "Ñ", "O"] },
      { word: "año", spelt: ["A", "Ñ", "O"] },
      { word: "mal", spelt: ["M", "A", "L"] },
    ],
  },
  {
    n: 4,
    title: "P – T",
    letters: [
      L("P", "pe", "'peh', with no puff of air.", ["pe"]),
      L("Q", "cu", "'koo'.", ["cu", "qu", "coo"]),
      L("R", "erre", "'EH-rreh': roll the r. A single r between vowels is a quick tap.", ["erre", "ere"]),
      L("S", "ese", "'EH-seh'.", ["ese"]),
      L("T", "te", "'teh', the tongue touching the top teeth, no puff.", ["te", "té"]),
    ],
    words: [
      { word: "perro", spelt: ["P", "E", "R", "R", "O"] },
      { word: "pera", spelt: ["P", "E", "R", "A"] },
      { word: "sol", spelt: ["S", "O", "L"] },
    ],
  },
  {
    n: 5,
    title: "V – Z",
    letters: [
      L("V", "uve", "'OO-beh'. Sounds just like b.", ["uve"]),
      L("W", "uve doble", "'OO-beh DOH-bleh': double v.", ["uve doble", "doble uve", "doble ve", "w"]),
      L("X", "equis", "'EH-kees'.", ["equis", "x"]),
      L("Y", "ye", "'yeh'. Older name: i griega.", ["ye", "i griega", "y"]),
      L("Z", "zeta", "'THEH-tah' in Spain, 'SEH-tah' in Latin America.", ["zeta", "ceta", "seta"]),
    ],
    words: [
      { word: "voy", spelt: ["V", "O", "Y"] },
      { word: "luz", spelt: ["L", "U", "Z"] },
      { word: "taxi", spelt: ["T", "A", "X", "I"] },
    ],
  },
];

export const ALPHABET: Record<AlphaLang, AlphaGroup[]> = { en: EN, es: ES };

/** Lower case, no accents or punctuation (ñ kept). */
export const normA = (s: string) =>
  s
    .toLowerCase()
    .replace(/ñ/g, "\u0001")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0001/g, "ñ")
    .replace(/[^a-zñ0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Did any of the recogniser's readings say this letter? A reading that is just the letter's name, or ends in it. */
export function heardLetter(letter: Letter, readings: string[]): boolean {
  const ok = letter.heard.map(normA);
  return readings.map(normA).some((r) => !!r && ok.some((v) => r === v || r.endsWith(` ${v}`) || r === `${v} ${v}`));
}

/** Did any reading say this word? */
export function heardWord(word: string, readings: string[]): boolean {
  const w = normA(word);
  return readings.map(normA).some((r) => r === w || r.split(" ").includes(w));
}

/** The recogniser's language and the voice's language for each alphabet. */
export const ALPHA_VOICE: Record<AlphaLang, { rec: string; speak: "en" | "es"; ui: "en" | "es" }> = {
  en: { rec: "en-GB", speak: "en", ui: "es" },
  es: { rec: "es-ES", speak: "es", ui: "en" },
};

function lev(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0]![j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i]![j] = Math.min(d[i - 1]![j]! + 1, d[i]![j - 1]! + 1, d[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length]![b.length]!;
}

/**
 * How close a spoken letter was, 0–100, for the meter. Recognised as the letter: 70–100 by how sure the recogniser was
 * (it says, 0–1; 85 when it doesn't). Recognised as something else: up to 45 for something that sounds near (by
 * spelling distance to the letter's name), else 10. Nothing heard: 0. An estimate from the phone, labelled as such.
 */
export function letterScore(letter: Letter, readings: string[], confidence: number | null): { score: number; heard: string; note?: string } {
  const rs = readings.map(normA).filter(Boolean);
  if (!rs.length) return { score: 0, heard: "" };
  if (heardLetter(letter, readings)) return { score: Math.round(70 + 30 * (confidence ?? 0.5)), heard: rs[0]! };
  // Said clearly, but the other language's way: halfway, with the reason.
  const other = letter.other;
  if (other && rs.some((r) => other.heard.map(normA).some((o) => r === o || r.endsWith(` ${o}`)))) return { score: 40, heard: rs[0]!, note: other.note };
  const names = letter.heard.map(normA);
  const near = Math.min(...rs.flatMap((r) => names.map((n) => lev(r, n) / Math.max(r.length, n.length, 1))));
  return { score: Math.max(10, Math.round(45 * (1 - near))), heard: rs[0]! };
}
