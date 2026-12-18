/**
 * Real-life friction for C1–C2 (18 Dec, Gemini: "advanced modules that simulate real human friction"):
 *
 *   Hold your turn: someone cuts in a few seconds into your answer; keep the floor with a native phrase and finish.
 *   Tone dial: a blunt or grovelling message; say it again one notch warmer, or one notch firmer.
 *   Say it without the word: a dense line with its three key words banned; get the idea across anyway.
 *
 * Both courses, content in the language being learnt. Pure data and checks; nothing recorded.
 */
import { norm, type Course } from "./advlab";

const has = (text: string, phrase: string) => norm(text).includes(` ${norm(phrase).trim()} `);
const count = (text: string, list: string[]) => list.filter((p) => has(text, p)).length;
const words = (text: string) => norm(text).trim().split(" ").filter(Boolean).length;

// ——— Hold your turn ———
export type Interrupt = { id: string; topic: string; who: string; cut: string; model: string };
export const CUT_AT = 8; // seconds in
export const TURN_SECONDS = 30;
export const FLOOR: Record<Course, string[]> = {
  es: ["déjame terminar", "déjame acabar", "si me dejas acabar", "si me dejas terminar", "un segundo", "un momento", "a lo que voy es que", "espera que termino", "ahora te escucho", "ahora voy"],
  en: ["let me finish", "if I could just finish", "hang on", "bear with me", "just a second", "one second", "the point I'm making", "I'll come to that", "I'll come to you", "hear me out"],
};
export const INTERRUPTS: Record<Course, Interrupt[]> = {
  es: [
    { id: "transporte", topic: "How would you improve transport in your city?", who: "A know-it-all", cut: "Ya, pero el metro ya funciona perfectamente…", model: "Pues yo empezaría por más autobuses de noche, porque… un segundo, déjame terminar: a lo que voy es que el metro cierra pronto y mucha gente trabaja hasta tarde." },
    { id: "trabajo", topic: "Why did you choose your job?", who: "Your aunt", cut: "¿Y por qué no estudiaste algo con más salidas?", model: "Lo elegí porque me encanta resolver problemas y… espera que termino: además, el ambiente del equipo es lo que más me motiva. Ahora te escucho." },
    { id: "finde", topic: "Describe your ideal weekend.", who: "A friend", cut: "Uf, eso suena aburridísimo…", model: "Mi finde ideal empieza con un desayuno largo y… si me dejas acabar, lo bueno viene después: una excursión a la sierra y una cena con amigos." },
    { id: "cuenta", topic: "How would you split a restaurant bill fairly?", who: "A colleague", cut: "Yo siempre pago a partes iguales y punto.", model: "Creo que lo justo depende de lo que pida cada uno… un momento, déjame terminar: si alguien solo toma una ensalada, no es justo que pague lo mismo que quien pide vino." },
  ],
  en: [
    { id: "transport", topic: "¿Cómo mejorarías el transporte en tu ciudad?", who: "Un sabelotodo", cut: "Yeah, but the Tube already works perfectly…", model: "I'd start with more night buses, because… hang on, let me finish: the point I'm making is that the Tube closes early and loads of people work late." },
    { id: "job", topic: "¿Por qué elegiste tu trabajo?", who: "Tu tía", cut: "And why didn't you study something more useful?", model: "I chose it because I love solving problems, and… bear with me: the team is what really keeps me going. I'll come to your question in a second." },
    { id: "weekend", topic: "Describe tu fin de semana ideal.", who: "Un amigo", cut: "Ugh, that sounds so boring…", model: "My ideal weekend starts with a long breakfast, and… hear me out, the good bit comes after: a walk in the hills and dinner with friends." },
    { id: "bill", topic: "¿Cómo repartirías la cuenta de un restaurante?", who: "Una compañera", cut: "I always just split it equally, end of story.", model: "I think it depends on what everyone orders… just a second, let me finish: if someone only has a salad, it's not fair they pay the same as someone on the wine." },
  ],
};
/** Kept the floor: a floor-holding phrase after the cut, and the answer went on (at least 20 words in all). */
export function checkInterrupt(course: Course, said: string, wordsBeforeCut: number): { phrase: string | null; after: boolean; enough: boolean } {
  const all = norm(said).trim().split(" ").filter(Boolean);
  const after = ` ${all.slice(Math.max(0, wordsBeforeCut - 1)).join(" ")} `;
  const anywhere = FLOOR[course].find((p) => has(said, p)) ?? null;
  const late = FLOOR[course].find((p) => after.includes(` ${norm(p).trim()} `)) ?? null;
  return { phrase: late ?? anywhere, after: !!late, enough: all.length >= 20 };
}

// ——— Tone dial ———
export type ToneItem = { id: string; to: string; message: string; gloss: string; dir: "warmer" | "firmer"; model: string };
export const SOFT: Record<Course, string[]> = {
  es: ["podrías", "podría", "te importaría", "le importaría", "quizás", "quizá", "a lo mejor", "si no te importa", "cuando puedas", "cuando pueda", "me gustaría", "me encantaría", "me vendría genial", "igual", "gracias", "qué pena", "te parece", "le parece"],
  en: ["could you", "would you mind", "maybe", "perhaps", "if you don't mind", "when you get a chance", "I wonder if", "I'd love", "I'd really appreciate", "thanks", "what a shame", "how about", "would it be possible"],
};
export const FIRM: Record<Course, string[]> = {
  es: ["necesito", "necesitamos", "tiene que", "tienes que", "a más tardar", "le pido que", "te pido que", "es imprescindible", "sin falta", "de lo contrario", "no puede ser", "esta semana"],
  en: ["I need", "we need", "at the latest", "must", "has to", "have to", "I'm asking you to", "otherwise", "without fail", "no later than", "this week"],
};
export const TONES: Record<Course, ToneItem[]> = {
  es: [
    { id: "informe", to: "A colleague you get on with", message: "Mándame el informe ya.", gloss: "Send me the report now.", dir: "warmer", model: "Oye, ¿te importaría mandarme el informe cuando puedas? Me vendría genial tenerlo hoy. ¡Gracias!" },
    { id: "calefaccion", to: "A landlord who has ignored you for ten days", message: "Perdone que le moleste otra vez, si no es mucha molestia, quizás podría mirar lo de la calefacción cuando tenga un momento…", gloss: "Sorry to bother you again, if it's not too much trouble, maybe you could look at the heating when you have a moment…", dir: "firmer", model: "Le pido que venga alguien a revisar la calefacción esta semana, a más tardar el viernes. Llevamos diez días sin ella." },
    { id: "fiesta", to: "A good friend", message: "No puedo ir a tu fiesta.", gloss: "I can't come to your party.", dir: "warmer", model: "¡Qué pena! Me encantaría ir, pero ese día no puedo. ¿Te parece si quedamos la semana que viene para celebrarlo?" },
    { id: "pedido", to: "A supplier who's late again", message: "Bueno, cuando puedas, si eso, nos mandas el pedido…", gloss: "Well, whenever, if you can, send us the order…", dir: "firmer", model: "Necesitamos el pedido el jueves sin falta; de lo contrario, tendremos que buscar otro proveedor." },
  ],
  en: [
    { id: "report", to: "Un compañero con quien te llevas bien", message: "Send me the report now.", gloss: "Mándame el informe ya.", dir: "warmer", model: "Hey, would you mind sending me the report when you get a chance? It'd be great to have it today. Thanks!" },
    { id: "heating", to: "Un casero que lleva diez días sin contestarte", message: "Sorry to bother you again, if it's not too much trouble, maybe you could perhaps look at the heating at some point…", gloss: "Perdone que le moleste otra vez, si no es molestia, quizás podría mirar la calefacción en algún momento…", dir: "firmer", model: "I'm asking you to send someone to fix the heating this week, by Friday at the latest. We've been without it for ten days." },
    { id: "party", to: "Una buena amiga", message: "I can't come to your party.", gloss: "No puedo ir a tu fiesta.", dir: "warmer", model: "What a shame! I'd love to come, but I can't make that day. How about we celebrate next week instead?" },
    { id: "order", to: "Un proveedor que vuelve a llegar tarde", message: "So, whenever you can, if that's OK, maybe send the order…", gloss: "Bueno, cuando puedas, si eso, nos mandas el pedido…", dir: "firmer", model: "We need the order by Thursday without fail; otherwise, we'll have to find another supplier." },
  ],
};
/** One notch warmer: two or more softeners. One notch firmer: a firm marker and at most one softener. */
export function checkTone(course: Course, item: ToneItem, said: string): { soft: string[]; firm: string[]; ok: boolean } {
  const soft = SOFT[course].filter((p) => has(said, p));
  const firm = FIRM[course].filter((p) => has(said, p));
  const ok = words(said) >= 6 && (item.dir === "warmer" ? soft.length >= 2 : firm.length >= 1 && soft.length <= 1);
  return { soft, firm, ok };
}

// ——— Say it without the word ———
export type Blind = { id: string; line: string; gloss: string; banned: [string, string, string]; keys: string[]; model: string };
export const BLIND_SECONDS = 25;
export const BLINDS: Record<Course, Blind[]> = {
  es: [
    { id: "alquiler", line: "Los alquileres en el centro han subido tanto que los jóvenes se van a vivir a las afueras.", gloss: "Rents in the centre have gone up so much that young people are moving out to the suburbs.", banned: ["alquiler", "centro", "jóvenes"], keys: ["pagar", "piso", "casa", "caro", "ciudad", "gente", "lejos", "fuera", "barato"], model: "Vivir en pleno corazón de la ciudad cuesta tanto cada mes que la gente de veinte o treinta años se muda lejos, donde es más barato." },
    { id: "medico", line: "El médico me ha recetado antibióticos porque tengo una infección de garganta.", gloss: "The doctor has prescribed antibiotics because I've got a throat infection.", banned: ["médico", "antibióticos", "garganta"], keys: ["doctor", "doctora", "pastillas", "cuello", "duele", "dolor", "bacterias", "tragar"], model: "La doctora me ha dado unas pastillas para matar las bacterias, porque tengo una infección aquí, en el cuello, por dentro, y me duele al tragar." },
    { id: "empresa", line: "La empresa ha despedido a cien trabajadores por culpa de la crisis.", gloss: "The company has laid off a hundred workers because of the crisis.", banned: ["empresa", "despedido", "crisis"], keys: ["compañía", "echado", "echar", "trabajo", "dinero", "economía", "cien", "personas"], model: "La compañía ha echado a cien personas de golpe, porque la economía va fatal y no tienen dinero para pagarles." },
    { id: "reserva", line: "Para reservar mesa en ese restaurante hay que llamar con un mes de antelación.", gloss: "To book a table at that restaurant you have to ring a month in advance.", banned: ["reservar", "restaurante", "antelación"], keys: ["mesa", "llamar", "antes", "mes", "sitio", "comer", "cenar", "lleno"], model: "Si quieres cenar en ese sitio, tienes que llamar un mes antes para guardar una mesa, porque siempre está lleno." },
  ],
  en: [
    { id: "rent", line: "Rents in the city centre have gone up so much that young people are moving out to the suburbs.", gloss: "Los alquileres en el centro han subido tanto que los jóvenes se van a las afueras.", banned: ["rent", "centre", "young"], keys: ["pay", "flat", "house", "expensive", "city", "town", "move", "far", "outside", "cheaper"], model: "Living right in the middle of town costs so much every month that people in their twenties are moving further out, where it's cheaper." },
    { id: "doctor", line: "The doctor prescribed antibiotics because I've got a throat infection.", gloss: "El médico me ha recetado antibióticos porque tengo una infección de garganta.", banned: ["doctor", "antibiotics", "throat"], keys: ["gp", "medicine", "tablets", "pills", "neck", "hurts", "sore", "bacteria", "swallow"], model: "The GP gave me some tablets to kill the bacteria, because I've got an infection in my neck, on the inside, and it hurts to swallow." },
    { id: "company", line: "The company has made a hundred workers redundant because of the crisis.", gloss: "La empresa ha despedido a cien trabajadores por culpa de la crisis.", banned: ["company", "redundant", "crisis"], keys: ["firm", "sacked", "fired", "jobs", "let", "money", "economy", "hundred", "people"], model: "The firm has let a hundred people go all at once, because the economy's in a bad way and they can't afford to pay them." },
    { id: "book", line: "To book a table at that restaurant, you have to ring a month in advance.", gloss: "Para reservar mesa en ese restaurante hay que llamar con un mes de antelación.", banned: ["book", "restaurant", "advance"], keys: ["table", "ring", "call", "month", "before", "eat", "dinner", "place", "full"], model: "If you want to eat at that place, you have to ring a month before to keep a table, because it's always full." },
  ],
};
/** A banned word counts in any form that starts like it (alquiler → alquileres; book → booked, booking). */
const stem = (w: string) => {
  const n = norm(w).trim();
  return n.length <= 5 ? n : n.slice(0, Math.max(5, n.length - 2));
};
export function checkBlind(b: Blind, said: string): { used: string[]; idea: boolean; enough: boolean } {
  const t = norm(said);
  const used = b.banned.filter((w) => t.includes(` ${stem(w)}`));
  return { used, idea: b.keys.some((k) => has(said, k) || t.includes(` ${norm(k).trim()}`)), enough: words(said) >= 12 };
}
