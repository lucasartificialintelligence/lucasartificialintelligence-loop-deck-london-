/**
 * Two C1–C2 labs (18 Dec, Gemini: "Cross-Language Briefings and Concession & Pivot Lab are the easiest to ship"):
 *
 *   Pass it on (mediation): hear a fast voice note once, then relay it to someone who wasn't there, in the tone they
 *   need. Checked by the key points you got across, not by word-for-word repetition.
 *   Concede and turn (two-beat pushback): hear a strong objection, grant the sharpest part of it, then turn to your
 *   point. Checked by the order of the moves and the words you're not allowed to lean on.
 *
 * Both courses: the voice notes and objections are in the language being learnt; instructions in the learner's own.
 * Pure data and checks; nothing is recorded or stored.
 */
export type Course = "es" | "en";

export type Point = { label: string; keys: string[] };
export type Briefing = { id: string; title: string; note: string; listener: string; tone: string; seconds: number; points: Point[]; model: string; /** A 3-frame storyboard shown while the note plays (18 Dec), in the learner's own language. */ frames: [string, string][] };
export type Pivot = { id: string; who: string; says: string; gloss: string; thesis: string; model: string };

export const BRIEFINGS: Record<Course, Briefing[]> = {
  // For English speakers learning Spanish: a Spanish voice note, relayed in Spanish.
  es: [
    {
      id: "casero",
      title: "The landlord's voice note",
      frames: [["💧", "A leak"], ["🔧", "The plumber's stuck"], ["💶", "Who pays?"]],
      note: "Mira, perdona que te mande otro audio, pero el fontanero me ha dicho que hasta el jueves no puede pasarse porque le falta una pieza. Si queréis que venga otro antes, tenéis que adelantar vosotros el dinero, y ya veríamos cómo lo ajustamos en el alquiler del mes que viene.",
      listener: "Your flatmate, who wasn't there. She hates drama and just wants the facts and the date.",
      tone: "Calm, just the facts",
      seconds: 45,
      points: [
        { label: "The plumber can't come until Thursday", keys: ["jueves"] },
        { label: "Because a part is missing", keys: ["pieza", "falta"] },
        { label: "Someone sooner means we pay first", keys: ["pagar", "pagamos", "adelant", "dinero", "nosotros"] },
        { label: "The rent refund isn't promised", keys: ["alquiler", "ya veremos", "veriamos", "no promete", "no ha prometido", "no esta claro"] },
      ],
      model:
        "Oye, el fontanero del casero no puede venir hasta el jueves porque le falta una pieza. Si queremos que venga alguien antes, tenemos que adelantar el dinero nosotros, y el casero no ha prometido nada: dice que ya veremos si lo descuenta del alquiler.",
    },
    {
      id: "cliente",
      title: "A colleague, on the run",
      frames: [["📅", "The date moves"], ["📊", "Figures needed"], ["🚪", "A room to book"]],
      note: "Hola, te escribo rápido porque estoy entrando en una reunión. Al final el cliente ha movido la presentación al martes a las diez, no al jueves. Necesitan las cifras actualizadas el lunes por la tarde como muy tarde, y han pedido que vaya también alguien de diseño. Ah, y que no se te olvide reservar la sala grande.",
      listener: "Your manager, in a hurry. Use usted: polite and short.",
      tone: "Formal and brief",
      seconds: 40,
      points: [
        { label: "The presentation moved to Tuesday at ten", keys: ["martes"] },
        { label: "Updated figures by Monday afternoon", keys: ["lunes", "cifras", "numeros", "datos"] },
        { label: "Someone from design has to come", keys: ["diseno"] },
        { label: "Book the big room", keys: ["sala"] },
      ],
      model: "Le cuento rápido: el cliente ha adelantado la presentación al martes a las diez. Necesitan las cifras actualizadas el lunes por la tarde como muy tarde, quieren que venga alguien de diseño y hay que reservar la sala grande.",
    },
    {
      id: "sabado",
      title: "Saturday's plan changed",
      frames: [["🍽️", "Restaurant's off"], ["🏠", "Plan B at home"], ["🕘", "What time?"]],
      note: "¡Hola! Oye, cambio de planes para el sábado. Lo del restaurante se ha caído porque cierran por obras, así que había pensado hacer algo en mi casa. Cada uno trae algo de comer y yo pongo la bebida. Empezamos sobre las nueve, pero si alguien viene antes, que me avise, que tengo que ir a recoger a mi hermana a la estación.",
      listener: "A friend who missed the message. Casual, like a quick chat.",
      tone: "Relaxed and friendly",
      seconds: 40,
      points: [
        { label: "The restaurant's off (closed for works)", keys: ["restaurante", "obras", "cerrado", "cierran"] },
        { label: "It's at her place instead", keys: ["casa"] },
        { label: "Everyone brings food; she does drinks", keys: ["comida", "comer", "llevar", "lleva", "traer", "trae", "bebida"] },
        { label: "Around nine", keys: ["nueve", "9"] },
        { label: "Arriving earlier? Tell her first", keys: ["avis", "antes"] },
      ],
      model: "Oye, lo del restaurante se ha caído porque está cerrado por obras, así que al final es en su casa. Cada uno lleva algo de comer y ella pone la bebida. Es sobre las nueve, y si vas antes, avísale, que tiene que ir a buscar a su hermana a la estación.",
    },
    {
      id: "cita",
      title: "A message from the clinic",
      frames: [["📆", "Appointment moved"], ["🩺", "Two new slots"], ["🍽️", "Don't eat first"]],
      note: "Buenos días, le llamamos del centro de salud. Su cita del miércoles se tiene que cambiar porque la doctora no estará. Le podemos ofrecer el jueves a las once o el viernes a primera hora. Recuerde venir en ayunas, porque le haremos un análisis de sangre. Si no nos confirma antes del martes, perderá la cita.",
      listener: "Your partner, who'll drive you there. Warm but clear.",
      tone: "Warm and clear",
      seconds: 45,
      points: [
        { label: "Wednesday's appointment is moved (no doctor)", keys: ["miercoles", "doctora", "cambi"] },
        { label: "Thursday at eleven or Friday first thing", keys: ["jueves", "viernes"] },
        { label: "Don't eat beforehand (blood test)", keys: ["ayunas", "sin comer", "no comer", "analisis", "sangre"] },
        { label: "Confirm before Tuesday", keys: ["martes", "confirm"] },
      ],
      model: "Me han llamado del centro de salud: me cambian la cita del miércoles porque la doctora no está. Me ofrecen el jueves a las once o el viernes a primera hora. Tengo que ir en ayunas porque me hacen un análisis, y hay que confirmar antes del martes o pierdo la cita.",
    },
  ],
  // For Spanish speakers learning English: an English voice note, relayed in English.
  en: [
    {
      id: "landlord",
      title: "El audio del casero",
      frames: [["💧", "Una gotera"], ["🔧", "El fontanero no puede"], ["💶", "¿Quién paga?"]],
      note: "Hi, sorry to send another voice note. The plumber says he can't come round until Thursday because he's waiting for a part. If you want someone sooner, you'll have to pay them yourselves, and we'll see about taking it off next month's rent.",
      listener: "Tu compañera de piso, que no estaba. Odia los dramas: quiere los datos y la fecha.",
      tone: "Tranquilo, solo los datos",
      seconds: 45,
      points: [
        { label: "El fontanero no viene hasta el jueves", keys: ["thursday"] },
        { label: "Porque espera una pieza", keys: ["part"] },
        { label: "Alguien antes = pagamos nosotros", keys: ["pay", "ourselves", "upfront", "money"] },
        { label: "Lo del alquiler no está prometido", keys: ["rent", "we'll see", "we will see", "didn't promise", "not sure", "maybe"] },
      ],
      model: "Heads up: the landlord's plumber can't come until Thursday because he's waiting for a part. If we want someone sooner, we'd have to pay ourselves, and he didn't promise anything about taking it off next month's rent.",
    },
    {
      id: "client",
      title: "Un compañero, con prisa",
      frames: [["📅", "Cambia la fecha"], ["📊", "Faltan cifras"], ["🚪", "Hay que reservar sala"]],
      note: "Hi, quick one, I'm just going into a meeting. The client's moved the presentation to Tuesday at ten, not Thursday. They need the updated figures by Monday afternoon at the latest, and they've asked for someone from design to come too. Oh, and don't forget to book the big meeting room.",
      listener: "Tu jefa, con prisa. Profesional y breve.",
      tone: "Profesional y breve",
      seconds: 40,
      points: [
        { label: "La presentación pasa al martes a las diez", keys: ["tuesday"] },
        { label: "Las cifras para el lunes por la tarde", keys: ["monday", "figures", "numbers"] },
        { label: "Tiene que ir alguien de diseño", keys: ["design"] },
        { label: "Reservar la sala grande", keys: ["room"] },
      ],
      model: "Quick update: the client has moved the presentation to Tuesday at ten. They need the updated figures by Monday afternoon at the latest, they'd like someone from design there, and we need to book the big meeting room.",
    },
    {
      id: "saturday",
      title: "Cambio de plan para el sábado",
      frames: [["🍽️", "Se cae el restaurante"], ["🏠", "Plan B en casa"], ["🕘", "¿A qué hora?"]],
      note: "Hey! Change of plan for Saturday. The restaurant's off because it's closed for refurbishment, so I thought we'd do something at mine instead. Everyone brings some food and I'll sort the drinks. Kick-off's around nine, but if you're coming earlier, let me know, because I've got to pick my sister up from the station.",
      listener: "Un amigo que no vio el mensaje. Informal, como una charla rápida.",
      tone: "Relajado y simpático",
      seconds: 40,
      points: [
        { label: "Lo del restaurante se cae (está cerrado)", keys: ["restaurant", "closed", "refurb"] },
        { label: "Es en su casa", keys: ["house", "place", "flat", "hers", "his"] },
        { label: "Cada uno lleva comida; ella pone la bebida", keys: ["food", "bring", "drinks"] },
        { label: "Sobre las nueve", keys: ["nine", "9"] },
        { label: "Si vas antes, avísale", keys: ["earlier", "let her know", "let him know", "text", "tell"] },
      ],
      model: "So the restaurant's off because it's closed for refurbishment, so it's at hers instead. Everyone brings some food and she's sorting the drinks. It starts around nine, and if you're going earlier, let her know, because she's picking her sister up from the station.",
    },
    {
      id: "surgery",
      title: "Un mensaje del centro de salud",
      frames: [["📆", "Cambian la cita"], ["🩺", "Dos huecos nuevos"], ["🍽️", "Ir sin comer"]],
      note: "Good morning, this is the surgery calling. Your appointment on Wednesday has to be moved because the doctor's away. We can offer you Thursday at eleven or first thing on Friday. Please don't eat beforehand, as we'll be doing a blood test. If we don't hear back by Tuesday, the appointment will be cancelled.",
      listener: "Tu pareja, que te va a llevar en coche. Cariñoso pero claro.",
      tone: "Cariñoso y claro",
      seconds: 45,
      points: [
        { label: "Cambian la cita del miércoles (no hay médico)", keys: ["wednesday", "doctor", "moved", "changed"] },
        { label: "Jueves a las once o viernes temprano", keys: ["thursday", "friday"] },
        { label: "Ir sin comer (análisis de sangre)", keys: ["eat", "blood", "fasting", "empty stomach"] },
        { label: "Confirmar antes del martes", keys: ["tuesday", "confirm", "call back", "ring back"] },
      ],
      model: "The surgery called: they've moved my Wednesday appointment because the doctor's away. They've offered Thursday at eleven or first thing Friday. I can't eat beforehand because they're doing a blood test, and I need to confirm by Tuesday or I lose the slot.",
    },
  ],
};

export const PIVOTS: Record<Course, Pivot[]> = {
  es: [
    { id: "remoto", who: "Your manager", says: "Si todo el mundo trabaja desde casa, se pierde la cultura de equipo y los que acaban de llegar no aprenden al mismo ritmo.", gloss: "If everyone works from home, team culture is lost and new starters don't learn as fast.", thesis: "Defend hybrid work without dismissing the point about new starters.", model: "Reconozco que estar juntos ayuda a aprender sobre la marcha; sin embargo, eso se resuelve con mentorías bien pensadas, no obligando a todo el mundo a ir cinco días." },
    { id: "solo", who: "A friend", says: "Viajar solo es aburrido y, encima, sale más caro.", gloss: "Travelling alone is boring, and it costs more too.", thesis: "Defend travelling alone.", model: "Es cierto que sale algo más caro; aun así, viajar solo te obliga a hablar con gente y a decidir tú, y eso no tiene precio." },
    { id: "bicis", who: "A neighbour", says: "Las bicis deberían ir por la carretera, no por la acera: son un peligro.", gloss: "Bikes should be on the road, not the pavement: they're dangerous.", thesis: "Agree about safety, but argue for proper bike lanes, not the road.", model: "Reconozco que en la acera pueden ser un peligro; ahora bien, mandarlas a la carretera sin carril bici tampoco es seguro. Lo que hace falta son carriles separados." },
    { id: "lunes", who: "A colleague", says: "Las reuniones de los lunes son imprescindibles: sin ellas, nadie sabe qué hace el resto.", gloss: "Monday meetings are essential: without them, nobody knows what anyone else is doing.", thesis: "Keep the information, lose the hour-long meeting.", model: "Entiendo que hace falta saber qué hace cada uno; sin embargo, eso se puede resolver con un resumen escrito de cinco minutos, no con una reunión de una hora." },
    { id: "apps", who: "A teacher", says: "Aprender idiomas con aplicaciones no sirve de nada: hace falta un profesor.", gloss: "Learning languages with apps is useless: you need a teacher.", thesis: "Defend apps as a daily complement to a teacher.", model: "Es cierto que un buen profesor te corrige como nadie; dicho esto, una aplicación te hace practicar todos los días, y la constancia también cuenta." },
  ],
  en: [
    { id: "remote", who: "Tu jefe", says: "If everyone works from home, we lose the team culture, and new starters just don't learn as fast.", gloss: "Si todos trabajan desde casa, se pierde la cultura de equipo y los nuevos no aprenden igual de rápido.", thesis: "Defiende el trabajo híbrido sin quitarle importancia a lo de los nuevos.", model: "I take your point that being together helps people learn on the job. Having said that, we can fix that with proper mentoring, rather than making everyone come in five days a week." },
    { id: "alone", who: "Un amigo", says: "Travelling on your own is boring, and it costs more anyway.", gloss: "Viajar solo es aburrido y, encima, sale más caro.", thesis: "Defiende viajar solo.", model: "Fair enough, it does cost a bit more. Even so, travelling alone makes you talk to people and make your own decisions, and you can't put a price on that." },
    { id: "bikes", who: "Un vecino", says: "Bikes should be on the road, not the pavement. They're a menace.", gloss: "Las bicis deberían ir por la carretera, no por la acera. Son un peligro.", thesis: "Dale la razón en la seguridad, pero defiende carriles bici, no la carretera.", model: "I accept that bikes on the pavement can be dangerous. That said, sending them onto the road without a cycle lane isn't safe either. What we really need are separate lanes." },
    { id: "monday", who: "Una compañera", says: "Monday meetings are essential. Without them, nobody knows what anyone else is doing.", gloss: "Las reuniones de los lunes son imprescindibles. Sin ellas, nadie sabe qué hace el resto.", thesis: "Mantén la información, quita la reunión de una hora.", model: "You're right that we need to know what everyone's working on. However, a five-minute written update would do that, rather than an hour-long meeting." },
    { id: "apps", who: "Una profesora", says: "Learning a language with apps is pointless. You need a teacher.", gloss: "Aprender idiomas con aplicaciones no sirve de nada. Hace falta un profesor.", thesis: "Defiende las apps como complemento diario de un profesor.", model: "It's true that a good teacher corrects you like nothing else. Even so, an app gets you practising every day, and that consistency counts too." },
  ],
};

/** The moves: grant the point first, then turn. And the easy words that aren't allowed. */
export const CONCEDE: Record<Course, string[]> = {
  es: ["reconozco que", "es cierto que", "por mucho que", "si bien", "entiendo que", "tienes razón en que", "tiene razón en que", "no te digo que no", "está claro que"],
  en: ["I take your point", "fair enough", "I accept that", "admittedly", "granted", "you're right that", "you've got a point", "I see what you mean", "it's true that"],
};
export const TURN: Record<Course, string[]> = {
  es: ["sin embargo", "ahora bien", "dicho esto", "aun así", "lo que pasa es que", "no obstante", "eso sí"],
  en: ["however", "that said", "having said that", "even so", "then again", "on the other hand", "the thing is"],
};
export const BANNED: Record<Course, string[]> = { es: ["pero", "problema"], en: ["but", "problem"] };

/** Lowercase, no accents, punctuation to spaces, padded so whole-word checks are simple. */
export const norm = (s: string) =>
  ` ${s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9ñ' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
/** A key matches at the start of a word: «avis» finds avisa, avísale; «9» finds 9. */
const has = (text: string, key: string) => norm(text).includes(` ${norm(key).trim()}`);

/** Which of the briefing's points came across. */
export function checkBriefing(b: Briefing, said: string): { label: string; ok: boolean }[] {
  return b.points.map((p) => ({ label: p.label, ok: p.keys.some((k) => has(said, k)) }));
}

/** The two-beat move: a concession, then a turn after it; and no banned words. */
export function checkPivot(course: Course, said: string): { concede: string | null; turn: string | null; order: boolean; banned: string[] } {
  const t = norm(said);
  const at = (list: string[]) => list.map((m) => ({ m, i: t.indexOf(` ${norm(m).trim()} `) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i);
  const c = at(CONCEDE[course]);
  const tu = at(TURN[course]);
  const first = c[0];
  const after = first ? tu.find((x) => x.i > first.i) : undefined;
  return {
    concede: first?.m ?? null,
    turn: after?.m ?? tu[0]?.m ?? null,
    order: !!(first && after),
    banned: BANNED[course].filter((w) => t.includes(` ${w} `)),
  };
}

/**
 * The devil's advocate ladder (18 Dec): one stance, three pushes, each with a tighter rule. Turn 1: 30 seconds, say
 * it your way. Turn 2: 20 seconds, no crutch words. Turn 3: 15 seconds, and the person now outranks you: go formal.
 */
export type Rung = { says: string; gloss: string; model: string };
export type Ladder = { id: string; stance: string; rungs: [Rung, Rung, Rung] };
export const RUNG_SECONDS = [30, 20, 15] as const;
export const CRUTCH: Record<Course, string[]> = { es: ["pero", "bueno", "o sea", "problema"], en: ["but", "like", "basically", "problem"] };
export const FORMAL: Record<Course, string[]> = { es: ["usted", "con todo respeto", "con el debido respeto", "le agradezco", "si me permite"], en: ["with respect", "with all due respect", "I appreciate", "if I may", "I'd suggest"] };

export const LADDERS: Record<Course, Ladder[]> = {
  es: [
    {
      id: "coches",
      stance: "Defend banning cars from the city centre.",
      rungs: [
        { says: "Prohibir los coches en el centro va a hundir las tiendas.", gloss: "Banning cars from the centre will sink the shops.", model: "Lo que pasa es que la gente compra más cuando pasea tranquila. En las ciudades que lo han hecho, las tiendas del centro han ganado clientes, no los han perdido." },
        { says: "Ya, y la gente mayor no puede ir andando a todas partes.", gloss: "Sure, and older people can't walk everywhere.", model: "Tienes razón en eso; sin embargo, se puede resolver con autobuses pequeños y frecuentes, y con permisos para quien lo necesite de verdad." },
        { says: "Soy la alcaldesa. Explíqueme por qué debería arriesgarme.", gloss: "I'm the mayor. Explain why I should take the risk.", model: "Con todo respeto, el riesgo es no hacer nada: le propongo empezar con una prueba de seis meses en dos calles y medir los resultados." },
      ],
    },
    {
      id: "cuatro",
      stance: "Defend a four-day working week.",
      rungs: [
        { says: "Una semana de cuatro días es imposible para una empresa pequeña.", gloss: "A four-day week is impossible for a small business.", model: "No tiene por qué: si cada persona descansa un día distinto, la oficina sigue abierta cinco días y la gente vuelve con más energía." },
        { says: "¿Y qué pasa con los clientes que llaman el viernes?", gloss: "And what about customers who call on Friday?", model: "Siempre habrá alguien para atenderlos, porque los turnos se reparten. De hecho, los clientes notan más un equipo descansado que un día libre." },
        { says: "Soy el director general. Convénzame en quince segundos.", gloss: "I'm the managing director. Convince me in fifteen seconds.", model: "Si me permite: más productividad, menos bajas y nadie se va a la competencia. Le propongo probarlo tres meses con un solo equipo." },
      ],
    },
    {
      id: "adulto",
      stance: "Defend learning a language as an adult.",
      rungs: [
        { says: "A tu edad ya no merece la pena aprender un idioma.", gloss: "At your age it's not worth learning a language any more.", model: "Al contrario: de adulto sabes por qué lo aprendes, y eso ayuda muchísimo. Además, cada conversación nueva ya merece la pena." },
        { says: "Nunca vas a sonar como un nativo.", gloss: "You'll never sound like a native.", model: "Puede que no, y no hace falta. Lo importante es que me entiendan y que yo entienda, y eso se consigue con práctica." },
        { says: "Soy la directora de recursos humanos. ¿Por qué debería pagarle el curso la empresa?", gloss: "I'm the HR director. Why should the company pay for your course?", model: "Con todo respeto, porque nuestros clientes hablan español: le ahorraría intérpretes y le abriría mercados nuevos desde el primer trimestre." },
      ],
    },
  ],
  en: [
    {
      id: "cars",
      stance: "Defiende prohibir los coches en el centro.",
      rungs: [
        { says: "Banning cars from the centre will kill off the shops.", gloss: "Prohibir los coches en el centro va a hundir las tiendas.", model: "The thing is, people spend more when they can stroll around. In cities that have done it, town-centre shops have gained customers, not lost them." },
        { says: "Sure, and older people can't walk everywhere.", gloss: "Ya, y la gente mayor no puede ir andando a todas partes.", model: "You're right about that. However, we can solve it with small, frequent buses and permits for people who genuinely need them." },
        { says: "I'm the mayor. Tell me why I should take the risk.", gloss: "Soy la alcaldesa. Dígame por qué debería arriesgarme.", model: "With respect, the risk is doing nothing. I'd suggest a six-month trial on two streets, and we measure the results." },
      ],
    },
    {
      id: "fourday",
      stance: "Defiende la semana laboral de cuatro días.",
      rungs: [
        { says: "A four-day week is impossible for a small business.", gloss: "Una semana de cuatro días es imposible para una empresa pequeña.", model: "Not necessarily. If people take different days off, the office stays open five days, and everyone comes back with more energy." },
        { says: "And what about customers who ring on a Friday?", gloss: "¿Y los clientes que llaman el viernes?", model: "There'll always be someone to help them, because the shifts are shared out. In fact, customers notice a rested team far more than a day off." },
        { says: "I'm the managing director. Convince me in fifteen seconds.", gloss: "Soy el director general. Convénzame en quince segundos.", model: "If I may: higher productivity, fewer sick days, and nobody leaving for a competitor. I'd suggest a three-month trial with one team." },
      ],
    },
    {
      id: "adult",
      stance: "Defiende aprender un idioma de adulto.",
      rungs: [
        { says: "At your age, it's not worth learning a language any more.", gloss: "A tu edad ya no merece la pena aprender un idioma.", model: "Quite the opposite. As an adult you know why you're learning, and that helps enormously. And every new conversation is worth it already." },
        { says: "You'll never sound like a native.", gloss: "Nunca vas a sonar como un nativo.", model: "Maybe not, and I don't need to. What matters is that people understand me and I understand them, and that comes with practice." },
        { says: "I'm the HR director. Why should the company pay for your course?", gloss: "Soy la directora de RR. HH. ¿Por qué debería pagarle el curso la empresa?", model: "With all due respect, our clients speak English. It would save us interpreters and open up new markets within the first quarter." },
      ],
    },
  ],
};

/** One rung of the ladder, checked against its rule. */
export function checkRung(course: Course, rung: 0 | 1 | 2, said: string): { crutch: string[]; formal: string | null; ok: boolean } {
  const t = norm(said);
  const crutch = rung >= 1 ? CRUTCH[course].filter((w) => t.includes(` ${norm(w).trim()} `)) : [];
  const formal = rung === 2 ? (FORMAL[course].find((w) => t.includes(` ${norm(w).trim()} `)) ?? null) : null;
  const words = t.trim().split(" ").filter(Boolean).length;
  return { crutch, formal, ok: words >= 6 && !crutch.length && (rung < 2 || !!formal) };
}

/**
 * The repair clinic (18 Dec): you've just put your foot in it. Fix it in the language you're learning: name the slip,
 * say what you meant, move on, without grovelling and without switching languages.
 */
export type Repair = { id: string; situation: string; said: string; reaction: string; model: string };
export const REPAIRS: Record<Course, Repair[]> = {
  es: [
    { id: "pelo", situation: "You joked about a colleague's new haircut, and she looks hurt.", said: "¡Vaya corte de pelo! ¿Te ha pillado una máquina?", reaction: "Pues a mí me gusta.", model: "Perdona, eso ha sonado fatal. Lo que quería decir es que te queda muy diferente, y la verdad es que te favorece." },
    { id: "padre", situation: "You assumed the man with your friend was her father. He's her partner.", said: "¿Y tu padre también viene a la cena?", reaction: "Es mi pareja, no mi padre.", model: "¡Uy, perdona, me he liado! Qué vergüenza. Encantado de conocerte. ¿Venís los dos a la cena?" },
    { id: "comida", situation: "You called a friend's cooking «interesting». She's offended.", said: "Está… interesante.", reaction: "¿Interesante? ¿No te gusta?", model: "No, no me he expresado bien. Lo que quería decir es que tiene un sabor distinto, muy original. De hecho, voy a repetir." },
    { id: "blanco", situation: "You went blank in a meeting. There's a long silence.", said: "Eh…", reaction: "¿Sigues ahí?", model: "Sí, perdona, me he quedado en blanco un momento. Lo que quería decir es que el plan me parece bien, aunque necesitamos más tiempo." },
    { id: "tarde", situation: "You told a colleague «you're always late», and it came out harsh.", said: "Tú siempre llegas tarde.", reaction: "¿Siempre? Eso no es justo.", model: "Tienes razón, no lo he dicho bien. No quería decir siempre; es que hoy me preocupaba no poder empezar a tiempo." },
  ],
  en: [
    { id: "hair", situation: "Hiciste una broma sobre el corte de pelo de una compañera y se ha quedado dolida.", said: "Whoa, new haircut! Did you lose a fight with the clippers?", reaction: "Well, I like it.", model: "Sorry, that came out wrong. What I meant was it's really different, and actually, it suits you." },
    { id: "father", situation: "Pensaste que el hombre que va con tu amiga era su padre. Es su pareja.", said: "Is your dad coming to dinner too?", reaction: "He's my partner, not my dad.", model: "Oh, I'm so sorry, I got mixed up! How embarrassing. Lovely to meet you. Are you both coming to dinner?" },
    { id: "cooking", situation: "Le dijiste a una amiga que su comida era «interesting». Se ha ofendido.", said: "It's… interesting.", reaction: "Interesting? Don't you like it?", model: "No, I put that badly. What I meant was it's got a really unusual flavour, very original. In fact, I'm having seconds." },
    { id: "blank", situation: "Te quedaste en blanco en una reunión. Hay un silencio largo.", said: "Erm…", reaction: "Are you still there?", model: "Yes, sorry, my mind went blank for a second. What I meant was the plan looks good, although we need more time." },
    { id: "late", situation: "Le dijiste a un compañero «you're always late» y sonó duro.", said: "You're always late.", reaction: "Always? That's not fair.", model: "You're right, I didn't say that well. I didn't mean always; I was just worried we couldn't start on time today." },
  ],
};
export const REPAIR_MOVES: Record<Course, string[]> = {
  es: ["me he expresado mal", "no me he expresado bien", "lo que quería decir", "no quería decir", "me he liado", "no lo he dicho bien", "ha sonado fatal", "ha sonado mal", "retiro lo dicho", "quiero decir", "me he quedado en blanco"],
  en: ["that came out wrong", "what I meant", "I didn't mean", "let me rephrase", "I put that badly", "I got mixed up", "my mistake", "scratch that", "I didn't say that well", "my mind went blank"],
};
const APOLOGY: Record<Course, string[]> = { es: ["perdona", "perdon", "lo siento", "disculpa"], en: ["sorry", "apologise", "apologize"] };

/** The repair: a repair move, not too many apologies, and enough words to move the conversation on. */
export function checkRepair(course: Course, said: string): { move: string | null; apologies: number; onward: boolean } {
  const t = norm(said);
  const move = REPAIR_MOVES[course].find((m) => t.includes(` ${norm(m).trim()} `)) ?? null;
  let apologies = 0;
  for (const a of APOLOGY[course]) for (let i = t.indexOf(` ${a} `); i >= 0; i = t.indexOf(` ${a} `, i + 1)) apologies++;
  return { move, apologies, onward: t.trim().split(" ").filter(Boolean).length >= 12 };
}
