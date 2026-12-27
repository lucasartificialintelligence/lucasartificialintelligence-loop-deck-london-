import { ES_TIPS } from "./spanish-tips";
import { ES_ADVANCED } from "./advanced";
import type { EsLesson, EsSegment } from "@/lib/spanish";
import { FOUNDATION_LESSONS } from "./spanish-foundation";
import { ES_CAFE, ES_SHOP, ES_SPEECH, ES_WAY } from "./spanish-conversations";
import { ES_LIFE } from "./spanish-life";
import { ES_PACKS, ES_RESCUES, ES_STREET_TESTS } from "./spanish-rescue-packs";
import { ES_LABS } from "./spanish-labs";
import { ES_CONVOS_MORE } from "./spanish-convos-more";
import { ES_BOSSES, ES_LABS_2 } from "./spanish-labs2";

/**
 * Conversational Spanish for English speakers (the English → Spanish track). Spanish from Spain, as the voices are
 * (piso, pillar un café); other common forms are accepted as answers too. Every lesson: the Guide explains in English,
 * you say it in Spanish, you hear it said properly, and the traps English speakers fall into are named with the fix.
 */
const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });

export const ES_01: EsLesson = {
  id: "es01",
  module: 1,
  title: "A coffee near the station",
  goal: "Order a coffee, ask the price and the way, say where you're from and how old you are.",
  minutes: 12,
  segments: [
    g("s01", "Welcome to Spanish, out loud. I'll say something in English; you say it in Spanish, out loud. Then you'll hear it said properly. Mistakes are how this works."),
    g("s02", "One thing first: Spanish vowels are short and clean. A, e, i, o, u, each one the same every time, with no slide at the end. Not 'oh-oo', just 'o'. Listen:"),
    es("s03", "Hola. Un café con leche, por favor."),
    { id: "p01", kind: "prompt", cue: "Hello. A coffee with milk, please.", answers: ["Hola, un café con leche, por favor", "Hola, un café con leche por favor"], think: 4 },
    { id: "p02", kind: "prompt", cue: "I'm going to grab a coffee near the station.", tip: "Going to is voy a. Keep the vowels clean: no glide on voy.", answers: ["Voy a tomar un café cerca de la estación", "Voy a pillar un café cerca de la estación", "Voy a por un café cerca de la estación"], think: 6 },
    { id: "p03", kind: "prompt", cue: "How much is it?", answers: ["¿Cuánto es?", "¿Cuánto cuesta?"], think: 3 },
    { id: "p04", kind: "prompt", cue: "Can I pay by card?", answers: ["¿Puedo pagar con tarjeta?"], think: 4 },
    { id: "p05", kind: "prompt", cue: "To take away, please.", answers: ["Para llevar, por favor"], think: 3 },
    { id: "p06", kind: "prompt", cue: "Where is the station?", tip: "Where something is uses estar: está.", answers: ["¿Dónde está la estación?"], think: 4 },
    { id: "p07", kind: "prompt", cue: "I'm twenty-eight.", tip: "In Spanish you don't are an age, you have it: tengo, and años.", answers: ["Tengo veintiocho años"], think: 4 },
    { id: "p08", kind: "prompt", cue: "I don't understand. More slowly, please.", answers: ["No entiendo. Más despacio, por favor", "No entiendo, más despacio por favor", "No lo entiendo. Más despacio, por favor"], think: 5 },
    { id: "p09", kind: "prompt", cue: "I'm English. I'm from London.", tip: "Where you're from and what you are use ser: soy. A woman says inglesa.", answers: ["Soy inglés. Soy de Londres", "Soy inglesa. Soy de Londres", "Soy inglés, de Londres", "Soy inglesa, de Londres"], think: 5 },
    { id: "p10", kind: "prompt", cue: "The bill, please.", answers: ["La cuenta, por favor"], think: 3 },
    g("s04", "That's the first lesson. Today, say one of these out loud when nobody's listening: un café con leche, por favor."),
  ],
};

export const ES_02: EsLesson = {
  id: "es02",
  module: 2,
  title: "Viewing a flat and chatting about where you live",
  goal: "Describe the rooms, say how you feel about the area, ask about the rent and the metro.",
  trains: "ser and estar, and words agreeing, naturally",
  minutes: 12,
  segments: [
    g("s01", "You're viewing a flat with an agent. She shows you round; you say what you think and ask questions. Along the way: ser for what something is like, estar for where it is and how you are, and words that agree."),
    es("s02", "Hola, pasa, pasa. Este es el piso."),
    { id: "p01", kind: "prompt", cue: "The flat is really bright, even though it's small.", answers: ["El piso es muy luminoso aunque es pequeño", "El piso está muy luminoso aunque es pequeño", "El piso es muy luminoso, aunque sea pequeño"], think: 7 },
    { id: "p02", kind: "prompt", cue: "The kitchen is small.", answers: ["La cocina es pequeña"], think: 3 },
    { id: "p03", kind: "prompt", cue: "I'm tired.", tip: "How you are right now: estar. A woman says cansada.", answers: ["Estoy cansado", "Estoy cansada"], think: 3 },
    { id: "p04", kind: "prompt", cue: "My sister is a doctor.", answers: ["Mi hermana es médica", "Mi hermana es doctora", "Mi hermana es médico"], think: 4 },
    { id: "p05", kind: "prompt", cue: "The bathroom is on the left.", answers: ["El baño está a la izquierda"], think: 4 },
    { id: "p06", kind: "prompt", cue: "The rent is very expensive.", answers: ["El alquiler es muy caro"], think: 4 },
    { id: "p07", kind: "prompt", cue: "Is there a supermarket nearby?", tip: "Is there, there is: hay.", answers: ["¿Hay un supermercado cerca?", "¿Hay algún supermercado cerca?", "¿Hay un supermercado por aquí?"], think: 4 },
    { id: "p08", kind: "prompt", cue: "The house is white and the door is red.", answers: ["La casa es blanca y la puerta es roja"], think: 5 },
    { id: "p09", kind: "prompt", cue: "We're in the living room.", answers: ["Estamos en el salón", "Estamos en la sala"], think: 3 },
    es("s04", "El alquiler son ochocientos euros al mes."),
    { id: "p10", kind: "prompt", cue: "Are the bills included?", tip: "Bills: los gastos.", answers: ["¿Los gastos están incluidos?", "¿Están incluidos los gastos?"], think: 5, ways: [{ label: "Simpler", text: "¿Y los gastos?" }] },
    { id: "p11", kind: "prompt", cue: "Is it near the metro?", tip: "Where something is: está.", answers: ["¿Está cerca del metro?"], think: 4, ways: [{ label: "Another way", text: "¿Hay metro cerca?" }] },
    { id: "p12", kind: "prompt", cue: "I like it. I'm interested.", answers: ["Me gusta. Me interesa", "Me gusta, me interesa", "Me gusta mucho. Me interesa"], think: 5, ways: [{ label: "If you're not sure", text: "Me lo tengo que pensar." }] },
    g("s03", "Done. Today, describe your own kitchen in your head: mi cocina es… and remember, it's es."),
  ],
};

export const ES_03: EsLesson = {
  id: "es03",
  module: 3,
  title: "Small talk and everyday mix-ups",
  goal: "Introduce yourself, talk about work and plans, and step round the false friends that catch English speakers out.",
  trains: "false friends inside real sentences: embarazada, actualmente, librería, realizar, excitado",
  minutes: 10,
  segments: [
    g("s01", "Small talk at a friend's party. You introduce yourself and chat about work and plans. Along the way, a few Spanish words look English and mean something else: some are famous for causing a laugh. Let's not."),
    es("s02", "¡Hola! No nos conocemos, ¿verdad?"),
    { id: "p08", kind: "prompt", cue: "Hi! I'm Sam. I'm from London.", answers: ["¡Hola! Soy Sam. Soy de Londres", "Hola, soy Sam, soy de Londres", "Hola, me llamo Sam. Soy de Londres"], think: 5 },
    es("s03", "¿Y a qué te dedicas?"),
    { id: "p09", kind: "prompt", cue: "I work in an office. And you?", answers: ["Trabajo en una oficina. ¿Y tú?", "Trabajo en una oficina, ¿y tú?"], think: 5, ways: [{ label: "Ask back", text: "¿Y tú, a qué te dedicas?" }] },
    { id: "p01", kind: "prompt", cue: "I'm embarrassed: I'm running late.", tip: "Embarrassed is vergüenza. Embarazada means pregnant.", answers: ["Me da vergüenza, voy tarde", "Qué vergüenza, llego tarde", "Qué vergüenza, voy tarde"], think: 5, watch: [{ said: "embarazada", tag: "false-friend", fix: "Embarazada means pregnant. For embarrassed, say qué vergüenza or me da vergüenza." }, { said: "embarazado", tag: "false-friend", fix: "Embarazado means pregnant. For embarrassed, say qué vergüenza or me da vergüenza." }] },
    { id: "p02", kind: "prompt", cue: "Actually, I've been living here for six months.", tip: "Actually is en realidad, or la verdad. Actualmente means nowadays.", answers: ["En realidad llevo seis meses viviendo aquí", "La verdad es que llevo seis meses aquí", "En realidad llevo seis meses aquí", "La verdad es que llevo seis meses viviendo aquí"], think: 7, watch: [{ said: "actualmente", tag: "false-friend", fix: "Actualmente means at the moment. For actually, say en realidad or la verdad es que." }] },
    { id: "p03", kind: "prompt", cue: "At the moment I work in a library.", tip: "Here actualmente is right. And a library is a biblioteca; a librería sells books.", answers: ["Actualmente trabajo en una biblioteca", "Ahora trabajo en una biblioteca", "Ahora mismo trabajo en una biblioteca"], think: 5, watch: [{ said: "libreria", tag: "false-friend", fix: "A librería is a bookshop. A library is a biblioteca." }] },
    { id: "p04", kind: "prompt", cue: "I didn't realise.", tip: "To realise is darse cuenta. Realizar means to carry out.", answers: ["No me di cuenta"], think: 3, watch: [{ said: "realice", tag: "false-friend", fix: "Realizar means to carry out. For realise, say darse cuenta: no me di cuenta." }, { said: "no realize", tag: "false-friend", fix: "Realizar means to carry out. For realise, say darse cuenta: no me di cuenta." }] },
    { id: "p05", kind: "prompt", cue: "He's very sensitive.", tip: "Sensitive is sensible. Sensible, in English, is sensato.", answers: ["Es muy sensible"], think: 3 },
    { id: "p06", kind: "prompt", cue: "I've got a cold.", tip: "In Spain, estar constipado means having a cold, not what it sounds like.", answers: ["Estoy resfriado", "Estoy resfriada", "Tengo un resfriado", "Estoy constipado", "Estoy constipada"], think: 3 },
    { id: "p07", kind: "prompt", cue: "I'm really looking forward to the trip.", tip: "Say me hace mucha ilusión. Avoid excitado: it usually means aroused.", answers: ["Me hace mucha ilusión el viaje", "Tengo muchas ganas del viaje", "Tengo muchas ganas de hacer el viaje"], think: 6, watch: [{ said: "excitado", tag: "false-friend", fix: "Excitado usually means aroused. Say me hace mucha ilusión or tengo muchas ganas." }, { said: "excitada", tag: "false-friend", fix: "Excitada usually means aroused. Say me hace mucha ilusión or tengo muchas ganas." }] },
    g("s04", "Done. Today, catch yourself before one false friend: vergüenza, not embarazada."),
  ],
};


/** The conversations (after the foundation); ES_ALL includes the foundation lessons, for pages and lookups. */

/**
 * The conversations: real-life scenes to practise any time after the foundation (Gemini, 17 Dec). Lesson 1, the coffee
 * near the station, is the foundation's step 8, so it isn't repeated here. ES_SPEECH is the bridge to real speed.
 */
export const ES_LESSONS: EsLesson[] = [ES_CAFE, ES_02, ES_WAY, ES_03, ES_SHOP];
export const ES_ALL: EsLesson[] = [...FOUNDATION_LESSONS, ES_01, ES_SPEECH, ...ES_LESSONS, ...ES_TIPS, ...ES_ADVANCED, ...ES_LIFE, ...ES_RESCUES, ...ES_PACKS, ...ES_STREET_TESTS, ...ES_LABS, ...ES_LABS_2, ...ES_BOSSES, ...ES_CONVOS_MORE];
export const esLesson = (id: string) => ES_ALL.find((l) => l.id === id) ?? null;
