/**
 * The sixth set (31 Dec): content for the grammar reference, the verb trainer, writing checks, daily listening, graded
 * stories, workplace packs and the Latin American track. "es" is the Spanish course (explained in English), "en" the
 * London English course (explained in Spanish). Invented names only.
 */
type C = "en" | "es";
type Pair = [string, string];

/* ---------- #5 Grammar reference: plain words, no jargon ---------- */
export type Rule = { id: string; title: string; rule: string; examples: Pair[]; find: string };
export const GRAMMAR: Record<C, Rule[]> = {
  es: [
    { id: "ser-estar", title: "Ser and estar (both 'to be')", rule: "Ser for what something is: who, what, where from, what it's like for good. Estar for how and where it is right now.", examples: [["Soy de Londres.", "I'm from London."], ["Estoy cansado.", "I'm tired."], ["La sopa está fría.", "The soup is cold (now)."]], find: "estoy" },
    { id: "gender", title: "El and la: masculine and feminine", rule: "Every noun is masculine (el, un) or feminine (la, una). Most words ending in -o are masculine and in -a feminine, but learn each with its el or la.", examples: [["el libro", "the book"], ["la mesa", "the table"], ["el día", "the day (ends in -a, but el)"]], find: "el" },
    { id: "plurals", title: "Plurals", rule: "Add -s after a vowel, -es after a consonant. El and la become los and las.", examples: [["los libros", "the books"], ["las ciudades", "the cities"], ["unos amigos", "some friends"]], find: "los" },
    { id: "present", title: "Present tense: regular verbs", rule: "Take off -ar, -er or -ir and add the ending for the person. The ending tells you who, so 'yo' and 'tú' are often left out.", examples: [["Hablo inglés.", "I speak English."], ["¿Comes carne?", "Do you eat meat?"], ["Vivimos aquí.", "We live here."]], find: "hablo" },
    { id: "stem", title: "Verbs that change in the middle", rule: "Some verbs change o→ue or e→ie when stressed: poder → puedo, querer → quiero. 'We' and 'you all (vosotros)' don't change.", examples: [["¿Puedo pagar con tarjeta?", "Can I pay by card?"], ["Quiero un café.", "I want a coffee."], ["Podemos ir mañana.", "We can go tomorrow."]], find: "puedo" },
    { id: "gustar", title: "Gustar: 'I like'", rule: "Gustar works like 'it pleases me'. Use gusta for one thing or an action, gustan for more than one.", examples: [["Me gusta el café.", "I like coffee."], ["Me gustan los perros.", "I like dogs."], ["¿Te gusta bailar?", "Do you like dancing?"]], find: "me gusta" },
    { id: "ir-a", title: "Ir a + verb: the easy future", rule: "Voy a, vas a, va a… plus the verb, for plans. It's the most common way to talk about the future.", examples: [["Voy a comer.", "I'm going to eat."], ["¿Vas a venir?", "Are you going to come?"], ["Vamos a ver.", "Let's see."]], find: "voy a" },
    { id: "pret-imp", title: "Two pasts: comí and comía", rule: "Comí (preterite) for something done and finished. Comía (imperfect) for what used to happen, or the background to a story.", examples: [["Ayer comí paella.", "Yesterday I had paella."], ["De niño comía mucho.", "As a child I used to eat a lot."], ["Llovía cuando llegué.", "It was raining when I arrived."]], find: "ayer" },
    { id: "perfect", title: "He comido: 'I have eaten'", rule: "Haber (he, has, ha…) plus a word ending in -ado or -ido. In Spain it's used for things that happened today; much of Latin America uses comí instead.", examples: [["Hoy he trabajado mucho.", "I've worked a lot today."], ["¿Has estado en Madrid?", "Have you been to Madrid?"], ["Todavía no he comido.", "I haven't eaten yet."]], find: "he " },
    { id: "por-para", title: "Por and para", rule: "Para for a goal, a deadline or who it's for. Por for a reason, a route, an exchange or a length of time.", examples: [["Es para ti.", "It's for you."], ["Gracias por todo.", "Thanks for everything."], ["Paso por el parque.", "I go through the park."]], find: "para" },
    { id: "pronouns", title: "Lo, la, le: 'it' and 'him/her'", rule: "Lo and la stand for the thing or person (it, him, her). Le is 'to him/her'. They go before the verb, or on the end of an infinitive.", examples: [["Lo quiero.", "I want it."], ["¿La conoces?", "Do you know her?"], ["Le digo la verdad.", "I tell him the truth."]], find: "lo " },
    { id: "reflexive", title: "Me levanto: verbs with me, te, se", rule: "Some verbs come with me, te, se… because you do them to yourself: levantarse (get up), llamarse (be called).", examples: [["Me llamo Ana.", "My name is Ana."], ["¿A qué hora te levantas?", "What time do you get up?"], ["Se ducha por la mañana.", "He showers in the morning."]], find: "me llamo" },
    { id: "questions", title: "Questions: ¿…?", rule: "Spanish opens a question with ¿ and an exclamation with ¡. Question words carry an accent: qué, cómo, dónde, cuándo, cuánto.", examples: [["¿Dónde está el baño?", "Where's the toilet?"], ["¿Cuánto cuesta?", "How much is it?"], ["¡Qué bien!", "How great!"]], find: "¿dónde" },
    { id: "subj", title: "Quiero que vengas: the 'wish' form", rule: "After wanting, hoping or asking someone else to do something, the verb changes its vowel: vienes → vengas, comes → comas.", examples: [["Quiero que vengas.", "I want you to come."], ["Ojalá llueva.", "I hope it rains."], ["Es mejor que lo hagas.", "It's better you do it."]], find: "quiero que" },
  ],
  en: [
    { id: "pres-cont", title: "I work / I'm working", rule: "«I work» para lo habitual; «I'm working» para lo que pasa ahora o estos días.", examples: [["I work in a café.", "Trabajo en una cafetería."], ["I'm working today.", "Hoy trabajo (ahora mismo)."], ["She usually walks.", "Ella normalmente va andando."]], find: "I work" },
    { id: "do-does", title: "Preguntas con do y does", rule: "Para preguntar en presente, pon do (o does con he, she, it) delante: «Do you like…?». En la respuesta corta, repite do: «Yes, I do».", examples: [["Do you like coffee?", "¿Te gusta el café?"], ["Does he live here?", "¿Vive aquí?"], ["Yes, I do.", "Sí."]], find: "Do you" },
    { id: "past", title: "El pasado: worked, went", rule: "Casi todos los verbos añaden -ed (worked). Los más comunes son irregulares y hay que aprenderlos: go → went, see → saw, have → had.", examples: [["I went to the shop.", "Fui a la tienda."], ["We had dinner at eight.", "Cenamos a las ocho."], ["Did you see it?", "¿Lo viste?"]], find: "went" },
    { id: "perfect", title: "I've done: present perfect", rule: "Have + participio para experiencias y para algo pasado que importa ahora, sin decir cuándo. Si dices cuándo (yesterday), usa el pasado.", examples: [["I've been to Paris.", "He estado en París."], ["I've lost my keys.", "He perdido las llaves."], ["I lost them yesterday.", "Las perdí ayer."]], find: "I've" },
    { id: "future", title: "Going to y will", rule: "«Going to» para planes ya decididos; «will» para decidir en el momento, prometer o predecir.", examples: [["I'm going to visit my mum.", "Voy a visitar a mi madre."], ["I'll help you.", "Te ayudo (lo decido ahora)."], ["It'll rain later.", "Lloverá luego."]], find: "going to" },
    { id: "articles", title: "A, an, the (y sin artículo)", rule: "A delante de consonante, an delante de sonido vocal. Para hablar en general no se usa «the»: «Life is good», no «The life is good».", examples: [["an apple", "una manzana"], ["a university", "una universidad (suena 'iu')"], ["I love music.", "Me encanta la música."]], find: "an " },
    { id: "much-many", title: "Much, many, a lot of", rule: "Many con lo que se cuenta (many people), much con lo que no (much time). «A lot of» sirve para los dos.", examples: [["How many people?", "¿Cuántas personas?"], ["How much time?", "¿Cuánto tiempo?"], ["A lot of money.", "Mucho dinero."]], find: "How much" },
    { id: "in-on-at", title: "In, on, at con el tiempo", rule: "At con la hora (at six), on con días y fechas (on Monday), in con meses, años y partes del día (in the morning). En Londres: «at the weekend».", examples: [["See you at six.", "Nos vemos a las seis."], ["on Monday", "el lunes"], ["at the weekend", "el fin de semana"]], find: "at the weekend" },
    { id: "comparatives", title: "Bigger, more expensive", rule: "Palabras cortas: -er (cheaper). Largas: more (more expensive). Nunca «more better»: better ya es comparativo.", examples: [["It's cheaper here.", "Aquí es más barato."], ["It's more expensive.", "Es más caro."], ["This one's better.", "Este es mejor."]], find: "better" },
    { id: "modals", title: "Can, could, should", rule: "Van sin «to» y no cambian con he/she: «She can swim». Could para pedir con educación; should para aconsejar.", examples: [["Can I pay by card?", "¿Puedo pagar con tarjeta?"], ["Could you help me?", "¿Me podría ayudar?"], ["You should rest.", "Deberías descansar."]], find: "Could you" },
    { id: "phrasal", title: "Phrasal verbs: get up, look for", rule: "Verbo + una partícula que cambia el sentido. Apréndelos como palabras enteras: look for (buscar), get on (subir), turn down (bajar o rechazar).", examples: [["I'm looking for the station.", "Busco la estación."], ["Get on the bus.", "Sube al autobús."], ["Can you turn it down?", "¿Puedes bajarlo?"]], find: "looking for" },
    { id: "age", title: "I'm 30, no «I have 30 years»", rule: "La edad va con «be»: «I'm thirty». Igual con el hambre, la sed y el frío: «I'm hungry», «I'm cold».", examples: [["I'm thirty.", "Tengo treinta años."], ["I'm hungry.", "Tengo hambre."], ["Are you cold?", "¿Tienes frío?"]], find: "I'm hungry" },
    { id: "there-is", title: "There is / there are", rule: "«Hay» es «there is» con una cosa y «there are» con varias. En la conversación: «there's».", examples: [["There's a problem.", "Hay un problema."], ["There are two of us.", "Somos dos."], ["Is there a toilet?", "¿Hay baño?"]], find: "There's" },
    { id: "tags", title: "Isn't it? Don't you?", rule: "Al final de una frase, para buscar acuerdo: afirmativa + coletilla negativa. En Londres también se oye «innit» entre amigos.", examples: [["It's cold, isn't it?", "Hace frío, ¿verdad?"], ["You live here, don't you?", "Vives aquí, ¿no?"], ["She's lovely, isn't she?", "Es un encanto, ¿verdad?"]], find: "isn't it" },
  ],
};

/* ---------- #4 Verbs ---------- */
export const ES_TENSES = ["present", "preterite", "imperfect", "future", "conditional", "perfect", "subjunctive"] as const;
export type EsTense = (typeof ES_TENSES)[number];
export const TENSE_NAMES: Record<EsTense, string> = { present: "Present (hablo)", preterite: "Past, finished (hablé)", imperfect: "Past, used to (hablaba)", future: "Future (hablaré)", conditional: "Would (hablaría)", perfect: "Have done (he hablado)", subjunctive: "Wish form (que hable)" };
export const PERSONS = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"];
type Six = [string, string, string, string, string, string];
export type EsVerb = { inf: string; means: string; irr?: Partial<Record<EsTense, Six>>; stem?: string; part?: string };
export const ES_VERBS: EsVerb[] = [
  { inf: "hablar", means: "to speak" },
  { inf: "trabajar", means: "to work" },
  { inf: "comer", means: "to eat" },
  { inf: "beber", means: "to drink" },
  { inf: "vivir", means: "to live" },
  { inf: "escribir", means: "to write", part: "escrito" },
  { inf: "ser", means: "to be (what)", part: "sido", irr: { present: ["soy", "eres", "es", "somos", "sois", "son"], preterite: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], imperfect: ["era", "eras", "era", "éramos", "erais", "eran"], subjunctive: ["sea", "seas", "sea", "seamos", "seáis", "sean"] } },
  { inf: "estar", means: "to be (how, where)", irr: { present: ["estoy", "estás", "está", "estamos", "estáis", "están"], preterite: ["estuve", "estuviste", "estuvo", "estuvimos", "estuvisteis", "estuvieron"], subjunctive: ["esté", "estés", "esté", "estemos", "estéis", "estén"] } },
  { inf: "ir", means: "to go", irr: { present: ["voy", "vas", "va", "vamos", "vais", "van"], preterite: ["fui", "fuiste", "fue", "fuimos", "fuisteis", "fueron"], imperfect: ["iba", "ibas", "iba", "íbamos", "ibais", "iban"], subjunctive: ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"] } },
  { inf: "tener", means: "to have", stem: "tendr", irr: { present: ["tengo", "tienes", "tiene", "tenemos", "tenéis", "tienen"], preterite: ["tuve", "tuviste", "tuvo", "tuvimos", "tuvisteis", "tuvieron"], subjunctive: ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"] } },
  { inf: "hacer", means: "to do, make", stem: "har", part: "hecho", irr: { present: ["hago", "haces", "hace", "hacemos", "hacéis", "hacen"], preterite: ["hice", "hiciste", "hizo", "hicimos", "hicisteis", "hicieron"], subjunctive: ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"] } },
  { inf: "poder", means: "can", stem: "podr", irr: { present: ["puedo", "puedes", "puede", "podemos", "podéis", "pueden"], preterite: ["pude", "pudiste", "pudo", "pudimos", "pudisteis", "pudieron"], subjunctive: ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"] } },
  { inf: "querer", means: "to want", stem: "querr", irr: { present: ["quiero", "quieres", "quiere", "queremos", "queréis", "quieren"], preterite: ["quise", "quisiste", "quiso", "quisimos", "quisisteis", "quisieron"], subjunctive: ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"] } },
  { inf: "decir", means: "to say", stem: "dir", part: "dicho", irr: { present: ["digo", "dices", "dice", "decimos", "decís", "dicen"], preterite: ["dije", "dijiste", "dijo", "dijimos", "dijisteis", "dijeron"], subjunctive: ["diga", "digas", "diga", "digamos", "digáis", "digan"] } },
  { inf: "venir", means: "to come", stem: "vendr", irr: { present: ["vengo", "vienes", "viene", "venimos", "venís", "vienen"], preterite: ["vine", "viniste", "vino", "vinimos", "vinisteis", "vinieron"], subjunctive: ["venga", "vengas", "venga", "vengamos", "vengáis", "vengan"] } },
  { inf: "saber", means: "to know", stem: "sabr", irr: { present: ["sé", "sabes", "sabe", "sabemos", "sabéis", "saben"], preterite: ["supe", "supiste", "supo", "supimos", "supisteis", "supieron"], subjunctive: ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"] } },
];
const END: Record<"ar" | "er" | "ir", Record<"present" | "preterite" | "imperfect" | "subjunctive", Six>> = {
  ar: { present: ["o", "as", "a", "amos", "áis", "an"], preterite: ["é", "aste", "ó", "amos", "asteis", "aron"], imperfect: ["aba", "abas", "aba", "ábamos", "abais", "aban"], subjunctive: ["e", "es", "e", "emos", "éis", "en"] },
  er: { present: ["o", "es", "e", "emos", "éis", "en"], preterite: ["í", "iste", "ió", "imos", "isteis", "ieron"], imperfect: ["ía", "ías", "ía", "íamos", "íais", "ían"], subjunctive: ["a", "as", "a", "amos", "áis", "an"] },
  ir: { present: ["o", "es", "e", "imos", "ís", "en"], preterite: ["í", "iste", "ió", "imos", "isteis", "ieron"], imperfect: ["ía", "ías", "ía", "íamos", "íais", "ían"], subjunctive: ["a", "as", "a", "amos", "áis", "an"] },
};
const FUT: Six = ["é", "ás", "á", "emos", "éis", "án"];
const COND: Six = ["ía", "ías", "ía", "íamos", "íais", "ían"];
const HABER: Six = ["he", "has", "ha", "hemos", "habéis", "han"];
export function conjugate(v: EsVerb, t: EsTense): Six {
  if (v.irr?.[t]) return v.irr[t]!;
  const type = v.inf.slice(-2) as "ar" | "er" | "ir";
  const root = v.inf.slice(0, -2);
  if (t === "future") return FUT.map((e) => (v.stem ?? v.inf) + e) as Six;
  if (t === "conditional") return COND.map((e) => (v.stem ?? v.inf) + e) as Six;
  if (t === "perfect") return HABER.map((h) => `${h} ${v.part ?? root + (type === "ar" ? "ado" : "ido")}`) as Six;
  return END[type][t].map((e) => root + e) as Six;
}

export const EN_VERBS: [base: string, past: string, participle: string, es: string][] = [
  ["be", "was / were", "been", "ser, estar"], ["have", "had", "had", "tener"], ["do", "did", "done", "hacer"], ["go", "went", "gone", "ir"], ["get", "got", "got", "conseguir, llegar"], ["make", "made", "made", "hacer, fabricar"], ["say", "said", "said", "decir"], ["see", "saw", "seen", "ver"], ["come", "came", "come", "venir"], ["take", "took", "taken", "tomar, llevar"], ["know", "knew", "known", "saber, conocer"], ["think", "thought", "thought", "pensar"], ["give", "gave", "given", "dar"], ["find", "found", "found", "encontrar"], ["tell", "told", "told", "contar, decir"], ["feel", "felt", "felt", "sentir"], ["leave", "left", "left", "salir, dejar"], ["bring", "brought", "brought", "traer"], ["buy", "bought", "bought", "comprar"], ["pay", "paid", "paid", "pagar"], ["meet", "met", "met", "conocer, quedar"], ["speak", "spoke", "spoken", "hablar"], ["write", "wrote", "written", "escribir"], ["eat", "ate", "eaten", "comer"], ["drink", "drank", "drunk", "beber"], ["sleep", "slept", "slept", "dormir"], ["begin", "began", "begun", "empezar"], ["lose", "lost", "lost", "perder"], ["send", "sent", "sent", "enviar"], ["spend", "spent", "spent", "gastar, pasar"], ["understand", "understood", "understood", "entender"], ["wear", "wore", "worn", "llevar puesto"],
];

/* ---------- #8 Writing checks: rules, on the device ---------- */
export type WRule = { re: string; flags?: string; tip: string; fix?: string };
export const WRITE_RULES: Record<C, WRule[]> = {
  es: [
    { re: "(^|[.!]\\s+)[^¿.!]*\\?", tip: "Spanish questions open with ¿.", fix: "¿…?" },
    { re: "(^|[.?]\\s+)[^¡.?]*!", tip: "Exclamations open with ¡.", fix: "¡…!" },
    { re: "\\bsoy (\\d+|veinte|treinta|cuarenta) años\\b", flags: "i", tip: "Age uses tener: «Tengo 30 años».", fix: "tengo … años" },
    { re: "\\bsoy (cansad|enferm|content|nervios)[oa]s?\\b", flags: "i", tip: "How you feel right now uses estar: «Estoy cansado».", fix: "estoy …" },
    { re: "\\bme gusta (los|las)\\b", flags: "i", tip: "With more than one thing, it's gustan: «Me gustan los perros».", fix: "me gustan" },
    { re: "\\b(la) (día|problema|mapa)\\b", flags: "i", tip: "These end in -a but are masculine: el día, el problema, el mapa.", fix: "el …" },
    { re: "\\b(el) (mano|foto|radio)\\b", flags: "i", tip: "These are feminine: la mano, la foto, la radio.", fix: "la …" },
    { re: "\\bano(s)?\\b", flags: "i", tip: "Year is año, with ñ. Without it, it's a very different word.", fix: "año" },
    { re: "\\b(manana|espanol|senor|nino)\\b", flags: "i", tip: "This word needs ñ: mañana, español, señor, niño.", fix: "ñ" },
    { re: "\\b(tambien|adios|despues|aqui|rapido|facil|dificil)\\b", flags: "i", tip: "This word needs an accent: también, adiós, después, aquí, rápido, fácil, difícil.", fix: "´" },
    { re: "¿\\s*(que|como|donde|cuando|cuanto)\\b", flags: "i", tip: "Question words carry an accent: qué, cómo, dónde, cuándo, cuánto.", fix: "´" },
    { re: "\\bmuy mucho\\b", flags: "i", tip: "Say «muchísimo», or just «mucho».", fix: "muchísimo" },
  ],
  en: [
    { re: "(^|\\s)i(\\s|'|$)", tip: "«I» (yo) siempre va en mayúscula.", fix: "I" },
    { re: "\\b(i|I) have \\d+ years\\b", tip: "La edad va con «be»: «I'm 30».", fix: "I'm …" },
    { re: "\\bpeople is\\b", flags: "i", tip: "«People» es plural: «people are».", fix: "people are" },
    { re: "\\bexplain me\\b", flags: "i", tip: "Se dice «explain to me» o «explain it to me».", fix: "explain to me" },
    { re: "\\bdepend(s|ing)? of\\b", flags: "i", tip: "Es «depend on».", fix: "depend on" },
    { re: "\\b(I am|I'm) agree\\b", flags: "i", tip: "«Agree» es un verbo: «I agree».", fix: "I agree" },
    { re: "\\bmore (better|worse|bigger|cheaper)\\b", flags: "i", tip: "Sobra «more»: «better», «cheaper».", fix: "better" },
    { re: "\\bmak(e|ing) a (photo|picture)\\b", flags: "i", tip: "Las fotos se «take»: «take a photo».", fix: "take a photo" },
    { re: "\\b(informations|advices|furnitures|luggages)\\b", flags: "i", tip: "Estas palabras no tienen plural: information, advice, furniture, luggage.", fix: "information" },
    { re: "\\bthe (life|love|money|people) (is|are)\\b", flags: "i", tip: "En general, sin «the»: «Life is…», «Money is…».", fix: "Life is" },
    { re: "\\bin the weekend\\b", flags: "i", tip: "En Londres se dice «at the weekend».", fix: "at the weekend" },
    { re: "\\bassist(ed)? to\\b", flags: "i", tip: "«Asistir a» es «attend»: «I attended the meeting».", fix: "attend" },
  ],
};
export function checkWriting(course: C, text: string): { tip: string; fix?: string; at: string }[] {
  const out: { tip: string; fix?: string; at: string }[] = [];
  for (const r of WRITE_RULES[course]) {
    const m = new RegExp(r.re, r.flags).exec(text);
    if (m) out.push({ tip: r.tip, fix: r.fix, at: m[0].trim() });
  }
  return out;
}
export const WRITE_TASKS: Record<C, string[]> = {
  es: ["Write to a new flatmate: say who you are and where you're from.", "Text a friend: suggest a plan for Saturday.", "Write a short review of a café you like.", "Email a hotel: ask if they have a room for two nights."],
  en: ["Escribe a un compañero de piso nuevo: quién eres y de dónde.", "Manda un mensaje a un amigo: propón un plan para el sábado.", "Escribe una reseña corta de una cafetería que te guste.", "Escribe a un hotel: pregunta si tienen habitación para dos noches."],
};

/* ---------- #10 Daily listening: five minutes, the same people every day ---------- */
export type Episode = { title: string; lines: [who: string, line: string, gloss: string][]; q: string; a: string };
export const DAILY: Record<C, { cast: string; eps: Episode[] }> = {
  es: {
    cast: "Lucía and Tomás share a flat in Madrid.",
    eps: [
      { title: "No milk", lines: [["Lucía", "Tomás, ¿hay leche?", "Is there any milk?"], ["Tomás", "No, se ha terminado.", "No, it's run out."], ["Lucía", "Pues voy a la tienda.", "Then I'll go to the shop."], ["Tomás", "¿Me traes pan?", "Will you bring me bread?"]], q: "What does Tomás want?", a: "Bread." },
      { title: "The new job", lines: [["Tomás", "¡Mañana empiezo el trabajo nuevo!", "I start the new job tomorrow!"], ["Lucía", "¡Qué bien! ¿Estás nervioso?", "Great! Are you nervous?"], ["Tomás", "Un poco. Empiezo a las ocho.", "A bit. I start at eight."], ["Lucía", "Te hago un café a las siete.", "I'll make you a coffee at seven."]], q: "What time does Tomás start?", a: "At eight." },
      { title: "The neighbour", lines: [["Lucía", "¿Has oído la música de arriba?", "Have you heard the music upstairs?"], ["Tomás", "Sí, toda la noche.", "Yes, all night."], ["Lucía", "Voy a hablar con ella.", "I'm going to talk to her."], ["Tomás", "Con educación, ¿eh?", "Politely, OK?"]], q: "What's the problem?", a: "Music from upstairs all night." },
      { title: "Rain", lines: [["Tomás", "¿Llevas paraguas?", "Have you got an umbrella?"], ["Lucía", "No, ¿va a llover?", "No, is it going to rain?"], ["Tomás", "Dicen que por la tarde.", "They say in the afternoon."], ["Lucía", "Pues me llevo el tuyo.", "Then I'll take yours."]], q: "When will it rain?", a: "In the afternoon." },
      { title: "Dinner", lines: [["Lucía", "¿Qué cenamos?", "What shall we have for dinner?"], ["Tomás", "¿Tortilla?", "Spanish omelette?"], ["Lucía", "Otra vez no. ¿Pedimos pizza?", "Not again. Shall we order pizza?"], ["Tomás", "Vale, pero pago yo.", "OK, but I'm paying."]], q: "Who pays?", a: "Tomás." },
      { title: "The weekend", lines: [["Tomás", "¿Qué haces el fin de semana?", "What are you doing at the weekend?"], ["Lucía", "Voy a Toledo con mi hermana.", "I'm going to Toledo with my sister."], ["Tomás", "¡Qué envidia!", "I'm so jealous!"], ["Lucía", "¿Quieres venir?", "Do you want to come?"]], q: "Where is Lucía going?", a: "Toledo." },
      { title: "Keys", lines: [["Lucía", "¡No encuentro las llaves!", "I can't find my keys!"], ["Tomás", "¿Has mirado en el abrigo?", "Have you looked in your coat?"], ["Lucía", "Sí… ¡ah, aquí están!", "Yes… oh, here they are!"], ["Tomás", "Siempre igual.", "Same as always."]], q: "Where were the keys?", a: "In her coat." },
    ],
  },
  en: {
    cast: "Priya y Dan son vecinos en Hackney, Londres.",
    eps: [
      { title: "El paquete", lines: [["Dan", "Hiya, I've got a parcel for you.", "Hola, tengo un paquete tuyo."], ["Priya", "Oh, brilliant, thanks!", "¡Genial, gracias!"], ["Dan", "The driver left it with me.", "El repartidor me lo dejó a mí."], ["Priya", "You're a star.", "Eres un sol."]], q: "¿Quién dejó el paquete?", a: "El repartidor." },
      { title: "El autobús", lines: [["Priya", "Is the 38 running today?", "¿Hoy pasa el 38?"], ["Dan", "There's a diversion, I think.", "Creo que hay un desvío."], ["Priya", "Ugh. I'll get the Overground.", "Uf. Cogeré el Overground."], ["Dan", "Good shout.", "Buena idea."]], q: "¿Qué va a coger Priya?", a: "El Overground." },
      { title: "La fiesta", lines: [["Dan", "I'm having a few people round on Saturday.", "El sábado vienen unos amigos a casa."], ["Priya", "Lovely. What time?", "Qué bien. ¿A qué hora?"], ["Dan", "From about seven. Bring a mate if you like.", "Desde las siete. Trae a un amigo si quieres."], ["Priya", "I'll bring dessert.", "Llevo el postre."]], q: "¿Qué lleva Priya?", a: "El postre." },
      { title: "La lluvia", lines: [["Priya", "It's chucking it down!", "¡Está diluviando!"], ["Dan", "Typical. I've just hung the washing out.", "Típico. Acabo de tender la ropa."], ["Priya", "Want a hand bringing it in?", "¿Te ayudo a recogerla?"], ["Dan", "Cheers, that'd be great.", "Gracias, genial."]], q: "¿Qué acaba de hacer Dan?", a: "Tender la ropa." },
      { title: "El médico", lines: [["Dan", "You alright? You look shattered.", "¿Estás bien? Pareces agotada."], ["Priya", "I've got a stinking cold.", "Tengo un resfriado horrible."], ["Dan", "Have you rung the GP?", "¿Has llamado al médico de cabecera?"], ["Priya", "I'm going to call them now.", "Voy a llamarlos ahora."]], q: "¿Qué le pasa a Priya?", a: "Un resfriado fuerte." },
      { title: "El mercado", lines: [["Priya", "Fancy the market on Saturday?", "¿Te apetece ir al mercado el sábado?"], ["Dan", "Broadway Market? Go on then.", "¿Broadway Market? Venga."], ["Priya", "We could grab a coffee after.", "Luego podemos tomar un café."], ["Dan", "Sounds like a plan.", "Me parece un buen plan."]], q: "¿Cuándo van al mercado?", a: "El sábado." },
      { title: "Las llaves", lines: [["Dan", "I've locked myself out!", "¡Me he quedado fuera!"], ["Priya", "Oh no! Have you got a spare?", "¡Vaya! ¿Tienes una copia?"], ["Dan", "My sister's got one.", "Mi hermana tiene una."], ["Priya", "Come in and wait here, then.", "Pues pasa y espera aquí."]], q: "¿Quién tiene la copia?", a: "La hermana de Dan." },
    ],
  },
};
export const dailyEpisode = (course: C, day = Math.floor(Date.now() / 86_400_000)) => DAILY[course].eps[day % DAILY[course].eps.length]!;

/* ---------- #9 Graded stories: original, one per level ---------- */
export type Story = { id: string; level: string; title: string; lines: Pair[] };
export const GRADED: Record<C, Story[]> = {
  es: [
    { id: "es-g-a1", level: "A1", title: "The red bike", lines: [["Marta tiene una bici roja.", "Marta has a red bike."], ["Va al parque en bici.", "She goes to the park by bike."], ["En el parque hay un perro.", "In the park there's a dog."], ["El perro corre detrás de la bici.", "The dog runs after the bike."], ["Marta se ríe.", "Marta laughs."]] },
    { id: "es-g-a2", level: "A2", title: "The wrong train", lines: [["El sábado Pablo cogió el tren a Sevilla.", "On Saturday Pablo took the train to Seville."], ["Se durmió y se despertó en Córdoba.", "He fell asleep and woke up in Córdoba."], ["Preguntó a una señora: «¿Esto es Sevilla?»", "He asked a woman: 'Is this Seville?'"], ["Ella se rió: «No, pero Córdoba también es bonita».", "She laughed: 'No, but Córdoba is pretty too.'"], ["Pablo pasó el día allí y comió muy bien.", "Pablo spent the day there and ate very well."]] },
    { id: "es-g-b1", level: "B1", title: "The letter in the wall", lines: [["Cuando reformaban la cocina, encontraron una carta dentro de la pared.", "While they were redoing the kitchen, they found a letter inside the wall."], ["Era de 1962 y estaba firmada por una tal Carmen.", "It was from 1962, signed by a certain Carmen."], ["Decía que había escondido algo bajo el suelo del balcón.", "It said she had hidden something under the balcony floor."], ["Levantaron una baldosa y apareció una caja de galletas.", "They lifted a tile and a biscuit tin appeared."], ["Dentro solo había fotos, pero eran de su propia familia.", "Inside there were only photos, but they were of their own family."]] },
    { id: "es-g-b2", level: "B2", title: "The last bus", lines: [["Si no hubiera perdido el último autobús, nunca habría conocido a Elena.", "If I hadn't missed the last bus, I'd never have met Elena."], ["Estábamos los dos en la parada, convencidos de que aún pasaría otro.", "We were both at the stop, convinced another would still come."], ["Al cabo de media hora, propuso que compartiéramos un taxi.", "After half an hour, she suggested we share a taxi."], ["Resultó que vivíamos en la misma calle sin habernos visto nunca.", "It turned out we lived on the same street without ever having seen each other."], ["Desde entonces, cada vez que pierdo un autobús, sonrío.", "Since then, every time I miss a bus, I smile."]] },
  ],
  en: [
    { id: "en-g-a1", level: "A1", title: "El gato negro", lines: [["Sam has a black cat.", "Sam tiene un gato negro."], ["The cat sleeps on the sofa.", "El gato duerme en el sofá."], ["In the morning, it wants food.", "Por la mañana, quiere comida."], ["Sam gives it fish.", "Sam le da pescado."], ["The cat is happy.", "El gato está contento."]] },
    { id: "en-g-a2", level: "A2", title: "El paraguas equivocado", lines: [["Last Monday it rained all day in London.", "El lunes pasado llovió todo el día en Londres."], ["Rosa took an umbrella from the office.", "Rosa cogió un paraguas de la oficina."], ["At home, she saw it wasn't hers.", "En casa, vio que no era suyo."], ["It had a name inside: Mr Patel.", "Dentro tenía un nombre: Mr Patel."], ["The next day, she gave it back with a biscuit.", "Al día siguiente, se lo devolvió con una galleta."]] },
    { id: "en-g-b1", level: "B1", title: "La llave del vecino", lines: [["When Leo moved into the flat, the landlord gave him two keys.", "Cuando Leo se mudó al piso, el casero le dio dos llaves."], ["One opened the front door, but the other didn't seem to open anything.", "Una abría la puerta, pero la otra no parecía abrir nada."], ["Months later, an old neighbour knocked and asked if he still had it.", "Meses después, una vecina mayor llamó y le preguntó si aún la tenía."], ["It turned out it was the key to her garden, where the previous tenant used to grow tomatoes.", "Resultó que era la llave de su jardín, donde el inquilino anterior cultivaba tomates."], ["Now Leo grows them, and she gets half.", "Ahora los cultiva Leo, y ella se queda con la mitad."]] },
    { id: "en-g-b2", level: "B2", title: "El mensaje equivocado", lines: [["Had Ana checked who she was texting, none of it would have happened.", "Si Ana hubiera mirado a quién escribía, nada de esto habría pasado."], ["Instead of her sister, she'd sent the photo of the cake to her new manager.", "En vez de a su hermana, le había mandado la foto de la tarta a su nueva jefa."], ["She spent the evening wondering whether to apologise or pretend it hadn't happened.", "Pasó la tarde dudando si disculparse o hacer como si nada."], ["The next morning, there was a reply: 'Is that carrot cake? Recipe, please.'", "A la mañana siguiente había una respuesta: «¿Es tarta de zanahoria? La receta, por favor»."], ["By Friday, the whole team was baking.", "El viernes, todo el equipo estaba haciendo tartas."]] },
  ],
};

/* ---------- #12 Workplace packs: four more, both courses. No medical advice. ---------- */
type Work = { id: string; icon: string; title: string; note: string; groups: { head: string; lines: Pair[] }[] };
export const WORK_MORE: Record<C, Work[]> = {
  es: [
    { id: "care", icon: "🤝", title: "Care work: a care home or home visits in Spain", note: "For care staff. Polite «usted» with residents. Not medical advice: follow your employer's care plan.", groups: [
      { head: "Greeting and helping", lines: [["Buenos días, ¿cómo ha dormido?", "Good morning, how did you sleep?"], ["¿Le ayudo a levantarse?", "Shall I help you get up?"], ["Despacio, sin prisa.", "Slowly, no rush."]] },
      { head: "Meals and drinks", lines: [["¿Quiere un poco de agua?", "Would you like some water?"], ["¿Qué le apetece comer?", "What do you fancy eating?"], ["¿Está bien así?", "Is that all right?"]] },
      { head: "Talking to family", lines: [["Hoy ha estado muy tranquila.", "She's been very calm today."], ["Se lo digo a la enfermera.", "I'll tell the nurse."], ["Les llamamos si hay cualquier cambio.", "We'll call you if anything changes."]] },
    ] },
    { id: "building", icon: "🦺", title: "Building site: a construction job in Spain", note: "For trades and labourers. Follow the site's own safety rules and briefings.", groups: [
      { head: "Starting the day", lines: [["¿Qué hacemos hoy?", "What are we doing today?"], ["¿Dónde dejo las herramientas?", "Where do I leave the tools?"], ["Necesito el casco.", "I need the hard hat."]] },
      { head: "On the job", lines: [["¿Me pasas el martillo?", "Can you pass me the hammer?"], ["Esto no está recto.", "This isn't straight."], ["¡Cuidado, que cae!", "Watch out, it's falling!"]] },
      { head: "Problems", lines: [["Se ha roto la máquina.", "The machine's broken."], ["Falta material.", "We're short of materials."], ["Voy a avisar al encargado.", "I'll tell the foreman."]] },
    ] },
    { id: "retail", icon: "🛍️", title: "Retail: a shop in Spain", note: "For shop staff. Usted with customers unless they use tú.", groups: [
      { head: "Helping customers", lines: [["¿Le puedo ayudar?", "Can I help you?"], ["¿Qué talla usa?", "What size are you?"], ["Los probadores están al fondo.", "The fitting rooms are at the back."]] },
      { head: "At the till", lines: [["¿Lo quiere en una bolsa?", "Would you like a bag?"], ["¿Con tarjeta o en efectivo?", "Card or cash?"], ["Aquí tiene el tique.", "Here's your receipt."]] },
      { head: "Problems", lines: [["Lo siento, no nos queda.", "Sorry, we've run out."], ["Lo puede cambiar en quince días.", "You can exchange it within fifteen days."], ["Voy a preguntar a mi compañera.", "I'll ask my colleague."]] },
    ] },
    { id: "delivery", icon: "📦", title: "Delivery: drops and couriers in Spain", note: "For drivers and riders.", groups: [
      { head: "At the door", lines: [["Hola, traigo un paquete para Ana López.", "Hi, I've got a parcel for Ana López."], ["¿Me firma aquí?", "Can you sign here?"], ["¿Se lo dejo al vecino?", "Shall I leave it with the neighbour?"]] },
      { head: "Finding the address", lines: [["¿Qué piso es?", "Which floor is it?"], ["No encuentro el portal.", "I can't find the entrance."], ["Estoy abajo, en la puerta.", "I'm downstairs at the door."]] },
      { head: "Problems", lines: [["No hay nadie en casa.", "There's no one home."], ["Le dejo un aviso.", "I'll leave you a card."], ["Vuelvo mañana por la mañana.", "I'll come back tomorrow morning."]] },
    ] },
  ],
  en: [
    { id: "care", icon: "🤝", title: "Cuidados: residencias y visitas a domicilio en Londres", note: "Para cuidadores. No son consejos médicos: sigue el plan de cuidados de tu empresa.", groups: [
      { head: "Saludar y ayudar", lines: [["Morning! Did you sleep well?", "¡Buenos días! ¿Ha dormido bien?"], ["Shall I help you up?", "¿Le ayudo a levantarse?"], ["Take your time.", "Sin prisa."]] },
      { head: "Comidas y bebidas", lines: [["Would you like a cup of tea?", "¿Le apetece un té?"], ["What do you fancy for lunch?", "¿Qué le apetece comer?"], ["Is that comfy?", "¿Está cómodo así?"]] },
      { head: "Hablar con la familia", lines: [["She's had a quiet day.", "Ha tenido un día tranquilo."], ["I'll let the nurse know.", "Se lo digo a la enfermera."], ["We'll ring you if anything changes.", "Les llamamos si hay algún cambio."]] },
    ] },
    { id: "building", icon: "🦺", title: "Obra: trabajar en la construcción en Londres", note: "Para oficios y peones. Sigue las normas y charlas de seguridad de la obra.", groups: [
      { head: "Empezar el día", lines: [["What's the plan today?", "¿Qué hacemos hoy?"], ["Where do these go?", "¿Dónde van estos?"], ["I need a hard hat.", "Necesito un casco."]] },
      { head: "En el trabajo", lines: [["Can you pass me that?", "¿Me pasas eso?"], ["It's not level.", "No está nivelado."], ["Mind your head!", "¡Cuidado con la cabeza!"]] },
      { head: "Problemas", lines: [["The drill's packed in.", "El taladro se ha estropeado."], ["We've run out of screws.", "Se han acabado los tornillos."], ["I'll tell the site manager.", "Se lo digo al jefe de obra."]] },
    ] },
    { id: "retail", icon: "🛍️", title: "Tienda: trabajar de cara al público en Londres", note: "Para dependientes.", groups: [
      { head: "Atender", lines: [["Are you alright there?", "¿Le puedo ayudar?"], ["What size are you after?", "¿Qué talla busca?"], ["The changing rooms are at the back.", "Los probadores están al fondo."]] },
      { head: "En la caja", lines: [["Do you need a bag?", "¿Quiere bolsa?"], ["Just tap your card there.", "Acerque la tarjeta ahí."], ["Would you like the receipt?", "¿Quiere el tique?"]] },
      { head: "Problemas", lines: [["Sorry, we're out of stock.", "Lo siento, no nos queda."], ["You've got 28 days to return it.", "Tiene 28 días para devolverlo."], ["Let me check with my manager.", "Déjeme preguntar a mi encargado."]] },
    ] },
    { id: "delivery", icon: "📦", title: "Reparto: mensajería en Londres", note: "Para repartidores y riders.", groups: [
      { head: "En la puerta", lines: [["Hiya, parcel for Sam Jones.", "Hola, un paquete para Sam Jones."], ["Can I get a signature?", "¿Me firma?"], ["Shall I leave it with a neighbour?", "¿Lo dejo con un vecino?"]] },
      { head: "Encontrar la dirección", lines: [["Which flat is it?", "¿Qué piso es?"], ["I can't find the entrance.", "No encuentro la entrada."], ["I'm outside now.", "Ya estoy fuera."]] },
      { head: "Problemas", lines: [["No one's answering.", "No contesta nadie."], ["I'll leave a card.", "Le dejo un aviso."], ["I'll try again tomorrow.", "Lo intento mañana."]] },
    ] },
  ],
};

/* ---------- #11 Latin American Spanish track: the packs as a course ---------- */
export const LATAM_TRACK: { id: string; title: string; why: string; href: string }[] = [
  { id: "u1", title: "Hello, the Latin American way", why: "Greetings, ustedes and usted.", href: "/spanish-world/mx#lessons" },
  { id: "u2", title: "Ustedes and usted", why: "No vosotros in the Americas.", href: "/spanish-world/grammar" },
  { id: "u3", title: "Out and about", why: "Buses, taxis and asking the way.", href: "/spanish-world/co#lessons" },
  { id: "u4", title: "Food and polite requests", why: "«¿Me regala…?» and «¿Me da…?».", href: "/spanish-world/pe#lessons" },
  { id: "u5", title: "Money and getting around", why: "Prices, change and local transport.", href: "/spanish-world/mx#scenes" },
  { id: "u6", title: "Comí, not he comido", why: "The everyday past in the Americas.", href: "/spanish-world/grammar" },
  { id: "u7", title: "Vos", why: "Argentina, Uruguay, Central America and Medellín.", href: "/spanish-world/ar#lessons" },
  { id: "u8", title: "Caribbean listening", why: "Fast speech with dropped sounds.", href: "/spanish-world/do#scenes" },
  { id: "u9", title: "The Andes", why: "Clear, unhurried Spanish and Quechua words.", href: "/spanish-world/bo#lessons" },
  { id: "u10", title: "Boss levels", why: "Pass two packs' boss levels to finish the track.", href: "/spanish-world" },
];

/* ---------- #29 Teacher ambassadors ---------- */
export const AMBASSADOR_NOTE = {
  email: "Hi all, I've been using Loop Deck with my classes: short spoken practice, printables and teacher tools, free to try. Here's the link if you'd like a look:",
  poster: "Speak from day one. Spanish and English practice for your class.",
};
