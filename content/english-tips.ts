import type { Lesson, PromptSegment, Segment, Tag, TipCardData } from "@/lib/types";

/**
 * Trucos y consejos para principiantes: the English mirror of the Spanish hints & tips (content/spanish-tips.ts), for
 * Spanish speakers learning English (the owner's Gemini blueprint, 17 Dec). Not a literal translation: each one is the
 * mirror-image shortcut a Spanish speaker needs, often "good news, English is simpler here" (one "you", one "I was"),
 * sometimes the opposite trap (do / did for questions, ago at the end, "it" can't be dropped). Explanations in plain
 * Spanish, answers in English, no grammar words. Numbered as the blueprint numbers them (1–30).
 */
const g = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });
const en = (id: string, text: string): Segment => ({ id, kind: "say", voice: "a", lang: "en", text });
const local = (id: string, text: string): Segment => ({ id, kind: "say", voice: "local", lang: "en", text });
type Extra = Partial<Pick<PromptSegment, "mistakes" | "tune" | "reset">>;
const P = (id: string, es: string, answers: string[], tags: Tag[], think = 3, x: Extra = {}): Segment => ({ id, kind: "prompt", es, answers: answers.map((text) => ({ text })), tags, think, ...x });
/** A Diego slip and the Guide's fix: heard only when the answer wasn't clean (lib/drill.ts). */
const slip = (said: string, fix: string) => ({ mistakes: [{ said, fix }] });
const T = (n: number, title: string, titleEs: string, goalEs: string, minutes: number, card: TipCardData, segments: Segment[]): Lesson => ({ id: `enh${n}`, module: 0, track: "tip", title, titleEs, goalEs, minutes, card, segments });
const CLOSE = "Y si quieres seguir subiendo de nivel rápido, ¡salta al siguiente truco!";

export const ENH1 = T(1, "-ing for every action", "Una sola terminación: -ing", "Walking, eating, opening: en inglés no hay -ando y -iendo, solo -ing.", 5,
  { title: "-ing para todo", rows: [{ say: "-ing", means: "-ando y -iendo, los dos", then: "walk → walking · eat → eating · open → opening" }], rules: ["Buena noticia: una sola terminación para todo.", "Dos detalles: si acaba en e muda, se va (make → making). Y si acaba en vocal + consonante corta, se dobla (run → running, swim → swimming)."] },
  [
    g("s01", "Buena noticia: en inglés no hay -ando y -iendo. Solo -ing, pegado a la acción."),
    en("s02", "Walk, walking. Eat, eating. Open, opening."),
    P("p01", "Caminando.", ["Walking"], ["final-consonant"]),
    P("p02", "Comiendo.", ["Eating"], ["final-consonant"]),
    P("p03", "Abriendo.", ["Opening"], ["final-consonant"]),
    P("p04", "Corriendo. Ojo: la n se dobla.", ["Running"], ["final-consonant"]),
    P("p05", "Haciendo la cena. Make pierde la e.", ["Making dinner"], ["final-consonant"]),
    P("p06", "Estoy caminando.", ["I'm walking", "I am walking"], ["linking"], 3, slip("I'm walk.", "Falta el -ing: I'm walking.")),
    P("p07", "Estaba comiendo.", ["I was eating"], ["weak-form"], 3),
    g("s03", "Así de fácil: -ing para todo. " + CLOSE),
  ]);

export const ENH2 = T(2, "Pronunciation shortcuts", "Atajos de pronunciación", "La k muda, la e muda, la th, la h que sí suena, y la v.", 6,
  { title: "Cinco sonidos que delatan", rows: [
    { say: "kn-", means: "la k no suena", then: "know, knife" },
    { say: "-e final", means: "no suena", then: "make, home" },
    { say: "th", means: "la lengua entre los dientes", then: "think (sin voz) · this (con voz)" },
    { say: "h", means: "suena, como una j muy suave", then: "hotel, hospital (muda solo en hour, honest)" },
    { say: "v · b", means: "la v con el labio en los dientes", then: "very ≠ berry" },
  ], rules: ["Lo contrario que en español: allí la h es muda; aquí casi siempre suena."] },
  [
    g("s01", "Cinco sonidos que hacen que se note que eres hispanohablante. Uno a uno."),
    en("s02", "Know. Knife. Make. Home."),
    P("p01", "Lo sé. La k no suena.", ["I know"], ["silent-letter"]),
    P("p02", "Un cuchillo.", ["A knife"], ["silent-letter"]),
    P("p03", "Casa, hogar. La e no suena.", ["Home"], ["silent-letter"]),
    en("s03", "Think. This."),
    P("p04", "Pienso. Lengua entre los dientes.", ["I think"], ["th"], 3, slip("I tink.", "Lengua entre los dientes: think.")),
    P("p05", "Esto.", ["This"], ["th"], 3, slip("Dis.", "Lengua entre los dientes, con voz: this.")),
    en("s04", "Hotel. Hospital."),
    P("p06", "Un hotel. La h suena.", ["A hotel"], ["silent-h"], 3, slip("An otel.", "La h suena, como una j suave: a hotel.")),
    P("p07", "Muy bueno. Labio en los dientes para la v.", ["Very good"], ["b-v"], 3, slip("Bery good.", "Labio de abajo en los dientes: very.")),
    g("s05", "Cinco sonidos, y ya suenas mucho más natural. " + CLOSE),
  ]);

export const ENH3 = T(3, "Sound fluent before you are", "Suena fluido antes de serlo", "Saluda, suelta un gancho que les haga preguntar why, y da tu respuesta ensayada: firstly, also, and another thing.", 7,
  { title: "La fórmula para llevar la conversación", lead: "No esperes preguntas al azar: lleva la charla a un tema que ya has ensayado.", rows: [
    { say: "Saluda", means: "Hi, how are you?" },
    { say: "Suelta el gancho", means: "algo atrevido que provoque un why?", sound: "Your city has much better food than mine." },
    { say: "Tu respuesta", means: "en tres golpes", sound: "Firstly… Also… And another thing…" },
  ] },
  [
    g("s01", "Un truco para sonar fluido antes de serlo: tú decides el tema. Tres pasos."),
    P("p01", "Hola, ¿qué tal?", ["Hi how are you", "Hello how are you"], ["linking"], 3, { tune: "fall" }),
    local("s02", "Good, thanks. You?"),
    P("p02", "Tu ciudad tiene mucha mejor comida que la mía.", ["Your city has much better food than mine"], ["th", "schwa"], 5),
    local("s03", "Really? Why?"),
    g("s04", "¡Ahí está! Why. Y tú ya tienes la respuesta. Primero, los tres conectores."),
    P("p03", "En primer lugar.", ["Firstly", "First"], ["final-consonant"], 2),
    P("p04", "Además, también.", ["Also"], ["dark-l"], 2),
    P("p05", "Y otra cosa.", ["And another thing"], ["th"], 2),
    P("p06", "En primer lugar, la comida es increíble.", ["Firstly the food is amazing", "First the food is amazing"], ["th"], 4),
    P("p07", "Además, la gente es simpática.", ["Also the people are friendly", "Also the people are really friendly"], ["th"], 4),
    P("p08", "Y otra cosa, el tiempo es mejor.", ["And another thing the weather is better"], ["th"], 5),
    g("s06", "Otra vez, con otro tema: su país. Saluda, suelta el cebo, y tus tres golpes."),
    P("p09", "Hola, ¿cómo estás?", ["Hello how are you", "Hi how are you"], ["linking"], 3, { tune: "fall" }),
    local("s07", "Not bad, you?"),
    P("p10", "Tu país es mejor que mi país.", ["Your country is better than mine", "Your country is better than my country"], ["schwa"], 4, slip("Your country is more good than my country.", "Nunca more good: better than.")),
    local("s08", "Oh yeah? Why?"),
    P("p11", "Primero, tu país tiene mejor comida.", ["Firstly your country has better food", "First your country has better food"], ["final-consonant"], 4, slip("Firstly your country have better food.", "Con country, has: your country has.")),
    P("p12", "También las playas son mejores.", ["Also the beaches are better", "The beaches are better too"], ["th"], 4, slip("Also the beaches are betters.", "Better nunca cambia: the beaches are better.")),
    P("p13", "Y otra cosa, prefiero la cultura.", ["And another thing I prefer the culture"], ["th"], 4, slip("And another thing I prefer the cultura.", "En inglés: culture, «kʌl-cher».")),
    g("s09", "Ahora la secuencia entera: el cebo y tus tres golpes, de memoria."),
    P("p14", "Todo: tu país es mejor que mi país. Primero, la comida. También, las playas. Y otra cosa, la cultura.", ["Your country is better than mine firstly your country has better food also the beaches are better and another thing I prefer the culture", "Your country is better than my country firstly your country has better food also the beaches are better and another thing I prefer the culture"], ["th"], 14),
    g("s05", "Cambia el tema por cualquiera que te guste, ensaya tus tres golpes, y lleva ahí cada charla. " + CLOSE),
  ]);

export const ENH4 = T(4, "Better and the best", "Mejor y el mejor: better y the best", "Nunca more good: better. Y the best para todo: the best car, the best beer.", 5,
  { title: "Mejor, el mejor, peor", rows: [
    { say: "better", means: "mejor", then: "this coffee is better" },
    { say: "the best", means: "el mejor, la mejor, lo mejor", then: "the best car · the best beer · it's the best" },
    { say: "worse · the worst", means: "peor · el peor", then: "it's worse · the worst car" },
    { say: "the worst", means: "el peor, la peor, lo peor", then: "the worst car · the worst beer · it's the worst" },
  ], rules: ["Nunca more good ni the most good.", "En inglés no hay el, la, lo: siempre the best y the worst, con una cosa o sin ella."] },
  [
    g("s01", "Mejor es better. El mejor, la mejor y lo mejor: siempre the best. Nunca more good."),
    P("p01", "Mejor.", ["Better"], ["glottal-t"], 2),
    P("p02", "Este café es mejor.", ["This coffee is better"], ["th", "glottal-t"], 4, slip("This coffee is more good.", "Nunca more good: better.")),
    P("p03", "El mejor coche.", ["The best car"], ["th"], 3),
    P("p04", "La mejor cerveza.", ["The best beer"], ["th"], 3),
    P("p05", "Es lo mejor.", ["It's the best"], ["th"], 3),
    P("p06", "Es peor.", ["It's worse"], ["schwa"], 3, slip("It's more bad.", "Nunca more bad: worse.")),
    P("p07", "El peor coche.", ["The worst car"], ["schwa"], 3),
    P("p08", "La peor cerveza.", ["The worst beer"], ["schwa"], 3, slip("The most bad beer.", "Nunca most bad: the worst beer.")),
    P("p09", "Es lo peor.", ["It's the worst"], ["schwa"], 3, slip("It's the more bad.", "Lo peor: it's the worst.")),
    g("s03", "Ahora rellena el hueco: ¿the best o the worst? Di la frase entera."),
    P("p10", "The, hueco, car. El mejor coche.", ["The best car"], ["th"], 3),
    P("p11", "The, hueco, beer. La peor cerveza.", ["The worst beer"], ["schwa"], 3),
    P("p12", "It's the, hueco. Es lo mejor.", ["It's the best"], ["th"], 3),
    P("p13", "The, hueco, car. El peor coche.", ["The worst car"], ["schwa"], 3),
    P("p14", "The, hueco, beer. La mejor cerveza.", ["The best beer"], ["th"], 3),
    P("p15", "It's the, hueco. Es lo peor.", ["It's the worst"], ["schwa"], 3),
    g("s02", "Better, the best, worse, the worst. Sin el, la ni lo. " + CLOSE),
  ]);

export const ENH5 = T(5, "Good or well", "Good o well: bueno o bien", "Good para cómo es una cosa o persona; well para cómo se hace algo.", 5,
  { title: "Good o well", rows: [
    { say: "good", means: "bueno: cómo es algo o alguien", then: "the food is good · a good film" },
    { say: "well", means: "bien: cómo se hace algo", then: "I speak English well" },
    { say: "bad · badly", means: "malo · mal", then: "it's bad · she sings badly" },
  ], rules: ["Para cómo estás, I'm good y I'm well valen los dos. En la calle oirás mucho I'm good."] },
  [
    g("s01", "Good describe una cosa o persona. Well describe cómo se hace algo."),
    P("p01", "La comida es buena.", ["The food is good"], ["th"], 3),
    P("p02", "Una buena película.", ["A good film", "A good movie"], ["dark-l"], 3),
    P("p03", "Hablo inglés bien.", ["I speak English well", "I speak good English"], ["dark-l"], 4, slip("I speak English good.", "Cómo hablas: well. I speak English well.")),
    P("p04", "Ella canta bien.", ["She sings well"], ["dark-l"], 3, slip("She sings good.", "Cómo canta: well.")),
    P("p05", "Estoy bien.", ["I'm good", "I'm well", "I'm fine"], ["linking"], 2),
    P("p06", "Ella canta mal.", ["She sings badly"], ["final-consonant"], 3),
    P("p07", "Es malo.", ["It's bad"], ["final-consonant"], 2),
    g("s03", "Ahora la cuadrícula entera: good y bad para la persona o la cosa; well y badly para cómo se hace."),
    P("p08", "El hombre es bueno.", ["The man is good"], ["th"], 3, slip("The man is well.", "Cómo es el hombre: good.")),
    P("p09", "El equipo es bueno.", ["The team is good"], ["th"], 3),
    P("p10", "Hablamos español bien.", ["We speak Spanish well"], ["dark-l"], 4, slip("We speak Spanish good.", "Cómo lo hablamos: well.")),
    P("p11", "El hombre es malo.", ["The man is bad"], ["th"], 3),
    P("p12", "El equipo es malo.", ["The team is bad", "The team is rubbish"], ["th"], 3),
    P("p13", "Hablamos español mal.", ["We speak Spanish badly", "We speak bad Spanish"], ["final-consonant"], 4, slip("We speak Spanish bad.", "Cómo lo hablamos: badly.")),
    g("s04", "Rellena el hueco: ¿good, well, bad o badly? Di la frase entera."),
    P("p14", "She sings, hueco. Ella canta bien.", ["She sings well"], ["dark-l"], 3),
    P("p15", "The team is, hueco. El equipo es malo.", ["The team is bad"], ["th"], 3),
    P("p16", "We speak Spanish, hueco. Hablamos español mal.", ["We speak Spanish badly"], ["final-consonant"], 4),
    P("p17", "The man is, hueco. El hombre es bueno.", ["The man is good"], ["th"], 3),
    g("s02", "Good y bad para la cosa; well y badly para cómo se hace. Y nunca cambian, sea él o ella. " + CLOSE),
  ]);

export const ENH6 = T(6, "For, to or since", "For, to o since: el para y el por del inglés", "To para el propósito (I came to see you), for para cuánto tiempo, since para desde cuándo.", 6,
  { title: "La trampa número uno", rows: [
    { say: "to + acción", means: "para hacer algo", then: "I came to see you (nunca for see)" },
    { say: "for + tiempo", means: "cuánto tiempo", then: "for two years" },
    { say: "since + momento", means: "desde cuándo", then: "since 2024 · since Monday" },
    { say: "for + persona", means: "para alguien", then: "it's for you · a table for two" },
    { say: "for + precio", means: "por cuánto", then: "I bought the beer for three dollars" },
  ], rules: ["Para + acción casi nunca es for: I study to learn.", "Desde hace dos años es for two years, no since two years."] },
  [
    g("s01", "La trampa número uno: para + acción no es for. Es to. I came to see you."),
    P("p01", "Vine para verte.", ["I came to see you"], ["weak-form"], 3, slip("I came for see you.", "Para + acción: to. I came to see you.")),
    P("p02", "Estudio para aprender.", ["I study to learn"], ["weak-form"], 3, slip("I study for learn.", "Para + acción: to.")),
    P("p03", "Es para ti.", ["It's for you"], ["weak-form"], 2),
    g("s02", "Y para el tiempo: for, cuánto tiempo; since, desde cuándo."),
    P("p04", "Vivo aquí desde hace dos años.", ["I've lived here for two years", "I've been living here for two years"], ["weak-form"], 5, slip("I live here since two years.", "Cuánto tiempo: for two years, y I've lived.")),
    P("p05", "Vivo aquí desde 2024.", ["I've lived here since 2024", "I've been living here since 2024"], ["weak-form"], 5),
    P("p06", "Te espero desde el lunes.", ["I've been waiting since Monday"], ["weak-form"], 4),
    g("s04", "Buenas noticias: casi todo lo demás es for. Para y por, la misma palabra."),
    P("p07", "Una mesa para dos.", ["A table for two"], ["weak-form"], 3, slip("A table to two.", "Para alguien: for. A table for two.")),
    P("p08", "Es para mi padre.", ["It's for my father", "It's for my dad"], ["weak-form", "th"], 3),
    P("p09", "Es para mi amigo.", ["It's for my friend"], ["weak-form"], 3),
    P("p10", "Caminé por dos horas.", ["I walked for two hours"], ["weak-form", "silent-h"], 4, slip("I walked during two hours.", "Cuánto tiempo: for two hours.")),
    P("p11", "Compré la cerveza por tres dólares.", ["I bought the beer for three dollars", "I bought the beer for three quid", "I got the beer for three dollars"], ["weak-form", "th"], 5, slip("I bought the beer by three dollars.", "El precio: for three dollars.")),
    g("s05", "Rellena el hueco: ¿for o to? Di la frase entera."),
    P("p12", "A table, hueco, two.", ["A table for two"], ["weak-form"], 3),
    P("p13", "I came, hueco, see you.", ["I came to see you"], ["weak-form"], 3, slip("I came for see you.", "Con una acción: to.")),
    P("p14", "I walked, hueco, two hours.", ["I walked for two hours"], ["weak-form"], 3),
    P("p15", "I bought the beer, hueco, three dollars.", ["I bought the beer for three dollars"], ["weak-form"], 4),
    P("p16", "It's, hueco, my father.", ["It's for my father"], ["weak-form"], 3),
    g("s03", "To para una acción; for para alguien, cuánto tiempo y cuánto cuesta; since para desde cuándo. " + CLOSE),
  ]);

export const ENH7 = T(7, "Time or times", "Time o times: tiempo o vez", "Time es el tiempo (I don't have time); las veces son once, twice, three times.", 5,
  { title: "Tiempo y veces", rows: [
    { say: "time", means: "tiempo, sin contar", then: "I don't have time · what time is it?" },
    { say: "once · twice", means: "una vez · dos veces", then: "once a week · twice a day" },
    { say: "three times…", means: "tres veces y más", then: "three times · next time" },
  ], rules: ["La próxima vez: next time. Esta vez: this time."] },
  [
    g("s01", "Tiempo es time. Pero las veces se cuentan: once, twice, three times."),
    P("p01", "No tengo tiempo.", ["I don't have time", "I haven't got time"], ["final-consonant"], 3),
    P("p02", "¿Qué hora es?", ["What time is it"], ["glottal-t"], 3, { tune: "fall" }),
    P("p03", "Una vez.", ["Once", "One time"], ["linking"], 2),
    P("p04", "Dos veces.", ["Twice", "Two times"], ["linking"], 2),
    P("p05", "Tres veces.", ["Three times"], ["th"], 2),
    P("p06", "La próxima vez.", ["Next time"], ["final-consonant"], 2),
    P("p07", "Voy al gimnasio dos veces por semana.", ["I go to the gym twice a week"], ["weak-form"], 5, slip("I go to the gym two times for week.", "Por semana: a week. Twice a week.")),
    g("s02", "Time para el tiempo; once, twice, three times para las veces. " + CLOSE),
  ]);

export const ENH8 = T(8, "Never get stuck on a missing word", "Nunca te quedes sin palabra: thing y stuff", "Si no sabes la palabra, di the thing y descríbelo, o di para qué sirve.", 6,
  { title: "Trabaja con cabeza: the thing", rows: [
    { say: "the thing + cómo es", means: "describe la cosa", then: "the big thing in the forest (un árbol)" },
    { say: "the thing for + -ing", means: "para qué sirve", then: "the thing for eating (un tenedor)" },
    { say: "stuff", means: "cosas, en general", then: "my stuff" },
  ], rules: ["Y una frase de rescate: what's the word for…?", "Ojo al orden: black and white, no white and black."] },
  [
    g("s01", "Si no sabes una palabra, no te bloquees: di the thing, la cosa, y descríbela."),
    P("p01", "La cosa grande en el bosque. Un árbol.", ["The big thing in the forest"], ["th"], 4),
    P("p02", "La cosa blanca y negra con leche. Una vaca. Ojo: black and white.", ["The black and white thing with milk"], ["th"], 5),
    P("p03", "La cosa para comer. Un tenedor.", ["The thing for eating"], ["th"], 3, slip("The thing for eat.", "Después de for, -ing: the thing for eating.")),
    P("p07", "La cosa para beber. Una pajita.", ["The thing for drinking"], ["th"], 3, slip("The thing for drink.", "Después de for, -ing: the thing for drinking.")),
    P("p04", "Necesito la cosa para abrir la puerta. Una llave.", ["I need the thing for opening the door"], ["th"], 5),
    P("p05", "Mis cosas.", ["My stuff", "My things"], ["final-consonant"], 2),
    P("p06", "¿Cómo se dice…? Literalmente: ¿cuál es la palabra para…?", ["What's the word for"], ["weak-form"], 3),
    g("s03", "Ahora al revés: adivina la palabra. Oyes la descripción; tú dices qué es, en inglés."),
    local("s04", "The big thing in the forest."),
    P("p08", "¿Qué es? Un árbol.", ["A tree", "Tree", "It's a tree"], ["th"], 3, slip("A three.", "Árbol: tree, con tr, no three.")),
    local("s05", "The black and white thing with milk."),
    P("p09", "¿Qué es? Una vaca.", ["A cow", "Cow", "It's a cow"], ["schwa"], 3),
    local("s06", "The thing for eating."),
    P("p10", "¿Qué es? Un tenedor.", ["A fork", "Fork", "It's a fork"], ["final-consonant"], 3),
    local("s07", "The thing for drinking."),
    P("p11", "¿Qué es? Una pajita.", ["A straw", "Straw", "It's a straw"], ["schwa"], 3),
    g("s02", "Aprende the thing y nunca te quedarás atascado a mitad de frase. " + CLOSE),
  ]);

export const ENH9 = T(9, "How big, ago and would", "Qué tan, hace y -ía: how, ago y would", "How + big, ago al final, y would delante de cualquier acción.", 6,
  { title: "Tres reglas", rows: [
    { say: "How + big / expensive", means: "qué tan, cómo de", then: "how big is it? · how expensive is it?" },
    { say: "… ago", means: "hace…, pero al final", then: "three weeks ago · five years ago" },
    { say: "would + acción", means: "-ía: una palabra delante", then: "I would walk · I'd eat" },
  ], rules: ["Ago va al revés que hace: al final, nunca delante.", "Would no cambia nunca: I would, you would, they would."] },
  [
    g("s01", "Tres reglas. Uno: qué tan grande es: how big is it."),
    P("p01", "¿Qué tan grande es?", ["How big is it"], ["linking"], 3, { tune: "fall" }),
    P("p02", "¿Qué tan caro es?", ["How expensive is it", "How much is it"], ["linking"], 3, { tune: "fall" }),
    g("s02", "Dos: hace tres semanas. En inglés, ago va al final."),
    P("p03", "Hace tres semanas.", ["Three weeks ago"], ["th"], 3, slip("Ago three weeks.", "Ago va al final: three weeks ago.")),
    P("p04", "Hace cinco años.", ["Five years ago"], ["final-s"], 3),
    g("s03", "Tres: el -ía del español es una palabra en inglés: would, o 'd. Delante de la acción, sin cambiarla."),
    P("p05", "Caminaría.", ["I would walk", "I'd walk"], ["weak-form"], 3),
    P("p06", "Comería.", ["I would eat", "I'd eat"], ["weak-form"], 3),
    g("s04", "How + big, ago al final, would delante. " + CLOSE),
  ]);

export const ENH10 = T(10, "How expensive! What a day!", "¡Qué…!: how, so y what a", "¡Qué caro!: How expensive! o So expensive! ¡Qué día!: What a day!", 5,
  { title: "Exclamaciones", rows: [
    { say: "How + palabra!", means: "¡qué caro!, ¡qué grande!", then: "How expensive! · How big!" },
    { say: "So + palabra!", means: "lo mismo, más de calle", then: "So expensive! · So good!" },
    { say: "What a + cosa!", means: "¡qué día!, ¡qué casa!", then: "What a day! · What a house!" },
  ], rules: ["Nunca What expensive!: con una palabra que describe, How o So."] },
  [
    g("s01", "¡Qué caro! no es What expensive. Es How expensive, o So expensive."),
    P("p01", "¡Qué caro!", ["How expensive", "So expensive", "That's so expensive"], ["stress"], 2, slip("What expensive!", "Con caro: How expensive! o So expensive!")),
    P("p02", "¡Qué grande!", ["How big", "So big", "It's so big"], ["stress"], 2),
    P("p03", "¡Qué bueno!", ["So good", "How good", "That's great"], ["stress"], 2),
    g("s02", "Y con una cosa, no una descripción: What a. ¡Qué día!: What a day!"),
    P("p04", "¡Qué día!", ["What a day"], ["glottal-t"], 2),
    P("p05", "¡Qué casa tan bonita!", ["What a beautiful house", "What a lovely house"], ["glottal-t"], 3),
    g("s03", "How o So con una descripción, What a con una cosa. " + CLOSE),
  ]);

export const ENH11 = T(11, "I have been", "He sido y he estado: una sola frase", "Buena noticia: he sido y he estado son lo mismo en inglés: I've been.", 5,
  { title: "Una sola frase", rows: [{ say: "I've been", means: "he sido y he estado", then: "I've been a teacher · I've been tired · I've been to London" }, { say: "I've been a + trabajo", means: "he sido + profesión", then: "I've been a teacher · a pilot · a singer" }], rules: ["Con trabajos, el a no se quita: I've been a teacher.", "He estado en Londres (de visita) suele ser I've been to London."] },
  [
    g("s01", "Buena noticia: he sido y he estado, en inglés, son lo mismo. I've been."),
    P("p01", "He sido profesor.", ["I've been a teacher", "I have been a teacher"], ["weak-form"], 3, slip("I've been teacher.", "Con trabajos, el a se queda: a teacher.")),
    P("p02", "He estado cansado.", ["I've been tired", "I have been tired"], ["weak-form"], 3),
    P("p03", "He estado en Londres.", ["I've been to London", "I've been in London", "I have been to London"], ["weak-form"], 3),
    P("p06", "He sido piloto.", ["I've been a pilot", "I have been a pilot"], ["weak-form"], 3, slip("I've been pilot.", "Con trabajos, el a se queda: a pilot.")),
    P("p07", "He sido cantante.", ["I've been a singer", "I have been a singer"], ["weak-form"], 3, slip("I've been singer.", "Con trabajos, el a se queda: a singer.")),
    P("p04", "He estado feliz.", ["I've been happy", "I have been happy"], ["silent-h"], 3),
    P("p08", "He estado en Colombia.", ["I've been to Colombia", "I've been in Colombia", "I have been in Colombia", "I have been to Colombia"], ["weak-form"], 3, slip("I've been on Colombia.", "Un país: in Colombia, o de visita, to Colombia.")),
    P("p05", "He estado estudiando inglés.", ["I've been studying English", "I have been studying English"], ["weak-form"], 4, slip("I've been study English.", "Haciendo algo: -ing. I've been studying.")),
    g("s03", "Rellena el hueco: ¿I've been, o I've been a? Di la frase entera."),
    P("p09", "Hueco, teacher. He sido profesor.", ["I've been a teacher"], ["weak-form"], 3),
    P("p10", "Hueco, happy. He estado feliz.", ["I've been happy"], ["silent-h"], 3),
    P("p11", "Hueco, singer. He sido cantante.", ["I've been a singer"], ["weak-form"], 3),
    P("p12", "Hueco, in Colombia. He estado en Colombia.", ["I've been in Colombia"], ["weak-form"], 3),
    P("p13", "Hueco, pilot. He sido piloto.", ["I've been a pilot"], ["weak-form"], 3),
    P("p14", "Hueco, studying English. He estado estudiando inglés.", ["I've been studying English"], ["weak-form"], 4),
    g("s02", "Una frase para las dos: I've been. Y con un trabajo, a delante. " + CLOSE),
  ]);

export const ENH12 = T(12, "I've been doing it for…", "Llevo… -ando: I've been …ing for…", "Llevo dos semanas trabajando aquí: I've been working here for two weeks.", 5,
  { title: "Llevo + tiempo + -ando", rows: [{ say: "I've been + -ing + for…", means: "llevo… -ando / -iendo", then: "I've been working here for two weeks" }], rules: ["Nunca I am working here since two weeks.", "Desde un momento: since. I've been waiting since three o'clock."] },
  [
    g("s01", "Llevo dos semanas trabajando aquí. En inglés: I've been working here for two weeks."),
    P("p01", "Llevo dos semanas trabajando aquí.", ["I've been working here for two weeks"], ["weak-form"], 5, slip("I am working here since two weeks.", "I've been working… for two weeks.")),
    P("p02", "Llevo seis meses aprendiendo inglés.", ["I've been learning English for six months"], ["weak-form"], 5),
    P("p03", "Llevo una hora esperando.", ["I've been waiting for an hour"], ["silent-h", "weak-form"], 4),
    P("p04", "Te espero desde las tres.", ["I've been waiting since three o'clock", "I've been waiting since three"], ["th"], 4),
    g("s02", "I've been + -ing + for. " + CLOSE),
  ]);

export const ENH13 = T(13, "One word for you", "Tú, te y ti: una sola palabra", "En inglés, tú, te y ti son siempre you.", 5,
  { title: "Una sola palabra: you", rows: [{ say: "you", means: "tú, te, ti, contigo", then: "you have it · I bought you a pizza · it's for you · with you" }], rules: ["Y va en el mismo sitio que en la frase normal: después de la acción. I bought you a pizza."] },
  [
    g("s01", "Tú, te, ti, contigo: en inglés, todo es you."),
    P("p01", "Tú lo tienes.", ["You have it", "You've got it"], ["silent-h"], 3),
    P("p02", "Te compré una pizza.", ["I bought you a pizza"], ["final-consonant"], 4),
    P("p03", "Es para ti.", ["It's for you", "This is for you"], ["weak-form"], 2),
    P("p04", "Voy contigo.", ["I'm going with you", "I'll go with you"], ["th"], 3),
    P("p05", "Te quiero.", ["I love you"], ["b-v"], 2),
    g("s03", "Ahora los nueve del truco español, uno a uno. Haciendo la acción: you delante."),
    P("p06", "Tú caminas.", ["You walk"], ["dark-l"], 2, slip("Walk.", "En inglés el you no se quita: You walk.")),
    P("p07", "Tú hablas.", ["You talk", "You speak"], ["dark-l"], 2, slip("Talk.", "El you no se quita: You talk.")),
    P("p08", "Tú comes.", ["You eat"], ["glottal-t"], 2),
    g("s04", "Recibiendo la acción: you detrás, nunca delante."),
    P("p09", "Te compré la pizza.", ["I bought you the pizza", "I bought the pizza for you"], ["final-consonant"], 4, slip("I you bought the pizza.", "You va detrás de la acción: I bought you the pizza.")),
    P("p10", "Te di la cerveza.", ["I gave you the beer", "I gave the beer to you"], ["th"], 4, slip("I you gave the beer.", "Detrás: I gave you the beer.")),
    g("s05", "Detrás de for, from, because of e in: you, tal cual."),
    P("p11", "Viene de ti.", ["It comes from you"], ["weak-form"], 3),
    P("p12", "Es por ti.", ["It's because of you"], ["weak-form"], 3, slip("It's for you.", "Por ti, por tu culpa o gracias a ti: because of you.")),
    P("p13", "Creo en ti.", ["I believe in you"], ["b-v"], 3),
    g("s06", "Rellena el hueco con you, en su sitio. Di la frase entera."),
    P("p14", "I bought, hueco, the pizza.", ["I bought you the pizza"], ["final-consonant"], 3),
    P("p15", "I believe in, hueco.", ["I believe in you"], ["b-v"], 2),
    P("p16", "Hueco, walk.", ["You walk"], ["dark-l"], 2),
    g("s02", "Un you para todo: delante si lo haces, detrás si lo recibes. " + CLOSE),
  ]);

export const ENH14 = T(14, "You are", "Eres y estás: you're", "Una sola forma: you're. Y con trabajos, el a se queda: you're a pilot.", 5,
  { title: "Una sola forma", rows: [{ say: "you're", means: "eres y estás", then: "you're a pilot · you're tired · you're in London" }], rules: ["Con trabajos, nunca quites el a: you're a teacher, I was a pilot.", "Con un hombre o una mujer, a, no one: you're a man, you're a woman."] },
  [
    g("s01", "Eres y estás: los dos son you're. Pero con trabajos, el a no se quita."),
    P("p01", "Eres piloto.", ["You're a pilot", "You are a pilot"], ["weak-form"], 3, slip("You are pilot.", "Con trabajos, el a se queda: you're a pilot.")),
    P("p02", "Estás cansado.", ["You're tired", "You are tired"], ["weak-form"], 3),
    P("p03", "Estás en Londres.", ["You're in London", "You are in London"], ["weak-form"], 3),
    P("p04", "Eres profesora.", ["You're a teacher", "You are a teacher"], ["weak-form"], 3),
    P("p05", "Era piloto.", ["I was a pilot"], ["weak-form"], 3, slip("I was pilot.", "El a se queda: I was a pilot.")),
    g("s03", "Los siete del truco español. Quién eres: you're a."),
    P("p06", "Eres profesor.", ["You're a teacher", "You are a teacher"], ["weak-form"], 3, slip("You are teacher.", "El a se queda: you're a teacher.")),
    P("p07", "Eres un hombre.", ["You're a man", "You are a man"], ["weak-form"], 3, slip("You are one man.", "Un hombre: a man, no one man.")),
    P("p08", "Eres una mujer.", ["You're a woman", "You are a woman"], ["weak-form"], 3, slip("You are one woman.", "Una mujer: a woman.")),
    g("s04", "Cómo estás, dónde estás, qué haces: you're, sin más."),
    P("p09", "Estás feliz.", ["You're happy", "You are happy"], ["silent-h"], 3),
    P("p10", "Estás en España.", ["You're in Spain", "You are in Spain"], ["weak-form"], 3, slip("You are on Spain.", "Un país: in Spain.")),
    P("p11", "Estás caminando.", ["You're walking", "You are walking"], ["dark-l"], 3, slip("You are walk.", "Lo que haces ahora: -ing. You're walking.")),
    g("s05", "Rellena el hueco: ¿you're, o you're a? Di la frase entera."),
    P("p12", "Hueco, pilot. Eres piloto.", ["You're a pilot"], ["weak-form"], 3),
    P("p13", "Hueco, happy. Estás feliz.", ["You're happy"], ["silent-h"], 3),
    P("p14", "Hueco, woman. Eres una mujer.", ["You're a woman"], ["weak-form"], 3),
    P("p15", "Hueco, in Spain. Estás en España.", ["You're in Spain"], ["weak-form"], 3),
    g("s02", "Una forma, you're, y el a con los trabajos y las personas. " + CLOSE),
  ]);

export const ENH15 = T(15, "Drop myself", "Me, te, se: quítalos en inglés", "Me afeité: I shaved. Me desperté: I woke up. Sin myself.", 5,
  { title: "Sin myself", rows: [
    { say: "I shaved · I woke up · they bathed", means: "me afeité · me desperté · se bañaron" },
    { say: "myself · yourself · himself · herself · ourselves · themselves", means: "solo para recalcar: lo hice yo mismo", then: "I did it myself" },
  ], rules: ["Para la rutina diaria, el inglés no dice myself: I got up, I had a shower.", "Me llamo Ana no es I call myself Ana: my name's Ana."] },
  [
    g("s01", "Al revés que en español: para la rutina, el inglés no dice myself."),
    P("p01", "Me afeité.", ["I shaved"], ["final-consonant"], 2, slip("I shaved myself.", "Para la rutina, sin myself: I shaved.")),
    P("p02", "Me desperté a las siete.", ["I woke up at seven"], ["linking"], 3),
    P("p03", "Me levanté.", ["I got up"], ["glottal-t"], 2),
    P("p04", "Se ducharon.", ["They showered", "They had a shower"], ["th"], 3),
    P("p05", "Me llamo Ana.", ["My name's Ana", "My name is Ana", "I'm Ana"], ["linking"], 3, slip("I call myself Ana.", "Me llamo: my name's.")),
    P("p06", "Se bañaron.", ["They bathed", "They had a bath", "They took a bath"], ["th"], 3, slip("They bathed themselves.", "Para la rutina, sin themselves: they bathed.")),
    g("s03", "¿Y cuándo sí? Solo para recalcar que nadie te ayudó: lo hice yo mismo."),
    P("p07", "Lo hice yo mismo.", ["I did it myself"], ["linking"], 3),
    P("p08", "Lo hicieron ellos mismos.", ["They did it themselves"], ["th"], 3),
    g("s04", "Rellena el hueco, sin myself. Di la frase entera."),
    P("p09", "I, hueco. Me afeité.", ["I shaved"], ["final-consonant"], 2),
    P("p10", "They, hueco. Se bañaron.", ["They bathed", "They had a bath"], ["th"], 2),
    P("p11", "I, hueco, at seven. Me desperté a las siete.", ["I woke up at seven"], ["linking"], 3),
    g("s02", "Rutina sin myself; myself solo para recalcar. " + CLOSE),
  ]);

export const ENH16 = T(16, "Do, does, did", "Preguntas: do, does, did", "En inglés no basta con subir la voz: do, does o did delante, o da la vuelta: can I?", 6,
  { title: "Para preguntar", rows: [
    { say: "Do you…?", means: "presente", then: "Do you want to go out?" },
    { say: "Does she…?", means: "presente, con he, she, it", then: "Does she speak English?" },
    { say: "Did you…?", means: "pasado", then: "Did you buy it?" },
    { say: "Can I…?", means: "da la vuelta", then: "I can play → Can I play?" },
    { say: "You have a dog → Do you have a dog?", means: "frase → pregunta", then: "nunca solo You have a dog? con la voz arriba" },
  ], rules: ["Lo contrario que en español: allí bastan el tono y ¿?; aquí hace falta la palabrita delante."] },
  [
    g("s01", "En español, una pregunta es la misma frase con otro tono. En inglés no: necesitas do, does o did delante."),
    P("p01", "¿Quieres salir?", ["Do you want to go out"], ["weak-form", "wanna"], 3, { tune: "rise", ...slip("You want to go out?", "Pon do delante: do you want to go out?") }),
    P("p02", "¿Tienes un perro?", ["Do you have a dog", "Have you got a dog"], ["weak-form"], 3, { tune: "rise", ...slip("You have a dog?", "Subir la voz no basta: do you have a dog?") }),
    P("p03", "¿Ella habla inglés?", ["Does she speak English"], ["weak-form"], 3, { tune: "rise" }),
    P("p04", "¿Lo compraste?", ["Did you buy it"], ["weak-form"], 3, { tune: "rise", ...slip("You bought it?", "En pasado, did delante: did you buy it?") }),
    P("p05", "¿Puedo jugar? Da la vuelta.", ["Can I play"], ["weak-form"], 2, { tune: "rise" }),
    g("s03", "Ahora conviértelo tú: primero la frase normal, luego la pregunta."),
    P("p06", "Puedo jugar.", ["I can play"], ["weak-form"], 2, { tune: "fall" }),
    P("p07", "Ahora pregúntalo: ¿puedo jugar?", ["Can I play"], ["weak-form"], 2, { tune: "rise", ...slip("I can play?", "Da la vuelta: can I play?") }),
    P("p08", "Tienes un perro.", ["You have a dog", "You've got a dog"], ["weak-form"], 2, { tune: "fall" }),
    P("p09", "Ahora pregúntalo: ¿tienes un perro?", ["Do you have a dog", "Have you got a dog"], ["weak-form"], 3, { tune: "rise", ...slip("You have a dog?", "Do delante: do you have a dog?") }),
    P("p10", "Ella habla inglés.", ["She speaks English"], ["final-consonant"], 2, { tune: "fall" }),
    P("p11", "Ahora pregúntalo: ¿ella habla inglés?", ["Does she speak English"], ["weak-form"], 3, { tune: "rise", ...slip("Does she speaks English?", "Con does, la palabra sin s: does she speak?") }),
    g("s02", "Do, does, did, o la vuelta, desde la primera palabra. " + CLOSE),
  ]);

export const ENH17 = T(17, "Who it's for goes after", "Le, les, me: detrás de la acción", "Le compré la cerveza: I bought him the beer. La persona va detrás.", 5,
  { title: "La persona, detrás", rows: [{ say: "me · you · him · her · us · them", means: "me · te · le · nos · les", then: "I bought him the beer · I gave them the sweets" }], rules: ["Al revés que en español: la persona va después de la acción.", "Explícame: explain it to me, nunca explain me."] },
  [
    g("s01", "En español, le va delante: le compré. En inglés, la persona va detrás: I bought him."),
    P("p01", "Le compré la cerveza. A él.", ["I bought him the beer", "I bought the beer for him"], ["final-consonant"], 4),
    P("p02", "Les di los caramelos.", ["I gave them the sweets"], ["th"], 4),
    P("p03", "Ella me dio un café.", ["She gave me a coffee"], ["b-v"], 3),
    P("p04", "Te mandé un mensaje.", ["I sent you a message", "I texted you"], ["final-consonant"], 3),
    P("p05", "Explícamelo.", ["Explain it to me", "Can you explain it to me"], ["weak-form"], 3, slip("Explain me.", "Explain it to me.")),
    P("p06", "Dime.", ["Tell me"], ["dark-l"], 2),
    g("s02", "La persona, detrás de la acción. " + CLOSE),
  ]);

export const ENH18 = T(18, "Se puede? Can you…?", "Se: can you…? y you", "¿Se puede entrar?: Can I go in? ¿Cómo se dice?: How do you say…?", 5,
  { title: "El se de la gente en general", rows: [
    { say: "Can I / can you…?", means: "¿se puede…?", then: "Can I go in? · Can you eat here?" },
    { say: "How do you say…?", means: "¿cómo se dice…?", then: "How do you say this in English?" },
    { say: "You can't…", means: "no se puede…", then: "You can't smoke here." },
  ], rules: ["El you de aquí no es tú: es la gente en general."] },
  [
    g("s01", "El se de la gente en general, en inglés, es you, o can I. ¿Se puede entrar?: Can I go in?"),
    P("p01", "¿Se puede entrar?", ["Can I go in", "Can we go in", "Can you go in"], ["weak-form"], 3, { tune: "rise" }),
    P("p02", "¿Se puede comer aquí?", ["Can you eat here", "Can I eat here", "Can we eat here"], ["weak-form"], 3, { tune: "rise" }),
    P("p03", "¿Cómo se dice esto en inglés?", ["How do you say this in English"], ["th"], 4, { tune: "fall" }),
    P("p04", "No se puede fumar aquí.", ["You can't smoke here"], ["glottal-t"], 3),
    g("s02", "Can I, can you, how do you say. " + CLOSE),
  ]);

export const ENH19 = T(19, "To the", "Al y a la: siempre to the", "Fui al parque, fui a la playa: los dos son to the. Y ojo: going home, sin to.", 5,
  { title: "Siempre to the", rows: [{ say: "to the", means: "al y a la", then: "to the park · to the beach · to the stadium" }], rules: ["En inglés nada se junta ni cambia: siempre to the.", "Dos excepciones de calle: I'm going home (sin to), I'm going to work (sin the)."] },
  [
    g("s01", "Al y a la, en inglés, son lo mismo: to the. Nada se junta."),
    P("p01", "Fui al parque.", ["I went to the park"], ["weak-form", "th"], 3),
    P("p02", "Fui a la playa.", ["I went to the beach"], ["weak-form", "th"], 3),
    P("p03", "Voy al estadio.", ["I'm going to the stadium"], ["weak-form", "th"], 3),
    g("s02", "Dos excepciones que usarás todos los días."),
    P("p04", "Me voy a casa.", ["I'm going home"], ["silent-h"], 2, slip("I'm going to home.", "Con home, sin to: I'm going home.")),
    P("p05", "Voy al trabajo.", ["I'm going to work"], ["weak-form"], 2, slip("I'm going to the work.", "Sin the: I'm going to work.")),
    g("s03", "To the, y going home. " + CLOSE),
  ]);

export const ENH20 = T(20, "Give your opinion", "Cómo dar tu opinión", "I agree o I don't agree, y luego for me, I think, in my opinion.", 6,
  { title: "La fórmula de la opinión", rows: [
    { say: "I agree · I don't agree", means: "estoy de acuerdo · no estoy de acuerdo" },
    { say: "For me… · I think… · In my opinion…", means: "para mí… · pienso que… · en mi opinión…" },
  ], rules: ["Nunca I am agree: agree ya lleva el estar dentro.", "I think that… o solo I think…: el that se puede quitar en inglés."] },
  [
    g("s01", "Paso uno: de acuerdo o no. Ojo: I agree, nunca I am agree."),
    P("p01", "Estoy de acuerdo.", ["I agree"], ["schwa"], 2, slip("I am agree.", "Sin am: I agree.")),
    P("p02", "No estoy de acuerdo.", ["I don't agree", "I disagree"], ["schwa"], 2),
    g("s02", "Paso dos: tres formas de empezar tu opinión."),
    P("p03", "Para mí…", ["For me"], ["weak-form"], 2),
    P("p04", "Pienso que…", ["I think that", "I think"], ["th"], 2),
    P("p05", "En mi opinión…", ["In my opinion"], ["schwa"], 2),
    local("s03", "Mexico is the best country."),
    P("p06", "Contesta: de acuerdo; para mí México es el mejor país; la comida es muy rica; y la gente es súper simpática.", ["I agree for me Mexico is the best country I think the food is really good and in my opinion the people are super friendly"], ["th"], 14),
    g("s04", "Agree, y luego for me, I think, in my opinion. " + CLOSE),
  ]);

export const ENH21 = T(21, "It", "Lo y la: it, detrás", "Quiero comprarlo, quiero comprarla: los dos son I want to buy it. Y el it nunca se quita.", 5,
  { title: "Un solo it", rows: [{ say: "it", means: "lo y la", then: "I want to buy it · buy it! · I like it" }], rules: ["Nada de pegarlo al final: va detrás, como palabra suelta.", "En inglés el it no se puede quitar: I like it, no I like."] },
  [
    g("s01", "Lo y la, en inglés, son lo mismo: it. Y va detrás, como palabra suelta."),
    P("p01", "Quiero comprarlo. El piso.", ["I want to buy it", "I wanna buy it"], ["wanna"], 3),
    P("p02", "Quiero comprarla. La casa.", ["I want to buy it", "I wanna buy it"], ["wanna"], 3),
    P("p03", "Lo compro.", ["I'll buy it", "I'll take it"], ["linking"], 2),
    P("p04", "¡Cómpralo!", ["Buy it"], ["linking"], 2),
    P("p05", "Me gusta.", ["I like it"], ["linking"], 2, slip("I like.", "El it no se quita: I like it.")),
    P("p06", "Lo tengo.", ["I've got it", "I have it"], ["glottal-t"], 2),
    g("s02", "Un it para todo, y siempre dicho. " + CLOSE),
  ]);

export const ENH22 = T(22, "5 pairs not to confuse", "No confundas estos 5 pares", "Fun o funny, hat o cap, a lot o very, look for o find, learn o teach. Y de regalo: make o do.", 7,
  { title: "Los 5 pares", rows: [
    { say: "fun · funny", means: "divertido · gracioso", then: "the party is fun · my friend is funny" },
    { say: "hat · cap", means: "sombrero · gorra" },
    { say: "a lot · very", means: "mucho · muy", then: "I ate a lot · I'm very tired" },
    { say: "look for · find", means: "buscar · encontrar", then: "I'm looking for my keys · I can't find them" },
    { say: "learn · teach", means: "aprender · enseñar", then: "I want to learn English · can you teach me?" },
  ], rules: ["De regalo: make es fabricar o preparar (make dinner); do es hacer una tarea (do my homework)."] },
  [
    g("s01", "Cinco pares donde los hispanohablantes usan una palabra para las dos cosas."),
    P("p01", "La fiesta es divertida.", ["The party is fun"], ["glottal-t"], 3, slip("The party is funny.", "Divertida es fun. Funny es que te hace reír.")),
    P("p02", "Mi amigo es gracioso.", ["My friend is funny"], ["final-consonant"], 3),
    P("p03", "Llevo una gorra.", ["I'm wearing a cap"], ["schwa"], 3),
    P("p04", "Comí mucho.", ["I ate a lot"], ["glottal-t"], 2, slip("I ate very.", "Mucho es a lot.")),
    P("p05", "Estoy muy cansado.", ["I'm very tired", "I'm really tired"], ["b-v"], 2, slip("I'm very much tired.", "Muy es very, solo.")),
    P("p06", "Estoy buscando mis llaves.", ["I'm looking for my keys"], ["final-s"], 3),
    P("p07", "No encuentro mis llaves.", ["I can't find my keys"], ["final-s"], 3),
    P("p08", "¿Me enseñas?", ["Can you teach me", "Will you teach me"], ["th"], 3, slip("Can you learn me?", "Enseñar es teach: can you teach me?")),
    P("p09", "Hago la cena.", ["I make dinner", "I'm making dinner"], ["final-consonant"], 2),
    P("p10", "Hago los deberes.", ["I do my homework", "I'm doing my homework"], ["silent-h"], 2),
    g("s02", "Cinco pares, y make o do de regalo. " + CLOSE),
  ]);

export const ENH23 = T(23, "A year of English in 90 seconds", "Un año de inglés en 90 segundos", "Un solo you, preguntas con do, un solo is, órdenes con la palabra tal cual, y buy it!", 6,
  { title: "5 reglas en 90 segundos", rows: [
    { say: "you", means: "un solo tú: no hay usted" },
    { say: "Do you…?", means: "preguntas con do / did delante" },
    { say: "is", means: "es y está, igual", then: "he is a man · the bathroom is there" },
    { say: "Listen! Eat! Buy!", means: "órdenes: la palabra tal cual" },
    { say: "Buy it!", means: "orden + it, detrás" },
  ] },
  [
    g("s01", "Un año de inglés en noventa segundos. Uno: un solo you, para todo el mundo."),
    g("s02", "Dos: para preguntar, do delante."),
    P("p01", "¿Quieres salir?", ["Do you want to go out"], ["wanna"], 3, { tune: "rise" }),
    g("s03", "Tres: es y está son lo mismo: is."),
    P("p02", "Pablo es un hombre.", ["Pablo is a man"], ["schwa"], 3),
    P("p03", "El baño está ahí.", ["The bathroom is there", "The toilet is there", "The loo is over there"], ["th"], 3),
    P("p04", "El perro está comiendo.", ["The dog is eating"], ["th"], 3),
    g("s04", "Cuatro: para dar una orden, la palabra tal cual."),
    P("p05", "¡Escucha!", ["Listen"], ["silent-letter"], 2),
    P("p06", "¡Come!", ["Eat"], ["glottal-t"], 2),
    g("s05", "Cinco: orden más it, detrás."),
    P("p07", "¡Cómpralo!", ["Buy it"], ["linking"], 2),
    P("p08", "¡Ábrela! La puerta.", ["Open it"], ["linking"], 2),
    g("s06", "Cinco reglas en noventa segundos. " + CLOSE),
  ]);

export const ENH24 = T(24, "5 more rules", "5 reglas más que tu profe no te ha contado", "How big, ago, wanna y gonna, will y would, y to the.", 7,
  { title: "5 reglas más", rows: [
    { say: "wanna · gonna · didja", means: "nuevo: las palabras se juntan", then: "want to → wanna · going to → gonna · did you → didja" },
    { say: "will · would", means: "nuevo: una palabra delante", then: "I'll walk · I'd walk" },
    { say: "How big…?", means: "repaso" },
    { say: "… ago", means: "repaso: al final" },
    { say: "to the", means: "repaso: nunca cambia" },
  ], rules: ["Wanna y gonna son para oírlos y decirlos hablando; por escrito, want to y going to. Hay un laboratorio entero en el curso: Wanna, gonna, hafta."] },
  [
    g("s01", "Dos reglas nuevas y tres repasos. Nueva: por qué los ingleses suenan tan rápido. Las palabras se juntan."),
    local("s02", "I wanna go. I'm gonna eat. Didja see it?"),
    P("p01", "Quiero ir. Dilo como en la calle.", ["I wanna go", "I want to go"], ["wanna"], 3),
    P("p02", "Voy a comer. Como en la calle.", ["I'm gonna eat", "I'm going to eat"], ["gonna"], 3),
    P("p03", "¿Lo viste?", ["Did you see it"], ["linking"], 3, { tune: "rise" }),
    g("s03", "Nueva: will y would. Una palabra delante, sin cambiar la acción."),
    P("p04", "Caminaré.", ["I'll walk", "I will walk"], ["dark-l"], 2),
    P("p05", "Caminaría.", ["I'd walk", "I would walk"], ["weak-form"], 2),
    g("s04", "Y tres repasos rápidos."),
    P("p06", "¿Qué tan grande es?", ["How big is it"], ["linking"], 3, { tune: "fall" }),
    P("p07", "Hace tres semanas.", ["Three weeks ago"], ["th"], 3),
    P("p08", "Fui al parque.", ["I went to the park"], ["weak-form"], 3),
    g("s05", "Wanna, gonna, will, would, y tus repasos. " + CLOSE),
  ]);

export const ENH25 = T(25, "Of the, from the", "Del: of the o from the", "Del puede ser of the (el rey del mundo) o from the (soy del norte). Y a veces nada: I'm leaving the park.", 5,
  { title: "Las dos caras de del", rows: [
    { say: "of the", means: "de quién o de qué", then: "the king of the world" },
    { say: "from the", means: "de dónde vienes", then: "I'm from the north · I'm coming from work" },
  ], rules: ["Salir de: leave, sin from. I'm leaving the park."] },
  [
    g("s01", "En español, del sirve para todo. En inglés, depende: of the o from the."),
    P("p01", "El rey del mundo.", ["The king of the world"], ["th"], 3),
    P("p02", "Soy del norte.", ["I'm from the north"], ["th"], 3),
    P("p03", "Vengo del trabajo.", ["I'm coming from work"], ["schwa"], 3),
    P("p04", "El centro de la ciudad.", ["The city centre", "The centre of the city", "Downtown"], ["th"], 3),
    P("p05", "Salgo del parque.", ["I'm leaving the park"], ["th"], 3, slip("I'm leaving from the park.", "Con leave, sin from: I'm leaving the park.")),
    g("s02", "Of the, from the, y leave sin from. " + CLOSE),
  ]);

export const ENH26 = T(26, "I was", "Era, fui, estaba, estuve: I was", "El gran atajo: las cuatro formas son una sola en inglés: I was.", 5,
  { title: "Cuatro palabras, una frase", rows: [{ say: "I was", means: "era, fui, estaba y estuve", then: "I was a pilot · I was happy · I was in Colombia for six weeks" }], rules: ["Durante + tiempo es for, no during: for six weeks.", "Con trabajos, el a se queda: I was a pilot."] },
  [
    g("s01", "El mayor atajo de todos: era, fui, estaba y estuve, en inglés, son una sola frase: I was."),
    P("p01", "Era piloto.", ["I was a pilot"], ["weak-form"], 3),
    P("p02", "Fui piloto durante dos años.", ["I was a pilot for two years"], ["weak-form"], 4, slip("I was a pilot during two years.", "Durante + tiempo es for: for two years.")),
    P("p03", "Estaba feliz.", ["I was happy"], ["silent-h"], 2),
    P("p04", "Estuve en Colombia durante seis semanas.", ["I was in Colombia for six weeks"], ["weak-form"], 4, slip("I was in Colombia during six weeks.", "For six weeks.")),
    P("p05", "Estuve caminando dos horas.", ["I was walking for two hours", "I walked for two hours"], ["weak-form"], 4),
    g("s02", "Cuatro palabras, una frase: I was. " + CLOSE),
  ]);

export const ENH27 = T(27, "I should have, I could have", "Debería haber y podría haber", "I should have won, I could have won. Y dicho rápido: should've.", 5,
  { title: "Debería y podría haber", rows: [
    { say: "I should have…", means: "debería haber…", then: "I should have won" },
    { say: "I could have…", means: "podría haber…", then: "I could have won" },
  ], rules: ["Dicho rápido suena should've, casi shoulda.", "Ojo: I should have gone, no should have went."] },
  [
    g("s01", "Debería haber: I should have. Podría haber: I could have."),
    P("p01", "Debería haber ganado.", ["I should have won", "I should've won"], ["weak-form"], 3),
    P("p02", "Podría haber ganado.", ["I could have won", "I could've won"], ["weak-form"], 3),
    P("p03", "Debería haber respondido.", ["I should have answered", "I should have replied", "I should have responded"], ["weak-form"], 4),
    P("p04", "Podría haber venido.", ["I could have come", "I could've come"], ["weak-form"], 3),
    P("p05", "Debería haber ido.", ["I should have gone", "I should've gone"], ["weak-form"], 3, slip("I should have went.", "Should have gone.")),
    g("s02", "Should have, could have. " + CLOSE),
  ]);

export const ENH28 = T(28, "Sounds and -ing together", "Pronunciación y -ing, juntos", "La h, la th, la k y la e mudas, la v, y el -ing, todo en frases.", 5,
  { title: "Sonidos + -ing", rows: [
    { say: "making · running · thinking", means: "-ing con sus detalles", then: "make → making · run → running · think → thinking" },
    { say: "h · th · v", means: "los sonidos que más se notan" },
  ] },
  [
    g("s01", "Juntamos los sonidos del truco dos con el -ing del truco uno."),
    P("p01", "Estoy haciendo la cena.", ["I'm making dinner"], ["final-consonant"], 3),
    P("p02", "Estoy pensando.", ["I'm thinking"], ["th"], 2),
    P("p03", "Estoy corriendo.", ["I'm running"], ["final-consonant"], 2),
    P("p04", "Voy al hospital.", ["I'm going to the hospital", "I'm going to hospital"], ["silent-h"], 3),
    P("p05", "Sé que es muy bueno.", ["I know it's very good"], ["silent-letter", "b-v"], 3),
    g("s02", "Sonidos y -ing, en frases reales. " + CLOSE),
  ]);

export const ENH29 = T(29, "Was, am, will be + -ing", "Estaba, estoy, estaré + -ing", "Yesterday I was working, today I'm learning English, tomorrow I'll be travelling.", 5,
  { title: "Viajar en el tiempo con -ing", rows: [
    { say: "I was + -ing", means: "estaba…: ayer", then: "Yesterday I was working." },
    { say: "I'm + -ing", means: "estoy…: hoy", then: "Today I'm learning English." },
    { say: "I'll be + -ing", means: "estaré…: mañana", then: "Tomorrow I'll be travelling." },
  ] },
  [
    g("s01", "Tres anclas de tiempo y un -ing: I was, I'm, I'll be."),
    P("p01", "Ayer estaba trabajando.", ["Yesterday I was working", "I was working yesterday"], ["weak-form"], 4),
    P("p02", "Hoy estoy aprendiendo inglés.", ["Today I'm learning English", "I'm learning English today"], ["weak-form"], 4),
    P("p03", "Mañana estaré viajando.", ["Tomorrow I'll be travelling", "Tomorrow I'll be traveling", "I'll be travelling tomorrow"], ["dark-l"], 4),
    P("p04", "Mañana estaré trabajando.", ["Tomorrow I'll be working"], ["dark-l"], 3),
    P("p05", "Ayer estaba estudiando.", ["Yesterday I was studying"], ["weak-form"], 3),
    g("s02", "Was, am, will be, y el -ing. " + CLOSE),
  ]);

export const ENH30 = T(30, "Tell a story and share gossip", "Cuenta una historia y un cotilleo", "First, afterwards, in the end; I went to, I was, I was going to; he told me, I told him.", 7,
  { title: "La fórmula del cotilleo", rows: [
    { say: "First · Afterwards · In the end", means: "primero · después · al final" },
    { say: "I went to · I was · I was going to", means: "fui a · estaba · iba a" },
    { say: "He told me · I told him", means: "me dijo · le dije" },
  ], rules: ["El error clásico: he said me. Con persona, told: he told me."] },
  [
    g("s01", "Cómo contar una historia, y un cotilleo, en menos de un minuto."),
    P("p01", "Primero, fui a una fiesta.", ["First I went to a party"], ["weak-form"], 3),
    P("p02", "Y estaba hablando con mi amigo.", ["And I was talking to my friend", "And I was talking with my friend", "And I was speaking to my friend"], ["weak-form"], 4),
    P("p03", "Me dijo que Natalia tiene novio.", ["He told me that Natalia has a boyfriend", "He told me Natalia has a boyfriend"], ["weak-form"], 4, slip("He said me that Natalia has a boyfriend.", "Con persona, told: he told me.")),
    P("p04", "Le dije: ¡qué locura!", ["I told him that's crazy", "I told him that's mad"], ["th"], 3),
    P("p05", "Después, iba a bailar.", ["Afterwards I was going to dance", "Then I was going to dance"], ["gonna"], 3),
    P("p06", "Pero estaba cansado.", ["But I was tired"], ["weak-form"], 2),
    P("p07", "Al final, me fui a casa.", ["In the end I went home"], ["silent-h"], 3, slip("In the end I went to home.", "Home, sin to.")),
    g("s02", "Y así de fácil. " + CLOSE),
  ]);

export const ENH31 = T(31, "Try vs try to", "Cómo decir «probar» e «intentar» en inglés en menos de 1 minuto", "En inglés, probar e intentar son la misma palabra: try. Solo cambia lo que va detrás: try the food, try to drive.", 5,
  { title: "Try o try to", lead: "Dos verbos en español, una sola palabra en inglés.", rows: [
    { say: "try + cosa", means: "probar algo", then: "I want to try the food · I want to try the beer" },
    { say: "try to + acción", means: "intentar hacer algo", then: "I want to try to drive · I want to try to speak English · I want to try to swim" },
  ], rules: ["Probar: try y la cosa, sin nada en medio.", "Intentar: try to y la acción. Ese to es corto: «tri-tə».", "I want to… abre las dos, así que puedes cambiar la cosa o la acción al momento."] },
  [
    g("s01", "Cómo decir probar e intentar en inglés. Las dos son try. Solo cambia lo que va detrás."),
    en("s02", "I want to try the food. I want to try to drive."),
    g("s03", "Primero, probar cosas: try y la cosa."),
    P("p01", "Quiero probar la comida.", ["I want to try the food", "I wanna try the food"], ["weak-form"], 3, slip("I want to prove the food.", "Probar algo: try, no prove.")),
    P("p02", "Quiero probar la cerveza.", ["I want to try the beer", "I wanna try the beer"], ["weak-form"], 3, slip("I want to try to the beer.", "Con una cosa, sin to: try the beer.")),
    g("s04", "Ahora, intentar acciones: try to y la acción."),
    P("p03", "Quiero intentar conducir.", ["I want to try to drive", "I wanna try to drive"], ["weak-form"], 3, slip("I want to try drive.", "Con una acción, try to: try to drive.")),
    P("p04", "Quiero intentar hablar inglés.", ["I want to try to speak English", "I wanna try to speak English"], ["weak-form"], 4, slip("I want to intent to speak English.", "Intentar: try to, no intent.")),
    P("p05", "Quiero intentar nadar.", ["I want to try to swim", "I wanna try to swim"], ["weak-form"], 3, slip("I want to try swim.", "Con una acción, try to: try to swim.")),
    g("s05", "Ahora rellena el hueco. ¿Try o try to? Di la frase entera."),
    P("p06", "I want to, hueco, swim. Quiero intentar nadar.", ["I want to try to swim", "I wanna try to swim"], ["weak-form"], 3),
    P("p07", "I want to, hueco, the beer. Quiero probar la cerveza.", ["I want to try the beer", "I wanna try the beer"], ["weak-form"], 3),
    P("p08", "I want to, hueco, drive. Quiero intentar conducir.", ["I want to try to drive", "I wanna try to drive"], ["weak-form"], 3),
    P("p09", "I want to, hueco, the food. Quiero probar la comida.", ["I want to try the food", "I wanna try the food"], ["weak-form"], 3),
    P("p10", "I want to, hueco, speak English. Quiero intentar hablar inglés.", ["I want to try to speak English", "I wanna try to speak English"], ["weak-form"], 4),
    g("s06", "Una cosa: try. Una acción: try to. " + CLOSE),
  ]);

export const ENH32 = T(32, "4 simple phrases: I've just, I was going to, I'm, I'm going to", "Habla inglés usando 4 frases sencillas", "Acabo de, iba a, estoy, voy a: I've just eaten, I was going to run, I'm tired, I'm going to study. Una historia real en una frase.", 6,
  { title: "El combo de 4 frases", lead: "Lo que acaba de pasar, lo que ibas a hacer, cómo estás y lo siguiente.", rows: [
    { say: "I've just + eaten / done / arrived", means: "acabo de…", then: "I've just eaten: acabo de comer" },
    { say: "I was going to + acción", means: "iba a…", then: "I was going to run: iba a correr" },
    { say: "I'm + cómo estás", means: "estoy…", then: "I'm tired: estoy cansado" },
    { say: "I'm going to + acción", means: "voy a…", then: "I'm going to study: voy a estudiar" },
  ], rules: [
    "Tras I've just, la forma de «hecho»: eaten, no eat ni ate. I've just eaten, I've just done it, I've just arrived.",
    "En Londres oirás I've just eaten. I just ate es más americano, pero también se entiende.",
    "Estoy cansado es I'm tired, sin am being. Y voy a es I'm going to: en habla rápida, «gonna».",
  ] },
  [
    g("s01", "Habla inglés con cuatro frases sencillas. Acabo de, iba a, estoy y voy a."),
    en("s02", "I've just eaten. I was going to run. I'm tired. I'm going to study."),
    g("s03", "Una a una."),
    P("p01", "Acabo de comer.", ["I've just eaten", "I have just eaten", "I just ate"], ["weak-form"], 3, slip("I have just eat.", "Tras I've just: eaten. I've just eaten.")),
    P("p02", "Iba a correr.", ["I was going to run", "I was gonna run"], ["gonna"], 3, slip("I was go to run.", "Iba a: I was going to run.")),
    P("p03", "Estoy cansado.", ["I'm tired", "I am tired"], ["weak-form"], 2, slip("I have tired.", "Estoy cansado: I'm tired, con am.")),
    P("p04", "Voy a estudiar.", ["I'm going to study", "I'm gonna study"], ["gonna"], 3, slip("I go to study.", "Voy a, para un plan: I'm going to study.")),
    g("s04", "Ahora cambia la acción."),
    P("p05", "Acabo de llegar.", ["I've just arrived", "I have just arrived", "I just arrived", "I've just got here"], ["weak-form"], 3, slip("I've just arrive.", "Tras I've just: arrived.")),
    P("p06", "Acabo de hacerlo.", ["I've just done it", "I have just done it", "I just did it"], ["weak-form"], 3, slip("I've just did it.", "Tras I've just: done. I've just done it.")),
    P("p07", "Voy a dormir.", ["I'm going to sleep", "I'm gonna sleep", "I'm going to bed"], ["gonna"], 3),
    g("s05", "Ahora todo junto, con but, pero, y so, así que. Escucha primero."),
    local("s06", "I've just eaten, and I was going to run, but I'm tired, so I'm going to study Spanish."),
    P("p08", "Acabo de comer, e iba a correr.", ["I've just eaten and I was going to run", "I've just eaten and I was gonna run", "I have just eaten and I was going to run"], ["weak-form"], 4),
    P("p09", "Pero estoy cansado, así que voy a estudiar español.", ["But I'm tired so I'm going to study Spanish", "But I'm tired so I'm gonna study Spanish"], ["gonna"], 5),
    P("p10", "Todo: acabo de comer, e iba a correr, pero estoy cansado, así que voy a estudiar español.", ["I've just eaten and I was going to run but I'm tired so I'm going to study Spanish", "I've just eaten and I was gonna run but I'm tired so I'm gonna study Spanish", "I have just eaten and I was going to run but I am tired so I am going to study Spanish"], ["gonna"], 10, slip("I have just eat and I was go to run.", "I've just eaten, and I was going to run.")),
    g("s07", "Cuatro frases, un día de verdad. " + CLOSE),
  ]);

export const ENH33 = T(33, "There is, there was, there will be, there would be", "4 formas clave de decir «había, hay, habrá, habría» en inglés", "En inglés todo empieza por there. Hay es there is o there are; había, there was o there were: is y was para una cosa, are y were para varias.", 6,
  { title: "La línea del tiempo de there", lead: "En español no cambian; en inglés, hoy y ayer sí.", rows: [
    { say: "There was / There were", means: "había", then: "There were lots of people at the match" },
    { say: "There is / There are", means: "hay", then: "There's another match today", sound: "En habla rápida: there's («dhers»)" },
    { say: "There will be", means: "habrá", then: "There'll be an important match tomorrow" },
    { say: "There would be", means: "habría", then: "There would be more people if the tickets were free" },
  ], rules: [
    "Una cosa: there is, there was. Varias: there are, there were. Lots of people es varias: there were.",
    "There will be y there would be no cambian nunca.",
    "Never «it has» ni «there has» para hay: hay un partido es there's a match.",
  ] },
  [
    g("s01", "Había, hay, habrá, habría en inglés. Todo empieza por there."),
    local("s02", "There were lots of people. There's another match. There'll be an important match. There would be more people."),
    g("s03", "Primero, hay: there is para una cosa, there are para varias."),
    P("p01", "Hoy hay otro partido.", ["There's another match today", "There is another match today", "Today there's another match", "Today there is another match"], ["th"], 4, slip("Today has another match.", "Hay: there is. There's another match today.")),
    P("p02", "Hoy hay dos partidos.", ["There are two matches today", "Today there are two matches"], ["th"], 4, slip("There is two matches today.", "Varias: there are two matches.")),
    g("s04", "Había: there was para una cosa, there were para varias."),
    P("p03", "Ayer había mucha gente en el partido.", ["There were lots of people at the match yesterday", "Yesterday there were lots of people at the match", "There were a lot of people at the match yesterday"], ["th", "weak-form"], 5, slip("Yesterday there was lots of people at the match.", "People es varias: there were.")),
    P("p04", "Había un problema.", ["There was a problem"], ["th", "weak-form"], 3, slip("It had a problem.", "Había, de existir: there was a problem.")),
    g("s05", "Habrá y habría no cambian nunca."),
    P("p05", "Mañana habrá un partido importante.", ["There'll be an important match tomorrow", "There will be an important match tomorrow", "Tomorrow there'll be an important match", "Tomorrow there will be an important match"], ["th"], 5),
    P("p06", "Habría más gente si las entradas fueran gratis.", ["There would be more people if the tickets were free", "There'd be more people if the tickets were free", "There would be more people if tickets were free"], ["th"], 6, slip("Would have more people if the tickets were free.", "Habría: there would be.")),
    g("s06", "Ahora rellena el hueco. ¿Is, are, was, were, will be o would be? Di la frase entera."),
    P("p07", "There, hueco, lots of people at the match yesterday.", ["There were lots of people at the match yesterday"], ["th"], 4),
    P("p08", "There, hueco, another match today.", ["There's another match today", "There is another match today"], ["th"], 3),
    P("p09", "There, hueco, an important match tomorrow.", ["There'll be an important match tomorrow", "There will be an important match tomorrow"], ["th"], 4),
    P("p10", "There, hueco, more people if the tickets were free.", ["There would be more people if the tickets were free", "There'd be more people if the tickets were free"], ["th"], 5),
    g("s07", "Una cosa: is, was. Varias: are, were. Y will be, would be, siempre igual. " + CLOSE),
  ]);

export const ENH34 = T(34, "Time, take, leave, any", "Tiempo/vez, tomar/llevar, salir/dejar y cualquier/cualquiera en inglés", "Cuatro parejas del español que en inglés son una sola palabra: time, take, leave, any.", 7,
  { title: "Cuatro parejas, una palabra", lead: "Buenas noticias: en inglés no tienes que elegir.", rows: [
    { say: "time", means: "tiempo y vez", then: "I need more time · next time · two times" },
    { say: "take", means: "tomar y llevar", then: "take a taxi · take my medicine · take the beer to the party" },
    { say: "leave", means: "salir y dejar", then: "leave the party · leave my bag" },
    { say: "any", means: "cualquier y cualquiera", then: "any beer · any man · any of them" },
  ], rules: [
    "Time como tiempo nunca lleva s: more time, no more times. Como vez, sí se cuenta: two times, next time.",
    "Leave sin of: leave the party, no leave of the party.",
    "Para responder solo «cualquiera»: any of them, o any is fine.",
  ] },
  [
    g("s01", "Cuatro parejas que en español te hacen dudar. En inglés, cada una es una sola palabra."),
    g("s02", "Uno: tiempo y vez son time."),
    P("p01", "No tengo tiempo.", ["I don't have time", "I haven't got time", "I've got no time"], ["glottal-t"], 3, slip("I don't have times.", "Tiempo: time, sin s.")),
    P("p02", "Necesito más tiempo.", ["I need more time"], ["final-consonant"], 3),
    P("p03", "Iré la próxima vez.", ["I'll go next time"], ["final-consonant"], 3, slip("I'll go the next time.", "Sin the: next time.")),
    g("s03", "Dos: tomar y llevar son take."),
    P("p04", "Voy a tomar un taxi.", ["I'm going to take a taxi", "I'm gonna take a taxi", "I'm going to get a taxi"], ["gonna"], 4, slip("I'm going to catch a taxi.", "Se entiende, pero lo normal es take a taxi o get a taxi.")),
    P("p05", "Voy a tomar mi medicamento.", ["I'm going to take my medicine", "I'm gonna take my medicine"], ["gonna"], 4),
    P("p06", "Voy a llevar la cerveza a la fiesta.", ["I'm going to take the beer to the party", "I'm gonna take the beer to the party", "I'm going to bring the beer to the party"], ["gonna"], 5, slip("I'm going to carry the beer to the party.", "Llevar algo a un sitio: take. Carry es cargar con algo.")),
    g("s04", "Tres: salir y dejar son leave."),
    P("p07", "Quiero salir de la fiesta.", ["I want to leave the party", "I wanna leave the party"], ["wanna"], 4, slip("I want to leave of the party.", "Sin of: leave the party.")),
    P("p08", "Voy a dejar mi maleta.", ["I'm going to leave my bag", "I'm going to leave my suitcase", "I'm gonna leave my bag"], ["gonna"], 4, slip("I'm going to let my bag.", "Dejar algo en un sitio: leave. Let es permitir.")),
    g("s05", "Cuatro: cualquier y cualquiera son any."),
    P("p09", "Cualquier cerveza.", ["Any beer"], ["schwa"], 2),
    P("p10", "Cualquier hombre.", ["Any man"], ["schwa"], 2),
    P("p11", "Cualquier mujer.", ["Any woman"], ["schwa"], 2),
    local("s06", "Which beer do you want?"),
    P("p12", "Responde: cualquiera.", ["Any of them", "Any", "Any is fine", "Any of them is fine"], ["schwa"], 3, slip("Whatever.", "Whatever puede sonar borde: any of them is fine.")),
    g("s07", "Ahora elige la palabra: time, take, leave o any. Di la frase entera."),
    P("p13", "Voy a llevar un café a mi amigo.", ["I'm going to take a coffee to my friend", "I'm gonna take a coffee to my friend"], ["gonna"], 5),
    P("p14", "Esta vez iré.", ["This time I'll go", "I'll go this time"], ["th"], 3),
    P("p15", "Quiero dejar mi bolsa aquí.", ["I want to leave my bag here", "I wanna leave my bag here"], ["wanna"], 4),
    P("p16", "Cualquier taxi.", ["Any taxi"], ["schwa"], 2),
    g("s08", "Time, take, leave, any. Cuatro dudas menos. " + CLOSE),
  ]);

export const ENH35 = T(35, "Commands in 30 seconds", "Cómo dar órdenes sencillas en inglés en menos de 30 segundos", "En español miras si acaba en -ar o en -er / -ir. En inglés, más fácil: la palabra tal cual, sin you delante.", 4,
  { title: "Órdenes en 30 segundos", lead: "Ni terminaciones ni you: la palabra tal cual.", rows: [
    { say: "Look! · Listen!", means: "¡Mira! · ¡Escucha!" },
    { say: "Eat! · Open!", means: "¡Come! · ¡Abre!" },
    { say: "Open the door!", means: "¡Abre la puerta!", then: "Más amable: Open the door, please · Could you open the door?" },
  ], rules: [
    "Nunca you open the door para una orden: así suena a lo que haces, no a lo que pides.",
    "Con desconocidos, añade please, o empieza con could you…: en Londres suena mucho más amable.",
  ] },
  [
    g("s01", "Órdenes en inglés en treinta segundos: la palabra tal cual. Sin cambiar nada y sin you delante."),
    local("s02", "Look! Listen! Eat! Open! Open the door!"),
    P("p01", "¡Mira!", ["Look"], ["final-consonant"], 2, slip("You look!", "Sin you: Look!")),
    P("p02", "¡Escucha!", ["Listen"], ["silent-letter"], 2, slip("Listens!", "Tal cual, sin s: Listen!")),
    P("p03", "¡Come!", ["Eat"], ["glottal-t"], 2),
    P("p04", "¡Abre!", ["Open"], ["schwa"], 2),
    P("p05", "¡Abre la puerta!", ["Open the door"], ["th"], 3, slip("You open the door!", "Sin you: Open the door!")),
    g("s03", "Y para sonar amable, please al final."),
    P("p06", "Abre la puerta, por favor.", ["Open the door please", "Could you open the door please", "Can you open the door please"], ["th"], 4),
    g("s04", "Ahora rellena el hueco. Te digo la orden en español; tú, la palabra en inglés."),
    P("p07", "Hueco, the door. Abre la puerta.", ["Open the door"], ["th"], 3),
    P("p08", "Hueco! Mira.", ["Look"], ["final-consonant"], 2),
    P("p09", "Hueco! Escucha.", ["Listen"], ["silent-letter"], 2),
    P("p10", "Hueco! Come.", ["Eat"], ["glottal-t"], 2),
    g("s05", "La palabra tal cual, y please si quieres ser amable. " + CLOSE),
  ]);

export const ENH36 = T(36, "Que in English: what, than, that, so", "Los 4 significados de «que / qué» en inglés", "En español, que hace cuatro trabajos. En inglés, cada uno tiene su palabra: what, than, that y so. No lo traduzcas todo por what o that.", 6,
  { title: "Un que, cuatro palabras", lead: "En español suena igual; en inglés, cambia.", rows: [
    { say: "What…?", means: "¿qué…? para preguntar", then: "What do you want? · What have you got?" },
    { say: "than", means: "que, para comparar", then: "My team is better than your team" },
    { say: "that (o nada)", means: "que, para unir dos frases", then: "I think I'm right · You know it's important" },
    { say: "so / how", means: "¡qué…! para exagerar", then: "That's so big! · How expensive!" },
  ], rules: [
    "El error clásico: better that. Para comparar, siempre than: better than.",
    "El that para unir se puede quitar, y en la calle casi siempre se quita: I think I'm right.",
    "¡Qué día!, con una cosa: What a day! Lo tienes en el truco de ¡Qué…!",
  ] },
  [
    g("s01", "Que hace cuatro trabajos en español. En inglés, cada uno tiene su palabra."),
    g("s02", "Uno: para preguntar, what."),
    P("p01", "¿Qué quieres?", ["What do you want", "What would you like"], ["weak-form"], 3, slip("What you want?", "Pregunta con do: What do you want?")),
    P("p02", "¿Qué tienes?", ["What have you got", "What do you have", "What've you got"], ["weak-form"], 3),
    g("s03", "Dos: para comparar, than. Nunca that."),
    P("p03", "Mi equipo es mejor que tu equipo.", ["My team is better than your team", "My team is better than yours"], ["th", "schwa"], 5, slip("My team is better that your team.", "Para comparar: than. Better than.")),
    g("s04", "Tres: para unir dos frases, that. O nada, que es lo más normal."),
    P("p04", "Creo que tengo razón.", ["I think I'm right", "I think that I'm right"], ["th"], 3, slip("I think what I'm right.", "Para unir: that, o nada. I think I'm right.")),
    P("p05", "Sabes que es importante.", ["You know it's important", "You know that it's important"], ["th"], 4, slip("You know what is important.", "Aquí no es what: You know it's important.")),
    g("s05", "Cuatro: para exagerar, so o how."),
    P("p06", "¡Qué grande!", ["That's so big", "So big", "How big", "It's so big"], ["stress"], 2, slip("What big!", "Sin cosa detrás: So big! o How big!")),
    P("p07", "¡Qué caro!", ["That's so expensive", "So expensive", "How expensive", "It's so expensive"], ["stress"], 2, slip("What expensive!", "Sin cosa detrás: So expensive! o How expensive!")),
    g("s06", "Ahora, ¿qué que es? Te digo la frase; tú, en inglés, con la palabra que toca."),
    P("p08", "El café es mejor que el té.", ["Coffee is better than tea"], ["th"], 4, slip("Coffee is better that tea.", "Comparar: than.")),
    P("p09", "¿Qué comes?", ["What are you eating", "What do you eat"], ["weak-form"], 3),
    P("p10", "Creo que es caro.", ["I think it's expensive", "I think that it's expensive"], ["th"], 3),
    P("p11", "¡Qué bueno!", ["That's so good", "So good", "How good"], ["stress"], 2),
    g("s07", "What para preguntar, than para comparar, that o nada para unir, y so para exagerar. " + CLOSE),
  ]);

/** In the blueprint's order (1–36). */
export const EN_TIPS: Lesson[] = [ENH1, ENH2, ENH3, ENH4, ENH5, ENH6, ENH7, ENH8, ENH9, ENH10, ENH11, ENH12, ENH13, ENH14, ENH15, ENH16, ENH17, ENH18, ENH19, ENH20, ENH21, ENH22, ENH23, ENH24, ENH25, ENH26, ENH27, ENH28, ENH29, ENH30, ENH31, ENH32, ENH33, ENH34, ENH35, ENH36];

/** The 30, grouped into chapters for the list (the owner's review, 17 Dec: a learning map, not a wall of cards). */
export const EN_TIP_CHAPTERS: { title: string; tag: string; icon: string; color: string; ids: number[] }[] = [
  { title: "Lo básico que lo cambia todo", tag: "Palabras clave", icon: "🔑", color: "#f59e0b", ids: [4, 5, 7, 13, 14, 19, 21, 25, 33, 34, 36] },
  { title: "Acciones y tiempos", tag: "Tiempos", icon: "⏱️", color: "#14b8a6", ids: [1, 9, 11, 12, 26, 27, 29, 31, 32] },
  { title: "Preguntas y cómo se monta la frase", tag: "Atajos", icon: "🧩", color: "#8b7bff", ids: [6, 10, 15, 16, 17, 18, 22, 35] },
  { title: "Sonidos y pronunciación", tag: "Pronunciación", icon: "👄", color: "#f472b6", ids: [2, 24, 28] },
  { title: "Conversación", tag: "Hablar", icon: "💬", color: "#38bdf8", ids: [3, 8, 20, 23, 30] },
];
