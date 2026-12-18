/**
 * The 60-second hot seat (18 Dec, the owner's review: "advanced learners freeze when the conversation moves fast…
 * a countdown runs while the mic listens; afterwards, a filler audit and a tighter rewrite"). Prompts, model answers,
 * and the scoring of what was said. Pure logic; nothing recorded.
 */
export type Course = "es" | "en";
export type HotPrompt = { prompt: string; model: string; cues?: string[]; twist?: string };

export const HOT_PROMPTS: Record<Course, HotPrompt[]> = {
  es: [
    { prompt: "Explain to a sceptical boss why you were an hour late.", model: "Mire, lo que pasa es que el tren se quedó parado casi cuarenta minutos entre dos estaciones. Sé que suena a excusa, pero tengo hasta la captura del aviso. Dicho esto, debería haber avisado antes, y le pido disculpas. Aun así, hoy me quedo una hora más para recuperar el tiempo.", cues: ["What happened", "Why you didn't call sooner", "How you'll make it up"], twist: "Your boss says: \"This is the third time this month.\"" },
    { prompt: "Defend an unpopular opinion: summer is the worst season.", model: "Por mucho que a todo el mundo le encante, para mí el verano es la peor estación. Hace un calor insoportable, no hay quien duerma y todo está lleno de gente. Sin embargo, entiendo que a los niños les guste, porque no tienen colegio. Aun así, yo me quedo con el otoño, sin dudarlo.", cues: ["The heat and the sleep", "The crowds and the prices", "Which season wins"], twist: "Your friend says: \"But you love the beach!\"" },
    { prompt: "Convince a friend to come to a festival they think is overrated.", model: "Venga, hombre, no seas así. Lo que pasa es que nunca has ido con la gente adecuada. Dicho esto, si no te gusta la música, por lo menos la comida merece la pena. Y si al final no te lo pasas bien, te invito yo a las cervezas.", cues: ["What they'd enjoy", "Answer their doubt", "A deal: if they hate it…"], twist: "Your friend says the tickets cost 150 euros." },
    { prompt: "Complain to your landlord about a leak that's been ignored for weeks.", model: "Mire, le llamo otra vez por la gotera del baño. Ya van tres semanas y, sinceramente, la situación es insostenible. Entiendo que esté ocupado; sin embargo, necesito que venga alguien esta semana. Si no, tendré que llamar yo a un fontanero y descontarlo del alquiler.", cues: ["How long it's been", "What's damaged", "What you want, and by when"], twist: "Your landlord says you never reported it." },
    { prompt: "Describe the best meal you've ever had, so we can almost taste it.", model: "La mejor comida de mi vida fue en un pueblecito de Asturias. Era un día de lluvia y entramos en una casa de comidas sin carta. Nos sacaron una fabada que, de verdad, no se me olvida. Lo que más me gustó, aun así, fue la sobremesa: tres horas charlando con los dueños.", cues: ["Where and when", "What it tasted like", "Who you were with"], twist: "Someone asks: \"Would you go back?\"" },
    { prompt: "Your flight's been cancelled: talk your way onto the next one.", model: "Buenas tardes. Mire, me acaban de cancelar el vuelo de las seis y mañana tengo una reunión que no puedo cambiar. ¿Habría alguna posibilidad de pasarme al de las ocho? Me da igual el asiento, de verdad. Y si no hay sitio, ¿me podría poner en lista de espera?", cues: ["Why you must travel today", "What you'd accept", "Ask for a manager, politely"], twist: "The agent says the next flight is full too." },
    { prompt: "Working from home or in the office: argue your side.", model: "Yo lo tengo claro: lo mejor es una mezcla. Por un lado, en casa ahorras tiempo y te concentras más. Por otro, si no ves nunca al equipo, te acabas sintiendo solo. Dicho esto, depende mucho del trabajo, claro.", cues: ["Your side", "The other side, fairly", "Your conclusion"], twist: "Your boss says everyone's back in the office five days a week." },
    { prompt: "Tell the story of the worst day of a holiday.", model: "No te lo vas a creer. Íbamos de camino a la playa cuando se nos pinchó una rueda en mitad de la nada. Total, que la grúa tardó tres horas en llegar y, para colmo, empezó a llover. Al final acabamos cenando en una gasolinera, muertos de risa.", cues: ["Set the scene", "What went wrong, step by step", "How it ended"], twist: "Your friend asks: \"So whose fault was it?\"" },
  ],
  en: [
    { prompt: "Explícale a un jefe escéptico por qué llegaste una hora tarde.", model: "Look, the thing is, the train sat outside the station for forty minutes. I know it sounds like an excuse, but I've got the delay notice right here. Having said that, I should have messaged you sooner, and I'm sorry. Even so, I'm happy to stay late tonight to make up the time.", cues: ["Qué pasó", "Por qué no avisaste antes", "Cómo lo vas a compensar"], twist: "Tu jefe dice: «Es la tercera vez este mes»." },
    { prompt: "Defiende una opinión impopular: el verano es la peor estación.", model: "However much everyone loves it, for me summer's the worst season. It's far too hot, nobody can sleep and everywhere's packed. Mind you, I get why kids love it: no school. Even so, I'd take autumn any day.", cues: ["El calor y el sueño", "La gente y los precios", "Qué estación gana"], twist: "Tu amigo dice: «¡Pero si te encanta la playa!»" },
    { prompt: "Convence a un amigo de ir a un festival que le parece sobrevalorado.", model: "Oh, come on, don't be like that. The thing is, you've never been with the right people. Having said that, even if the music's not your thing, the food alone is worth it. And if you hate it, the drinks are on me.", cues: ["Qué le va a gustar", "Responde a su duda", "Un trato: si no le gusta…"], twist: "Tu amigo dice que las entradas cuestan 150 libras." },
    { prompt: "Quéjate al casero por una gotera que lleva semanas sin arreglar.", model: "Hi, I'm calling again about the leak in the bathroom. It's been three weeks now and, to be honest, it's getting ridiculous. I appreciate you're busy; however, I really need someone round this week. Otherwise I'll have to get a plumber in myself and take it off the rent.", cues: ["Cuánto tiempo lleva", "Qué se ha estropeado", "Qué quieres y para cuándo"], twist: "El casero dice que nunca le avisaste." },
    { prompt: "Describe la mejor comida de tu vida, que casi la saboreemos.", model: "The best meal I've ever had was in a tiny village in Asturias. It was pouring down and we ended up in this little place with no menu. They brought out a bean stew that, honestly, I still dream about. Even so, the best bit was afterwards: three hours chatting with the owners.", cues: ["Dónde y cuándo", "A qué sabía", "Con quién estabas"], twist: "Alguien pregunta: «¿Volverías?»" },
    { prompt: "Te han cancelado el vuelo: consigue que te metan en el siguiente.", model: "Hi there. My six o'clock flight's just been cancelled, and I've got a meeting tomorrow I really can't move. Is there any chance you could put me on the eight o'clock? I don't mind where I sit, honestly. And if it's full, could you pop me on the standby list?", cues: ["Por qué tienes que viajar hoy", "Qué aceptarías", "Pide hablar con un responsable, con educación"], twist: "La agente dice que el siguiente vuelo también está lleno." },
    { prompt: "¿Teletrabajo u oficina? Defiende tu postura.", model: "For me it's clear: a mix is best. On the one hand, at home you save time and you focus more. On the other, if you never see the team, you end up feeling isolated. Having said that, it really depends on the job.", cues: ["Tu postura", "La otra postura, con justicia", "Tu conclusión"], twist: "Tu jefe dice que todo el mundo vuelve a la oficina cinco días a la semana." },
    { prompt: "Cuenta el peor día de unas vacaciones.", model: "You won't believe this. We were on our way to the beach when we got a flat tyre in the middle of nowhere. Long story short, the recovery truck took three hours and, to top it all off, it started pouring. In the end we had dinner at a petrol station, crying with laughter.", cues: ["Sitúa la escena", "Qué salió mal, paso a paso", "Cómo acabó"], twist: "Tu amigo pregunta: «¿Y de quién fue la culpa?»" },
  ],
};

/** The joining phrases that make an answer sound C1, and the fillers: the natural ones, and the ones from the other language. */
export const LINKS: Record<Course, string[]> = {
  es: ["lo que pasa es que", "sin embargo", "dicho esto", "aun así", "por mucho que", "total, que", "por un lado", "de hecho", "sinceramente", "al final"],
  en: ["the thing is", "having said that", "even so", "however", "mind you", "on the one hand", "long story short", "in the end", "to be honest", "that said"],
};
export const FILLERS: Record<Course, { natural: string[]; leak: string[] }> = {
  es: { natural: ["bueno", "a ver", "es que", "pues", "o sea", "vamos", "digamos", "mira", "venga"], leak: ["um", "like", "you know", "i mean", "so yeah"] },
  en: { natural: ["well", "i mean", "you know", "kind of", "sort of", "actually", "basically"], leak: ["o sea", "bueno", "pues", "vale", "este"] },
};

const norm = (s: string) =>
  ` ${s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ' ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;
const count = (text: string, phrase: string) => {
  const t = norm(text);
  const p = norm(phrase);
  let n = 0;
  for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + 1)) n++;
  return n;
};

export type HotReport = {
  words: number;
  /** Too little heard to judge (18 Dec): under 15 words or 15 seconds. No speed, no best score. */
  lowSample: boolean;
  wpm: number;
  links: { phrase: string; used: boolean }[];
  natural: { phrase: string; n: number }[];
  leaks: { phrase: string; n: number }[];
  pace: "slow" | "steady" | "fluent";
};

/** What the learner said in their minute, measured: words, pace, joining phrases used, fillers. */
export function score(text: string, seconds: number, course: Course): HotReport {
  const words = norm(text).trim().split(" ").filter(Boolean).length;
  // A stop after a few seconds would give a silly speed: measure over at least 15 seconds.
  const wpm = Math.round((words / Math.max(15, seconds)) * 60);
  // Joining phrases come out before fillers are counted, so the «es que» in «lo que pasa es que» isn't a filler.
  let rest = norm(text);
  for (const l of LINKS[course]) rest = rest.split(norm(l)).join(" ");
  return {
    words,
    lowSample: words < 15 || seconds < 15,
    wpm,
    links: LINKS[course].map((phrase) => ({ phrase, used: count(text, phrase) > 0 })),
    natural: FILLERS[course].natural.map((phrase) => ({ phrase, n: count(rest, phrase) })).filter((x) => x.n > 0),
    leaks: FILLERS[course].leak.map((phrase) => ({ phrase, n: count(rest, phrase) })).filter((x) => x.n > 0),
    pace: wpm < 70 ? "slow" : wpm < 110 ? "steady" : "fluent",
  };
}

/** A rough guide for conversational speed, not a rule: most people talk somewhere in this band. */
export const PACE_BAND: [number, number] = [100, 150];

/** The one-line takeaway at the top of the debrief (18 Dec). */
export function takeaway(r: HotReport): "low" | "strong" | "links" | "airtime" | "leaks" {
  if (r.lowSample) return "low";
  const used = r.links.filter((l) => l.used).length;
  const leaks = r.leaks.reduce((a, l) => a + l.n, 0);
  if (leaks >= 3) return "leaks";
  if (r.pace === "slow") return "airtime";
  if (used < 2) return "links";
  return "strong";
}

/** The first sentence of the model answer: a stronger way to open. */
export function opener(model: string): string {
  // Whole sentences until there are at least eight words, so "Buenas tardes." isn't the whole opener.
  const parts = model.match(/[^.!?]+[.!?]+/g) ?? [model];
  let out = "";
  for (const p of parts) {
    out = `${out} ${p.trim()}`.trim();
    if (out.split(/\s+/).length >= 8) break;
  }
  return out;
}
