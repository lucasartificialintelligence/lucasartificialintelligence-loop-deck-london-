/**
 * The language-pack tools (31 Dec, language packs #1–40): lessons 4–6, more scenes, the grammar of the Americas
 * (vos, usted/ustedes, the simple past), the Spain→country converter, the accent detective, can-do statements, the
 * native-review switch and the recording slots. Pure data and functions, so the tests can check them.
 */
import type { Country } from "@/lib/audio";
import { PACKS, SIX_WAYS, inName, type Pack } from "@/content/countries";
import { EXTRA } from "@/content/countries-extra";

type Line = [string, string];
type Scene = Pack["scenes"][number];

/* ---------- #38 Native review: a pack leaves pilot only when a speaker from there has checked it ---------- */
/** Add an entry when a speaker from that country has checked the pack: it removes the pilot label and the noindex. */
export const PACK_REVIEWED: Partial<Record<Country, { by: string; date: string }>> = {};
export const isReviewed = (id: Country) => !!PACK_REVIEWED[id];

/* ---------- #1–2 Recordings: two speakers per country, played when the files exist ---------- */
/** Recorded lines per country, by slug. Empty until recordings are made: then the pack plays them before any device voice. */
export const RECORDED: Partial<Record<Country, { f: string[]; m: string[] }>> = {};
export const slug = (t: string) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
export const recordingUrl = (id: Country, sex: "f" | "m", t: string) => (RECORDED[id]?.[sex].includes(slug(t)) ? `/audio/packs/${id}/${sex}/${slug(t)}.mp3` : null);

/** Every line a pack can speak, for the recording script. */
export function packLines(p: Pack): string[] {
  const x = EXTRA[p.id];
  const out = [
    ...p.accent.map((a) => a.example),
    ...p.words.map((w) => w.line),
    ...allLessons(p).flatMap((l) => l.lines.map((l2) => l2[0])),
    ...allScenes(p).flatMap((s) => s.steps.flatMap((st) => [st.them, st.you])),
    ...x.episode.lines.map((l) => l[1]),
    x.clip.text,
  ];
  return [...new Set(out)];
}

/* ---------- #8 Six lessons: 4–6 come from the extras ---------- */
export function allLessons(p: Pack): { title: string; lines: Line[] }[] {
  const x = EXTRA[p.id];
  return [
    ...p.lessons,
    { title: "Food and polite requests", lines: [...x.food, ...x.polite] },
    { title: "Money and getting around", lines: [...x.money.lines, ...x.transport] },
    { title: "Idioms, slang and small words", lines: [x.slang.mild, x.slang.casual, ...x.idioms.slice(0, 2), ...x.diminutives.slice(0, 2).map(([d, m]): Line => [d, m])] },
  ];
}
export const LESSON_TITLES_ES = ["Saludos", "Por la calle", "Hacer planes", "Comida y peticiones", "Dinero y transporte", "Modismos, jerga y palabras pequeñas"];

/* ---------- #9 Five more scenes: the market and a phone call per country, plus three for everywhere ---------- */
const doctor = (): Scene => ({
  title: "At the doctor's",
  steps: [
    { them: "Buenos días. ¿Qué le pasa?", you: "Me duele la cabeza desde ayer.", hint: "Say your head has hurt since yesterday." },
    { them: "¿Tiene fiebre?", you: "Creo que sí, un poco.", hint: "Say you think so, a bit." },
    { them: "¿Es alérgico a algo?", you: "No, a nada.", hint: "Say no, nothing." },
    { them: "Le voy a revisar. Tranquilo.", you: "Gracias, doctora.", hint: "Thank the doctor." },
  ],
});
const bank = (p: Pack): Scene => ({
  title: "At the bank",
  steps: [
    { them: "Buenos días, ¿en qué le puedo ayudar?", you: "Quisiera cambiar dinero, por favor.", hint: "Say you'd like to change money." },
    { them: `¿Libras a ${EXTRA[p.id].money.currency === "US dollar" ? "dólares" : "moneda local"}?`, you: "Sí, cien libras.", hint: "Say yes, a hundred pounds." },
    { them: "¿Me muestra su pasaporte?", you: "Aquí tiene.", hint: "Hand it over." },
    { them: "Listo. Aquí tiene el recibo.", you: "Muchas gracias.", hint: "Thank them." },
  ],
});
const family = (): Scene => ({
  title: "A family meal",
  steps: [
    { them: "¡Bienvenido! Siéntese, por favor.", you: "Gracias, ¡qué amables!", hint: "Thank them: how kind!" },
    { them: "¿Le sirvo un poco más?", you: "Sí, por favor. ¡Está muy rico!", hint: "Say yes please, it's delicious." },
    { them: "¿Y en su país qué se come?", you: "Mucho pescado y patatas.", hint: "Say: lots of fish and chips." },
    { them: "¡Qué interesante!", you: "Muchas gracias por la comida.", hint: "Thank them for the meal." },
  ],
});
export function allScenes(p: Pack): Scene[] {
  const x = EXTRA[p.id];
  return [...p.scenes, x.market, x.phone, doctor(), bank(p), family()];
}

/* ---------- #27 Boss level: one "you" line from every scene ---------- */
export const bossLines = (p: Pack) => allScenes(p).map((s, k) => s.steps[k % s.steps.length]!.you);
export const BOSS_PASS = 70;

/* ---------- #19 Vos trainer ---------- */
export type VosVerb = { inf: string; means: string; tu: string; vos: string; tuImp: string; vosImp: string; chile?: string };
export const VOS: VosVerb[] = [
  { inf: "hablar", means: "to speak", tu: "hablas", vos: "hablás", tuImp: "habla", vosImp: "hablá", chile: "hablái" },
  { inf: "comer", means: "to eat", tu: "comes", vos: "comés", tuImp: "come", vosImp: "comé", chile: "comís" },
  { inf: "vivir", means: "to live", tu: "vives", vos: "vivís", tuImp: "vive", vosImp: "viví", chile: "vivís" },
  { inf: "ser", means: "to be", tu: "eres", vos: "sos", tuImp: "sé", vosImp: "sé", chile: "erís" },
  { inf: "tener", means: "to have", tu: "tienes", vos: "tenés", tuImp: "ten", vosImp: "tené", chile: "tenís" },
  { inf: "querer", means: "to want", tu: "quieres", vos: "querés", tuImp: "quiere", vosImp: "queré", chile: "querís" },
  { inf: "poder", means: "can", tu: "puedes", vos: "podés", tuImp: "—", vosImp: "—", chile: "podís" },
  { inf: "venir", means: "to come", tu: "vienes", vos: "venís", tuImp: "ven", vosImp: "vení", chile: "venís" },
  { inf: "decir", means: "to say", tu: "dices", vos: "decís", tuImp: "di", vosImp: "decí", chile: "decís" },
  { inf: "mirar", means: "to look", tu: "miras", vos: "mirás", tuImp: "mira", vosImp: "mirá", chile: "mirái" },
];
export const VOS_COUNTRIES: Country[] = ["ar", "uy", "paisa", "cr", "gt"];

/* ---------- #20 Usted / ustedes ---------- */
export const USTED: { tu: string; usted: string; en: string }[] = [
  { tu: "¿Cómo estás?", usted: "¿Cómo está?", en: "How are you?" },
  { tu: "¿Quieres un café?", usted: "¿Quiere un café?", en: "Would you like a coffee?" },
  { tu: "¿De dónde eres?", usted: "¿De dónde es?", en: "Where are you from?" },
  { tu: "Siéntate, por favor.", usted: "Siéntese, por favor.", en: "Sit down, please." },
  { tu: "¿Me ayudas?", usted: "¿Me ayuda?", en: "Can you help me?" },
  { tu: "Pasa.", usted: "Pase.", en: "Come in." },
];
export const USTEDES: { spain: string; americas: string; en: string }[] = [
  { spain: "¿Qué queréis?", americas: "¿Qué quieren?", en: "What do you (all) want?" },
  { spain: "¿Vosotros venís?", americas: "¿Ustedes vienen?", en: "Are you (all) coming?" },
  { spain: "Sentaos.", americas: "Siéntense.", en: "Sit down (all of you)." },
  { spain: "¿Habéis comido?", americas: "¿Ya comieron?", en: "Have you (all) eaten?" },
  { spain: "Os llamo mañana.", americas: "Los llamo mañana.", en: "I'll call you (all) tomorrow." },
];

/* ---------- #21 Past-tense habits ---------- */
export const PAST: { spain: string; americas: string; en: string }[] = [
  { spain: "Hoy he comido paella.", americas: "Hoy comí paella.", en: "I had paella today." },
  { spain: "¿Has visto a Ana?", americas: "¿Viste a Ana?", en: "Have you seen Ana?" },
  { spain: "Esta mañana me he levantado tarde.", americas: "Esta mañana me levanté tarde.", en: "I got up late this morning." },
  { spain: "Todavía no he terminado.", americas: "Todavía no terminé.", en: "I haven't finished yet." },
  { spain: "¿Ya has llegado?", americas: "¿Ya llegaste?", en: "Have you arrived yet?" },
];

/* ---------- #24 Spain → country converter ---------- */
export type Conversion = { id: Country; flag: string; name: string; say: string };
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[¿?¡!.,]/g, "").trim();
export function convert(q: string): { from: string; to: Conversion[] }[] {
  const n = norm(q);
  if (n.length < 2) return [];
  const out: { from: string; to: Conversion[] }[] = [];
  for (const row of SIX_WAYS) {
    if (norm(row.spain).includes(n) || norm(row.en).includes(n))
      out.push({ from: `${row.spain} (${row.en})`, to: PACKS.map((p) => ({ id: p.id, flag: p.flag, name: p.name, say: row.by[p.id] })) });
  }
  const words = new Map<string, Conversion[]>();
  for (const p of PACKS)
    for (const w of p.words)
      if (w.spain !== "—" && (norm(w.spain).includes(n) || norm(w.means).includes(n))) {
        const k = `${w.spain} (${w.means})`;
        words.set(k, [...(words.get(k) ?? []), { id: p.id, flag: p.flag, name: p.name, say: w.word }]);
      }
  for (const [from, to] of words) out.push({ from, to });
  return out.slice(0, 8);
}

/* ---------- #5 Accent detective: clues from the words, and the sound where the device has the voice ---------- */
export type Round = { line: string; answer: Country; choices: Country[] };
export function detectiveRounds(seed: number, n = 8): Round[] {
  let s = seed >>> 0 || 1;
  const rnd = () => ((s = (s * 1103515245 + 12345) >>> 0), s / 2 ** 32);
  const pool = PACKS.flatMap((p) => [EXTRA[p.id].slang.casual[0], ...p.words.slice(0, 4).map((w) => w.line)].map((line) => ({ line, answer: p.id })));
  const out: Round[] = [];
  const used = new Set<string>();
  while (out.length < n && used.size < pool.length) {
    const r = pool[Math.floor(rnd() * pool.length)]!;
    if (used.has(r.line)) continue;
    used.add(r.line);
    const others = PACKS.filter((p) => p.id !== r.answer && !p.words.some((w) => w.line === r.line) && EXTRA[p.id].slang.casual[0] !== r.line).map((p) => p.id);
    const pick: Country[] = [];
    while (pick.length < 3) {
      const o = others[Math.floor(rnd() * others.length)]!;
      if (!pick.includes(o)) pick.push(o);
    }
    const choices = [...pick, r.answer].sort(() => rnd() - 0.5);
    out.push({ ...r, choices });
  }
  return out;
}

/* ---------- #33 Can-do statements per country ---------- */
export function canDo(p: Pack): { en: string; es: string }[] {
  const x = EXTRA[p.id];
  const n = inName(p);
  return [
    { en: `I can greet people the way they do in ${n}.`, es: `Sé saludar como se saluda en ${p.nameEs}.` },
    { en: `I can order food and drink in ${n} (${x.food[0]![0]}).`, es: `Sé pedir comida y bebida en ${p.nameEs}.` },
    { en: `I can pay and talk about money (${x.money.currency}).`, es: `Sé pagar y hablar de dinero (${x.money.currency}).` },
    { en: "I can take local transport and ask where to get off.", es: "Sé usar el transporte local y preguntar dónde bajarme." },
    { en: `I can understand the local "you" (${p.you.split(/[,.(:]/)[0]!.trim()}).`, es: "Entiendo cómo se dice «tú» allí." },
    { en: "I can follow a quick market or phone conversation.", es: "Sigo una conversación rápida en el mercado o por teléfono." },
  ];
}

/* ---------- #34 Which Spanish should I learn? ---------- */
export const WHICH: { if: string; go: string; why: string }[] = [
  { if: "You're not sure yet", go: "Stay with the course (Spain Spanish) and dip into packs", why: "Almost everything works everywhere; the packs add what changes." },
  { if: "You're moving to or visiting one country", go: "That country's pack, alongside the course", why: "Learn its 'you', its words and its sounds early, so locals' speech doesn't surprise you." },
  { if: "You'll travel around Latin America", go: "Mexico, Colombia and Peru first", why: "Clear, widely understood accents, and ustedes, which works across the Americas." },
  { if: "You're going to Argentina or Uruguay", go: "Argentina or Uruguay, and the vos trainer", why: "Vos and the 'sh' sound change a lot of everyday speech." },
  { if: "You'll be in the Caribbean", go: "Cuba, Dominican Republic, Puerto Rico or Venezuela", why: "The sounds drop fast: practise listening at real speed." },
  { if: "You work with Spanish speakers in the UK or US", go: "Mexico and Colombia packs, and ustedes", why: "Many Spanish speakers you'll meet are from the Americas." },
];

/* ---------- #36 Exchange-class scripts with partner schools ---------- */
export const EXCHANGE: { title: string; lines: Line[] }[] = [
  { title: "Opening the call", lines: [["¡Hola a todos! Somos la clase de Londres.", "Hello everyone! We're the London class."], ["¿Nos oyen bien?", "Can you hear us OK?"], ["¿Cómo se dice … en su país?", "How do you say … in your country?"]] },
  { title: "Swapping words", lines: [["En España decimos «el autobús». ¿Y ustedes?", "In Spain we say «el autobús». And you?"], ["¡Qué interesante! No lo sabíamos.", "How interesting! We didn't know."], ["¿Nos pueden enseñar una palabra típica?", "Can you teach us a typical word?"]] },
  { title: "Closing", lines: [["Muchas gracias por hablar con nosotros.", "Thank you for talking to us."], ["¡Hasta la próxima!", "Until next time!"], ["Les mandamos un saludo desde Londres.", "Greetings from London."]] },
];

/** #23 The speech recogniser's locale per pack: the country's own where browsers offer it, else the nearest. */
export const recFor = (p: Pack) => (p.id === "cu" ? "es-DO" : p.voiceTag);

export const extraFor = (id: Country) => EXTRA[id];
