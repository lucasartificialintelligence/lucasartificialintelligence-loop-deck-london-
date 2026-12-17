import type { EsLesson, EsSegment } from "@/lib/spanish";

/**
 * Real-life scenes for the Spanish track (the owner's list, 17 Dec): ordering and paying at a café; finding your way;
 * the shop or pharmacy. The flat and small talk are content/spanish.ts (es02, es03). Each scene: the other person
 * speaks Spanish, you answer, and some turns show two or three ways to answer (simple, polite, asking to clarify), so
 * you learn to steer a real exchange. Plus the bridge to real speed: linked words, fillers, slowing someone down.
 */
const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string, rate?: number): EsSegment => ({ id, kind: "say", lang: "es", text, ...(rate ? { rate } : {}) });

export const ES_CAFE: EsLesson = {
  id: "es10",
  module: 1,
  title: "Ordering and paying at a café",
  goal: "Order food and drink, react when something isn't available, ask what you owe and pay.",
  trains: "quiero, ¿cuánto es?, polite repair phrases",
  minutes: 10,
  segments: [
    g("s01", "You're at a café in Madrid. The waiter speaks first; you answer. When there's more than one good way to answer, you'll hear them."),
    es("s02", "Hola, buenos días. ¿Qué te pongo?"),
    { id: "p01", kind: "prompt", cue: "A white coffee and a croissant, please.", answers: ["Un café con leche y un cruasán, por favor", "Un café con leche y un croissant, por favor", "Quiero un café con leche y un cruasán, por favor"], think: 6, ways: [{ label: "Simple", text: "Un café con leche, por favor." }, { label: "Polite", text: "¿Me pone un café con leche, por favor?" }] },
    es("s03", "Lo siento, no quedan cruasanes."),
    g("s04", "There are no croissants left. Just have the coffee, then."),
    { id: "p02", kind: "prompt", cue: "OK, just the coffee then, thanks.", answers: ["Vale, solo el café, gracias", "Pues solo el café, gracias", "Entonces solo el café, gracias"], think: 5, ways: [{ label: "Ask for something else", text: "¿Tiene tostadas?" }] },
    es("s05", "¿Para tomar aquí o para llevar?"),
    { id: "p03", kind: "prompt", cue: "To have here.", answers: ["Para tomar aquí", "Aquí, por favor", "Para aquí"], think: 3, ways: [{ label: "Didn't catch it", text: "Perdón, ¿cómo?" }] },
    { id: "p04", kind: "prompt", cue: "How much is it?", answers: ["¿Cuánto es?", "¿Qué le debo?", "¿Cuánto le debo?"], think: 3, ways: [{ label: "Polite", text: "¿Qué le debo?" }] },
    es("s06", "Son dos euros con cincuenta."),
    { id: "p05", kind: "prompt", cue: "Can I pay by card?", answers: ["¿Puedo pagar con tarjeta?", "¿Se puede pagar con tarjeta?"], think: 4 },
    es("s07", "Sí, claro. Aquí tiene."),
    { id: "p06", kind: "prompt", cue: "Thanks. Have a nice day!", answers: ["Gracias, que tenga un buen día", "Gracias, buen día", "Gracias, hasta luego"], think: 4, ways: [{ label: "Casual", text: "¡Gracias, hasta luego!" }] },
    g("s08", "Café done: ordering, a change of plan, and paying, all out loud."),
  ],
};

export const ES_WAY: EsLesson = {
  id: "es11",
  module: 3,
  title: "Finding your way and asking for help",
  goal: "Ask where a station or street is, cope with fast directions, and ask someone to repeat or slow down.",
  trains: "¿dónde está?, más despacio, hay, estar for where",
  minutes: 10,
  segments: [
    g("s01", "You're lost in a Spanish town. Stop someone, ask the way, and keep the conversation under control when they answer fast."),
    { id: "p01", kind: "prompt", cue: "Excuse me, where's the station?", answers: ["Perdone, ¿dónde está la estación?", "Perdona, ¿dónde está la estación?", "Disculpe, ¿dónde está la estación?"], think: 5, ways: [{ label: "Extra polite", text: "Perdone, ¿me puede decir dónde está la estación?" }] },
    es("s02", "Sigue todo recto y luego gira a la derecha, en la segunda calle.", 1.1),
    g("s03", "That was fast. Ask her to slow down."),
    { id: "p02", kind: "prompt", cue: "Sorry, more slowly, please.", answers: ["Perdón, más despacio, por favor", "Perdona, más despacio, por favor", "Más despacio, por favor"], think: 4, ways: [{ label: "Ask to repeat", text: "¿Puede repetirlo, por favor?" }] },
    es("s04", "Todo recto. Luego, a la derecha.", 0.8),
    { id: "p03", kind: "prompt", cue: "Straight on, then right?", answers: ["¿Todo recto y luego a la derecha?", "Todo recto y luego a la derecha"], think: 5 },
    es("s05", "Eso es."),
    { id: "p04", kind: "prompt", cue: "Is it far?", answers: ["¿Está lejos?"], think: 3 },
    es("s06", "No, a cinco minutos andando."),
    { id: "p05", kind: "prompt", cue: "Is there a bus?", answers: ["¿Hay un autobús?", "¿Hay autobús?"], think: 3 },
    { id: "p06", kind: "prompt", cue: "I'm lost. Can you help me?", answers: ["Estoy perdido. ¿Me puede ayudar?", "Estoy perdida. ¿Me puede ayudar?", "Me he perdido. ¿Me puede ayudar?"], think: 6, ways: [{ label: "Informal", text: "Me he perdido, ¿me ayudas?" }] },
    { id: "p07", kind: "prompt", cue: "Thank you very much!", answers: ["Muchas gracias"], think: 2 },
    g("s07", "Found it. And you kept control when she spoke fast: that's the skill that matters."),
  ],
};

export const ES_SHOP: EsLesson = {
  id: "es12",
  module: 5,
  title: "At the shop or pharmacy",
  goal: "Say what you need, ask about sizes, prices and options, and say thank you or no thanks naturally.",
  trains: "necesito, tengo, numbers, este and esta",
  minutes: 10,
  segments: [
    g("s01", "First a pharmacy, then a clothes shop. Say what you need, ask about options and prices, and finish politely."),
    es("s02", "Buenas tardes. ¿Qué necesita?"),
    { id: "p01", kind: "prompt", cue: "I need something for a headache.", tip: "A headache: dolor de cabeza.", answers: ["Necesito algo para el dolor de cabeza"], think: 6 },
    es("s03", "¿Pastillas o sobres?"),
    { id: "p02", kind: "prompt", cue: "Tablets, please.", answers: ["Pastillas, por favor"], think: 3, ways: [{ label: "Not sure", text: "¿Qué me recomienda?" }] },
    { id: "p03", kind: "prompt", cue: "How much are they?", answers: ["¿Cuánto cuestan?", "¿Cuánto es?"], think: 3 },
    g("s04", "Now a clothes shop. You've found a jumper you like."),
    { id: "p04", kind: "prompt", cue: "Do you have a bigger size?", tip: "A size: una talla.", answers: ["¿Tiene una talla más grande?", "¿Tienen una talla más grande?"], think: 5, ways: [{ label: "Smaller", text: "¿Tiene una talla más pequeña?" }] },
    { id: "p05", kind: "prompt", cue: "Can I try it on?", answers: ["¿Me lo puedo probar?", "¿Puedo probármelo?"], think: 4 },
    { id: "p06", kind: "prompt", cue: "This one, please.", answers: ["Este, por favor", "Esta, por favor", "Este por favor"], think: 3 },
    es("s05", "¿Algo más?"),
    { id: "p07", kind: "prompt", cue: "No, thanks, that's all.", answers: ["No, gracias, eso es todo", "No, gracias, nada más"], think: 4 },
    { id: "p08", kind: "prompt", cue: "Can I pay in cash?", answers: ["¿Puedo pagar en efectivo?"], think: 4 },
    g("s06", "Shopping done: needs, options, sizes and paying."),
  ],
};

export const ES_SPEECH: EsLesson = {
  id: "esrs",
  module: 0,
  title: "Real speech: catching fast Spanish",
  goal: "How native speakers link words and use fillers, and how to slow them down politely.",
  trains: "linked words, pues, o sea, vale, ¿sabes?, slowing someone down",
  minutes: 8,
  segments: [
    g("s01", "Slow, separate words are fine to start with. Real Spanish runs them together, fast. Here's one sentence slowly, then at natural speed."),
    es("s02", "¿Qué quieres tomar?", 0.75),
    es("s03", "¿Qué quieres tomar?", 1.15),
    { id: "p01", kind: "prompt", cue: "Say it back, as fast as she did.", answers: ["¿Qué quieres tomar?"], think: 3 },
    g("s04", "Words join up: los amigos sounds like lo-sa-mi-gos."),
    es("s05", "Los amigos están en el bar.", 1.15),
    { id: "p02", kind: "prompt", cue: "Say it back: the friends are in the bar.", answers: ["Los amigos están en el bar"], think: 4 },
    g("s06", "Fillers buy you time. Pues: well. O sea: I mean. Vale: OK. ¿Sabes?: you know?"),
    { id: "p03", kind: "prompt", cue: "Well… I don't know.", answers: ["Pues… no sé", "Pues no sé", "Pues no lo sé"], think: 3 },
    { id: "p04", kind: "prompt", cue: "OK, I mean, tomorrow.", answers: ["Vale, o sea, mañana", "Vale, o sea mañana"], think: 4 },
    es("s07", "Mañana no puedo porque tengo que trabajar, ¿sabes?", 1.15),
    g("s08", "Too fast? Slow her down, politely."),
    { id: "p05", kind: "prompt", cue: "Can you speak more slowly, please?", answers: ["¿Puedes hablar más despacio, por favor?", "¿Puede hablar más despacio, por favor?", "Más despacio, por favor"], think: 5, ways: [{ label: "Ask for one word", text: "¿Qué significa esa palabra?" }] },
    es("s09", "Mañana no puedo. Tengo que trabajar.", 0.8),
    { id: "p06", kind: "prompt", cue: "Ah, you have to work tomorrow.", answers: ["Ah, tienes que trabajar mañana", "Ah, mañana tienes que trabajar"], think: 5 },
    g("s10", "That's the real skill: catch the key words, use a filler while you think, and slow people down when you need to."),
  ],
};
