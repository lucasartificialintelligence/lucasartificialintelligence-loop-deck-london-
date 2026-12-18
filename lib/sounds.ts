/**
 * Sounds first (Gemini's review, 17 Dec: "phonetics… matters far more up front than reciting alphabet names"). Before
 * the alphabet and before any dialogue, the beginner hears and says the sounds of the language in small real units,
 * grouped by the mouth, not by A to Z:
 *
 *   Spanish (for English speakers): the five pure vowels in syllables; stress and the written accent; the consonants that
 *   change (r and rr, j and g, ll and y, ñ, silent h, c and z, qu and gu); the soft b, v and d, and linking.
 *   English (for Spanish speakers): short and long vowels (ship, sheep); the schwa and stress; the consonants Spanish
 *   speakers miss (th, h, v, s at the start); endings (-s, -ed, final consonants).
 *
 * Each unit is a real word (the phone's recogniser checks words far better than bare syllables), said slowly with the
 * sound to listen for. Same shape as the alphabet (lib/alphabet.ts), so the same calm player and meter run it, and the
 * "words" game becomes: hear a word in syllables, say it whole.
 */
import type { AlphaGroup, AlphaLang, Letter } from "./alphabet";
import type { MouthKind } from "./mouth";

const W = (word: string, hint: string, why: string, ex: string[], heard: string[] = []): Letter => ({ ch: word, name: word, hint, why, ex, heard: [word.toLowerCase(), ...heard] });

const ES: AlphaGroup[] = [
  {
    n: 1,
    title: "The five pure vowels",
    letters: [
      W("mamá", "a: open, short. Ma-MÁ.", "Spanish has five vowel sounds and they never change. Hear the a twice: short, open, no slide.", ["casa", "mapa"], ["mama"]),
      W("mesa", "e: as in 'bed'. ME-sa.", "Keep e short. English speakers slide it into 'ay'.", ["tres", "leche"]),
      W("sí", "i: a short 'ee'.", "One short sound. Yes in Spanish.", ["mi", "vino"], ["si"]),
      W("todo", "o: pure, lips round. TO-do.", "No 'oh-oo' slide at the end.", ["hola", "ocho"]),
      W("uno", "u: 'oo'. U-no.", "Always 'oo', never 'you'.", ["luna", "azul"]),
    ],
    words: [
      { word: "casa", spelt: ["ca", "sa"] },
      { word: "mesa", spelt: ["me", "sa"] },
      { word: "luna", spelt: ["lu", "na"] },
    ],
  },
  {
    n: 2,
    title: "Stress and the written accent",
    letters: [
      W("casa", "CA-sa: stress on the second-to-last syllable.", "Most words ending in a vowel, n or s stress the second-to-last syllable. Get the stress right and you're understood even with an accent.", ["libro", "hablan"]),
      W("ciudad", "ciu-DAD: ending in a consonant, stress the last.", "Words ending in other consonants stress the last syllable.", ["hablar", "español"]),
      W("café", "ca-FÉ: the accent mark moves the stress.", "A written accent tells you exactly where the stress goes, so you never have to guess.", ["sofá", "música"], ["cafe"]),
      W("papá", "pa-PÁ, not PA-pa.", "Stress can change the meaning: papa is a potato, papá is dad.", ["mamá", "está"], ["papa"]),
      W("habló", "ha-BLÓ: he spoke. HA-blo: I speak.", "Same letters, a different beat, a different time: hablo is now, habló is yesterday. The accent mark tells you which.", ["compró", "llegó"], ["hablo"]),
    ],
    words: [
      { word: "música", spelt: ["mú", "si", "ca"] },
      { word: "teléfono", spelt: ["te", "lé", "fo", "no"] },
    ],
  },
  {
    n: 3,
    title: "r and rr, j, h and ll",
    letters: [
      W("pero", "One r between vowels: a quick tap.", "A single tap. It's the sound of the tt in a fast American 'better'.", ["cara", "para"]),
      W("perro", "rr: rolled. Pe-RRO.", "Pero is but; perro is dog. The roll changes the word.", ["rojo", "correr"]),
      W("jamón", "j: a rough h from the throat.", "Stronger than the English h, from the back of the mouth.", ["ajo", "gente"], ["jamon"]),
      W("hola", "h is silent: 'O-la'.", "Spanish never says the h.", ["hotel", "ahora"]),
      W("llamo", "ll: like the y in 'yes'.", "Me llamo… is how you say your name, so you'll use it on day one.", ["calle", "pollo"]),
    ],
    words: [
      { word: "perro", spelt: ["pe", "rro"] },
      { word: "gente", spelt: ["gen", "te"] },
    ],
  },
  {
    n: 4,
    title: "ñ, c, qu and gu",
    letters: [
      W("niño", "ñ: 'ny', as in canyon.", "A letter of its own. Without the wave it's a different word.", ["año", "España"], ["nino"]),
      W("cena", "c before e or i: 'th' in Spain, 's' in Latin America.", "Before a, o, u it's a k: casa. Before e, i it changes.", ["cine", "zapato"]),
      W("queso", "qu: a plain k. KE-so. The u is silent.", "Que, qui: the u is only there to keep the k sound before e and i.", ["que", "aquí"]),
      W("guitarra", "gu before e or i: a plain g. The u is silent.", "Gue, gui keep the hard g of 'go'. Without the u, ge and gi would turn into the throaty sound.", ["guerra", "seguir"]),
    ],
    words: [
      { word: "queso", spelt: ["que", "so"] },
      { word: "España", spelt: ["Es", "pa", "ña"] },
    ],
  },
  {
    n: 5,
    title: "Soft b, v and d, and linking",
    letters: [
      W("vaca", "v sounds like b: 'BA-ca'.", "In Spanish, b and v are one sound. Don't bite your lip.", ["vino", "bueno"]),
      W("nada", "d between vowels goes soft, like 'th' in 'this'.", "Soft, not a hard English d.", ["cada", "todo"]),
      W("los amigos", "Linked: lo-sa-MI-gos.", "Spanish runs words together: the s jumps to the next vowel. That's why it sounds fast.", ["mis amigos", "es un"]),
      W("en el", "Linked: e-NEL, one word to the ear.", "The n jumps on to the next vowel too. Una amiga, para eso: two vowels meeting melt into one.", ["una amiga", "para eso"], ["nel", "en él"]),
    ],
    words: [{ word: "estación", spelt: ["es", "ta", "ción"] }],
  },
  {
    n: 6,
    title: "Two vowels, one beat",
    letters: [
      W("bueno", "BUE-no: two beats, not three.", "The u slides straight into the e. Say «bway-no», never «boo-eh-no».", ["puedo", "nuevo"]),
      W("tiene", "TIE-ne: the i slides into the e.", "Two vowels together, one beat, as long as one of them is i or u.", ["siete", "bien"]),
      W("adiós", "a-DIÓS: two beats.", "Not «a-dee-os». The i and o share one beat.", ["Dios", "radio"], ["adios"]),
      W("aire", "AI-re: like 'eye'.", "a slides to i. Hay and muy work the same way.", ["hay", "baile"]),
      W("euro", "EU-ro: e slides to u.", "Not «you-ro»: start on the Spanish e.", ["Europa", "deuda"]),
    ],
    words: [
      { word: "ciudad", spelt: ["ciu", "dad"] },
      { word: "nueve", spelt: ["nue", "ve"] },
    ],
  },
];

const EN: AlphaGroup[] = [
  {
    n: 1,
    title: "Vocales cortas y largas",
    letters: [
      W("ship", "i corta: «ship» (barco).", "El español no tiene esta diferencia, y en inglés cambia la palabra: ship es barco, sheep es oveja.", ["it", "sit"]),
      W("sheep", "i larga: «shiiip» (oveja).", "Alarga la i y sonríe un poco.", ["eat", "seat"], ["sheet"]),
      W("full", "u corta: «ful» (lleno).", "Corta y relajada.", ["book", "good"]),
      W("fool", "u larga: «fuul» (tonto).", "Alárgala, con los labios redondos.", ["food", "blue"]),
      W("cat", "a abierta, entre la a y la e.", "Abre la boca como para decir a, pero di e.", ["bag", "hat"]),
    ],
    words: [{ word: "fifteen", spelt: ["fif", "teen"] }],
  },
  {
    n: 2,
    title: "La schwa y el acento",
    letters: [
      W("banana", "ba-NA-na: las a sin fuerza suenan «e» débil.", "La vocal más común del inglés es una «e» relajada, la schwa. Sin ella suenas a libro.", ["about", "sofa"]),
      W("London", "LON-den: la segunda o es débil.", "La sílaba fuerte se oye; las demás casi desaparecen.", ["Christmas", "breakfast"]),
      W("water", "WA-ter: fuerte, débil.", "En inglés el ritmo es fuerte-débil, no todas iguales como en español.", ["doctor", "teacher"]),
      W("hotel", "ho-TEL: la fuerza al final.", "Algunas palabras parecidas al español cambian el acento. Escúchalo.", ["guitar", "July"]),
    ],
    words: [{ word: "London", spelt: ["Lon", "don"] }],
  },
  {
    n: 3,
    title: "Las consonantes difíciles",
    letters: [
      W("think", "th: la lengua entre los dientes, y sopla.", "No es t ni s. Sin ella, think (pensar) suena sink (fregadero).", ["three", "thanks"]),
      W("this", "th sonora: la lengua entre los dientes, y que vibre.", "La de this, the, that: palabras que dirás todo el tiempo.", ["the", "that"]),
      W("hat", "h: un soplo de aire.", "En español no suena; en inglés sí. Sin ella, hat suena at.", ["house", "hello"]),
      W("very", "v: los dientes sobre el labio de abajo.", "No es b: very (muy) y berry (baya) son palabras distintas.", ["van", "love"]),
      W("speak", "s sin e delante: «spik».", "Ni «espeak» ni «estreet». Empieza con la s, sin nada antes.", ["Spain", "street"]),
    ],
    words: [{ word: "Thursday", spelt: ["Thurs", "day"] }],
  },
  {
    n: 4,
    title: "Los finales de palabra",
    letters: [
      W("cats", "La s final se oye: «cats».", "Muchas veces es lo único que dice que hay más de uno.", ["books", "shops"]),
      W("walked", "-ed: «wokt», una sola sílaba.", "No digas «walk-ed». Es lo que marca el pasado.", ["talked", "stopped"]),
      W("big", "La g final no se traga.", "En español las palabras acaban en vocal; en inglés la consonante final cambia el sentido: big, bit, bin.", ["dog", "bag"]),
    ],
    words: [{ word: "breakfast", spelt: ["break", "fast"] }],
  },
  {
    n: 5,
    title: "Vocales que se deslizan",
    letters: [
      W("day", "«dei»: la e se desliza hacia una i.", "En español «de» es una e pura; en inglés «day» se mueve. Si no se mueve, suena a acento.", ["say", "name"]),
      W("go", "«gou»: la o acaba en u.", "Ni «go» corto ni «gu»: o, y los labios se cierran hacia u.", ["no", "phone"]),
      W("my", "«mai», como «hay».", "Esta ya la tienes en español: «hay», «baile».", ["by", "time"]),
      W("now", "«nau», como en «causa».", "Abre la a y ciérrala en u.", ["how", "town"]),
      W("boy", "«boi», como en «hoy».", "Otra que ya conoces: «hoy», «voy».", ["toy", "enjoy"]),
    ],
    words: [{ word: "today", spelt: ["to", "day"] }],
  },
];

/**
 * Each word in syllables, said slowly between two normal reads (Gemini, 17 Dec: hear the shape of the word without
 * slowing the voice so much it distorts). For the Spanish vowels, the bare vowel comes first: hear the sound alone,
 * then see it live in a word.
 */
const SYL: Record<string, string[]> = {
  mamá: ["ma", "má"], mesa: ["me", "sa"], todo: ["to", "do"], uno: ["u", "no"], casa: ["ca", "sa"], ciudad: ["ciu", "dad"], café: ["ca", "fé"], papá: ["pa", "pá"],
  pero: ["pe", "ro"], perro: ["pe", "rro"], jamón: ["ja", "món"], hola: ["ho", "la"], llamo: ["lla", "mo"], niño: ["ni", "ño"], cena: ["ce", "na"], queso: ["que", "so"],
  guitarra: ["gui", "ta", "rra"], vaca: ["va", "ca"], nada: ["na", "da"], "los amigos": ["lo", "sa", "mi", "gos"], habló: ["ha", "bló"], "en el": ["e", "nel"],
  bueno: ["bue", "no"], tiene: ["tie", "ne"], adiós: ["a", "diós"], aire: ["ai", "re"], euro: ["eu", "ro"],
  banana: ["ba", "na", "na"], London: ["Lon", "don"], water: ["wa", "ter"], hotel: ["ho", "tel"], very: ["ve", "ry"],
};
const VOWEL: Record<string, string> = { mamá: "a", mesa: "e", sí: "i", todo: "o", uno: "u" };
/** Where the mouth goes for each word (18 Dec): drawn by components/MouthCue.tsx. */
const MOUTH: Record<string, MouthKind> = {
  mamá: "open", mesa: "spread", sí: "spread", todo: "round", uno: "round",
  casa: "open", ciudad: "glide", café: "open", papá: "open", habló: "round",
  pero: "tap", perro: "trill", jamón: "throat", hola: "silent", llamo: "palatal",
  niño: "palatal", cena: "teeth", queso: "back", guitarra: "back",
  vaca: "lipsSoft", nada: "softD", "los amigos": "s", "en el": "softD",
  bueno: "glide", tiene: "glide", adiós: "glide", aire: "glide", euro: "glide",
  ship: "spread", sheep: "spread", full: "round", fool: "round", cat: "open",
  banana: "schwa", London: "schwa", water: "schwa", hotel: "schwa",
  think: "teeth", this: "teethVoiced", hat: "breath", very: "lipTeeth", speak: "s",
  cats: "s", walked: "stop", big: "back",
  day: "glide", go: "glide", my: "glide", now: "glide", boy: "glide",
};
/** Which syllable carries the beat, for the dot over it (18 Dec). */
const STRESS: Record<string, number> = {
  mamá: 1, mesa: 0, todo: 0, uno: 0, casa: 0, ciudad: 1, café: 1, papá: 1, habló: 1, pero: 0, perro: 0, jamón: 1, hola: 0, llamo: 0, niño: 0, cena: 0, queso: 0,
  guitarra: 1, vaca: 0, nada: 0, "los amigos": 2, "en el": 1, bueno: 0, tiene: 0, adiós: 1, aire: 0, euro: 0,
  banana: 1, London: 0, water: 0, hotel: 1, very: 0,
};
const extras = (gs: AlphaGroup[]): AlphaGroup[] =>
  gs.map((g) => ({
    ...g,
    letters: g.letters.map((l) => ({ ...l, ...(SYL[l.ch] ? { syl: SYL[l.ch] } : {}), ...(VOWEL[l.ch] ? { sound: VOWEL[l.ch] } : {}), ...(MOUTH[l.ch] ? { mouth: MOUTH[l.ch] } : {}), ...(STRESS[l.ch] !== undefined && SYL[l.ch] ? { stress: STRESS[l.ch] } : {}) })),
  }));

export const SOUNDS: Record<AlphaLang, AlphaGroup[]> = { en: extras(EN), es: extras(ES) };

/** The mouth on each session's cover (18 Dec): a different one per session, the sound the session is about. */
const COVER: Record<AlphaLang, MouthKind[]> = { es: ["open", "spread", "trill", "palatal", "lipsSoft", "glide"], en: ["spread", "schwa", "teeth", "s", "glide"] };
/** The words on a session's cover; the stress session shows the strong syllable in capitals (ca·FÉ), so the picture teaches the topic. */
export function coverWords(lang: AlphaLang, n: number): string[] {
  const g = SOUNDS[lang].find((x) => x.n === n);
  if (!g) return [];
  const stressy = n === 2;
  return g.letters.map((l) => (stressy && l.syl && l.stress !== undefined ? l.syl.map((x, i) => (i === l.stress ? x.toUpperCase() : x)).join("·") : l.ch));
}
export const coverMouth = (lang: AlphaLang, n: number): MouthKind => COVER[lang][n - 1] ?? "open";
