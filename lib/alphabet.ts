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
import type { MouthKind } from "./mouth";
export type AlphaLang = "en" | "es";
/** `other`: what the recogniser writes when the learner says the letter the other language's way (an English "ay" for
 * the Spanish A), with the note that explains it: a real, common slip, not a failure to be understood. */
export type Letter = { ch: string; name: string; hint: string; heard: string[]; other?: { heard: string[]; note: string }; why?: string; ex?: string[]; syl?: string[]; sound?: string; mouth?: MouthKind; stress?: number };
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

/**
 * Why each letter matters, and a few words that use it (the owner, 17 Dec: "say why it is important, then give a few
 * examples… if you can hear her a few times, then it's easier to repeat it"). The reason is in the learner's language;
 * the examples are said by the target-language voice, slowly, one at a time.
 */
const WHY: Record<AlphaLang, Record<string, [string, string[]]>> = {
  es: {
    A: ["Spanish has only five vowel sounds, and they never change. Get A right and every word with it sounds right.", ["casa", "mapa", "agua"]],
    E: ["English speakers tend to turn E into 'ay'. Keep it short, like the e in 'bed'.", ["mesa", "leche", "tres"]],
    I: ["Always 'ee', and short. Never 'eye'.", ["sí", "vino", "cinco"]],
    O: ["A pure o, lips round. No 'oh-oo' slide at the end.", ["hola", "todo", "ocho"]],
    U: ["Always 'oo'. Never 'you'.", ["uno", "luna", "azul"]],
    B: ["In Spanish, b and v make the same sound, so you only need one. Between vowels it goes softer, the lips nearly touching.", ["bueno", "beber", "vaca"]],
    C: ["Before a, o and u, c is a k. Before e and i it's 'th' in Spain, or 's' in Latin America.", ["casa", "cena", "cine"]],
    D: ["Between vowels, d goes soft, close to the 'th' in 'this'.", ["dos", "nada", "ciudad"]],
    F: ["Just like the English f.", ["feliz", "café", "fuego"]],
    G: ["Before a, o and u it's the g in 'go'. Before e and i it's a rough h from the throat.", ["gato", "agua", "gente"]],
    H: ["The h is always silent. Hola is said 'ola', hotel is 'otel'.", ["hola", "hotel", "ahora"]],
    J: ["A rough h from the back of the throat, stronger than the English h.", ["jamón", "ajo", "julio"]],
    K: ["Rare: only in words borrowed from other languages.", ["kilo", "kiwi"]],
    L: ["A clear l, the tongue just behind the top teeth.", ["luna", "sol", "libro"]],
    M: ["Just like the English m.", ["mamá", "mesa", "cama"]],
    N: ["Just like the English n.", ["no", "nada", "mano"]],
    Ñ: ["A letter of its own: 'ny', as in canyon. Without the wavy line it's a different word, so it matters.", ["año", "niño", "España"]],
    P: ["Like the English p, but without the puff of air after it.", ["pan", "papá", "peso"]],
    Q: ["Always followed by u, and that u is silent: que is 'keh'.", ["que", "queso", "quince"]],
    R: ["One r between vowels is a quick tap of the tongue. At the start of a word, or written rr, it's rolled. Pero means but; perro means dog.", ["pero", "perro", "rojo"]],
    S: ["Always a clean s, never a z.", ["sí", "casa", "mes"]],
    T: ["The tongue on the back of the top teeth, and no puff of air.", ["tú", "taza", "gato"]],
    V: ["The same sound as b. Vaca sounds just like it starts with a b.", ["vaca", "vino", "uva"]],
    W: ["Only in borrowed words, said like an English w.", ["wifi", "web"]],
    X: ["Usually 'ks'. In the word México it's a rough h.", ["taxi", "examen", "México"]],
    Y: ["Like the y in 'yes'. On its own, y means 'and', and it's said 'ee'.", ["yo", "playa", "y"]],
    Z: ["'th' as in 'think' in Spain, 's' in Latin America.", ["zapato", "luz", "azul"]],
  },
  en: {
    A: ["Su nombre es «ei». Importa porque al deletrear tu nombre o tu email la dirás así, y es la letra que más se confunde.", ["day", "name", "cake"]],
    B: ["Como la b española, pero con los labios bien cerrados al empezar.", ["bus", "bed", "baby"]],
    C: ["Se llama «si». Delante de e o i suena s; delante de otras letras, k.", ["city", "cat", "cup"]],
    D: ["La lengua detrás de los dientes de arriba, y más fuerte que en español.", ["dog", "day", "red"]],
    E: ["Se dice «i» larga. Al deletrear, los hispanohablantes la confunden con la I: fíjate bien.", ["me", "see", "tree"]],
    F: ["Igual que en español.", ["fish", "five", "coffee"]],
    G: ["Se llama «dyi». Delante de e o i suele sonar «dy»; si no, como la g de «gato».", ["go", "gym", "orange"]],
    H: ["En inglés la h se pronuncia: un soplo de aire suave. Sin ella, «hungry» se oye «angry», enfadado.", ["hello", "house", "happy"]],
    I: ["Se dice «ai», como «eye». No es la i española.", ["I", "time", "nice"]],
    J: ["Se llama «dyei» y suena «dy», como en «jeans». Nunca como la jota española.", ["job", "June", "jam"]],
    K: ["Como la k española.", ["key", "kind", "cake"]],
    L: ["Al final de una palabra, la l inglesa es más oscura, con la lengua más atrás.", ["love", "hello", "milk"]],
    M: ["Igual que en español.", ["man", "mum", "time"]],
    N: ["Igual que en español.", ["no", "nine", "sun"]],
    O: ["Se dice «ou», una o que se desliza hacia la u.", ["go", "home", "phone"]],
    P: ["Con un soplo de aire después: pon la mano delante de la boca y lo notarás.", ["pen", "please", "happy"]],
    Q: ["Casi siempre va con u, y suena «kw».", ["queen", "quick", "question"]],
    R: ["No vibra: la lengua no toca nada. Al final de palabra, en Londres casi ni se oye.", ["red", "room", "car"]],
    S: ["Sin e delante: «speak», nunca «espeak».", ["sun", "speak", "street"]],
    T: ["Con un soplo de aire. En Londres, en medio de una palabra, a veces se corta.", ["tea", "time", "water"]],
    U: ["Se llama «iu», como «you».", ["use", "music", "you"]],
    V: ["Los dientes de arriba sobre el labio de abajo, y que vibre. No es la b.", ["very", "van", "love"]],
    W: ["Labios redondos, como una u rápida.", ["water", "we", "one"]],
    X: ["Suena «ks».", ["box", "six", "taxi"]],
    Y: ["Al principio de palabra, como una i rápida: «yes».", ["yes", "you", "yellow"]],
    Z: ["Una s que vibra, como el zumbido de una abeja.", ["zoo", "zero", "crazy"]],
  },
};
const withWhy = (lang: AlphaLang, gs: AlphaGroup[]): AlphaGroup[] => gs.map((g) => ({ ...g, letters: g.letters.map((l) => ({ ...l, why: WHY[lang][l.ch]?.[0], ex: WHY[lang][l.ch]?.[1] })) }));

export const ALPHABET: Record<AlphaLang, AlphaGroup[]> = { en: withWhy("en", EN), es: withWhy("es", ES) };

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
  return readings.map(normA).some((r) => {
    if (!r) return false;
    if (ok.some((v) => r === v || r.endsWith(` ${v}`))) return true;
    // Said more than once ("mesa mesa mesa"), or with a word around it ("mesa por favor"): a multi-word target
    // ("los amigos") must appear whole; a one-word target counts when it is one of up to four words heard.
    const ws = r.split(" ");
    if (ws.length > 4) return false;
    // Also a word the phone split in two ("me sa" for "mesa").
    return ok.some((v) => r.replace(/ /g, "") === v.replace(/ /g, "") || (v.includes(" ") ? ` ${r} `.includes(` ${v} `) : ws.includes(v)));
  });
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
  const raw = readings.map((x) => x.trim()).filter(Boolean);
  const rs = raw.map(normA);
  if (!rs.length) return { score: 0, heard: "" };
  // Matched: show the word as written (mamá, not "mama"). Never 100: a phone can't fully judge vowel quality.
  if (heardLetter(letter, readings)) return { score: Math.min(95, Math.round(70 + 30 * (confidence ?? 0.5))), heard: letter.ch.length > 1 ? letter.ch : raw[0]! };
  // Said clearly, but the other language's way: halfway, with the reason.
  const other = letter.other;
  if (other && rs.some((r) => other.heard.map(normA).some((o) => r === o || r.endsWith(` ${o}`)))) return { score: 40, heard: raw[0]!, note: other.note };
  const names = letter.heard.map(normA);
  // The closest of the whole reading, its words, and the reading run together ("me sa" for "mesa").
  const pieces = (r: string) => [r, r.replace(/ /g, ""), ...r.split(" ")].filter(Boolean);
  const near = Math.min(...rs.flatMap((r) => pieces(r).flatMap((p) => names.map((n) => lev(p, n) / Math.max(p.length, n.length, 1)))));
  return { score: Math.max(10, Math.round(45 * (1 - near))), heard: raw[0]! };
}
