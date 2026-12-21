/**
 * Three C1–C2 "ear" labs (18 Dec, Gemini: fill Subtext, Mediate and Adapt with real modules). No microphone: these
 * train reading people and texts, so they're taps, with the model reply to hear and say.
 *
 *   Subtext radar: a polite line; pick what they really mean; the real meaning floats up over the line.
 *   Claim audit: two messages that disagree; sort each statement: both agree, only one side says it, nobody says.
 *   Dialect room: the same thing said three ways; match each to where it's from.
 */
import type { Course } from "./advlab";

/** 21 Dec: «note» says how to tell (tone, what comes next); «alt» is a second way to answer back. */
export type Radar = { id: string; scene: string; line: string; options: [string, string, string]; answer: 0 | 1 | 2; real: string; reply: string; note: string; alt: string };
export const RADARS: Record<Course, Radar[]> = {
  es: [
    { id: "veremos", scene: "You invite a friend to your party on Saturday.", line: "Ya veremos.", options: ["Probably not", "Definitely yes", "They're checking their diary"], answer: 0, real: "Probably not: a soft no.", reply: "Vale, sin presión. Si al final te viene bien, avísame.", note: "Said quickly, with no reason and a change of subject, it's a soft no. With a real reason («Ya veremos, depende de si trabajo»), it's an honest maybe. Don't push: leave the door open.", alt: "Sin problema. Y si no puedes, quedamos otro día, ¿vale?" },
    { id: "opcion", scene: "You suggest a plan for the team trip.", line: "Bueno, es una opción…", options: ["They love it", "They're not convinced", "They didn't understand"], answer: 1, real: "Not convinced: they'd rather do something else.", reply: "Ya veo que no te convence. ¿Qué propondrías tú?", note: "«Bueno…» plus «es una opción» and a pause is a polite way of saying no without saying it. The friendly move is to ask for their idea.", alt: "Vale, lo dejamos abierto. Si se te ocurre algo mejor, dímelo." },
    { id: "sabras", scene: "After a glass of wine, you say you'll drive home.", line: "Tú sabrás.", options: ["It's your call, fine", "I don't approve: think again", "I don't know"], answer: 1, real: "I don't approve: think again.", reply: "Tienes razón, mejor cojo un taxi.", note: "«Tú sabrás» hands the responsibility back to you: if it goes wrong, it's on you. It comes with a flat voice, sometimes a shrug. Take the hint.", alt: "Vale, vale, no conduzco. ¿Me pides un taxi?" },
    { id: "yolohago", scene: "You forgot a task you'd promised to do. A sigh, then:", line: "No te preocupes, ya lo hago yo.", options: ["Genuinely fine", "Annoyed you didn't do it", "Happy to help"], answer: 1, real: "Annoyed: you should have done it.", reply: "Perdona, se me pasó. Déjame que lo haga yo ahora mismo.", note: "The sigh gives it away. After a sigh, «ya lo hago yo» means «I'll do it, but I'm not happy». Say sorry and offer to do it.", alt: "Lo siento, tienes razón. Ahora mismo me pongo." },
    { id: "tanto", scene: "You complain about a small delay at work.", line: "Tampoco es para tanto.", options: ["You're overreacting", "It's very serious", "I completely agree"], answer: 0, real: "You're overreacting a bit.", reply: "Puede que tengas razón; lo que pasa es que me ha pillado en un mal día.", note: "A gentle «calm down». Agreeing a little calms things down better than arguing back.", alt: "Ya, lo sé, no es tan grave. Gracias por quitarle hierro." },
  ],
  en: [
    { id: "see", scene: "Invitas a una amiga a tu fiesta del sábado.", line: "We'll see.", options: ["Seguramente no", "Seguro que sí", "Está mirando la agenda"], answer: 0, real: "Seguramente no: un «no» suave.", reply: "No worries, no pressure. If it works out, just let me know.", note: "Dicho rápido, sin motivo y cambiando de tema, es un «no» suave. Si da una razón («We'll see, it depends on work»), puede ser un «quizás» de verdad. No insistas: deja la puerta abierta.", alt: "Sure, no pressure. And if not, let's do something another time." },
    { id: "option", scene: "Propones un plan para la salida del equipo.", line: "Well, that's one option, I suppose…", options: ["Le encanta", "No le convence", "No lo ha entendido"], answer: 1, real: "No le convence: prefiere otra cosa.", reply: "I can tell you're not keen. What would you suggest?", note: "«Well…» y «I suppose» con una pausa: es la forma educada de decir que no le gusta. Lo amable es preguntar su idea.", alt: "Fair enough, let's leave it open. If you think of something better, let me know." },
    { id: "upto", scene: "Tras una copa de vino, dices que vas a conducir.", line: "It's up to you.", options: ["Tú decides, está bien", "No lo apruebo: piénsalo", "No lo sé"], answer: 1, real: "No lo aprueba: piénsalo otra vez.", reply: "You're right, I'll get a taxi.", note: "Con la voz seca, «It's up to you» quiere decir «tú verás, yo no lo haría». Mejor hacer caso.", alt: "Okay, okay, I won't drive. Could you call me a taxi?" },
    { id: "illdo", scene: "Se te olvidó una tarea que habías prometido. Un suspiro y:", line: "Don't worry, I'll do it.", options: ["De verdad, no pasa nada", "Molesto porque no lo hiciste", "Encantado de ayudar"], answer: 1, real: "Molesto: tendrías que haberlo hecho tú.", reply: "Sorry, it slipped my mind. Let me do it right now.", note: "El suspiro lo dice todo: «I'll do it» tras un suspiro significa «lo hago, pero no me hace gracia». Pide perdón y ofrécete.", alt: "I'm really sorry, you're right. I'll sort it now." },
    { id: "world", scene: "Te quejas de un pequeño retraso en el trabajo.", line: "It's not the end of the world.", options: ["Exageras un poco", "Es muy grave", "Estoy totalmente de acuerdo"], answer: 0, real: "Exageras un poco.", reply: "Fair enough, you might be right. It's just been one of those days.", note: "Es una forma suave de decir «no exageres». Darle un poco la razón calma más que discutir.", alt: "Yeah, I know, I'm making a fuss. Thanks for putting it in perspective." },
  ],
};

export type Bucket = "both" | "one" | "none";
export type Audit = { id: string; title: string; a: { who: string; text: string }; b: { who: string; text: string }; items: { claim: string; bucket: Bucket; why: string }[]; summary: string };
export const AUDITS: Record<Course, Audit[]> = {
  es: [
    {
      id: "perro",
      title: "The dog in the flat",
      a: { who: "Landlord's email", text: "Le recuerdo que el contrato prohíbe las mascotas. Los vecinos dicen que se oye un perro todas las noches. Si no se resuelve, tomaré medidas." },
      b: { who: "Tenant's WhatsApp", text: "Hola, yo no tengo perro. Este fin de semana cuidé al perro de mi hermana, solo dos noches. Ya se lo ha llevado." },
      items: [
        { claim: "There was a dog in the flat at some point.", bucket: "both", why: "The neighbours heard one; the tenant had their sister's dog." },
        { claim: "The dog was there every night.", bucket: "one", why: "Only the landlord says so, passing on the neighbours." },
        { claim: "The dog has gone now.", bucket: "one", why: "Only the tenant says so." },
        { claim: "The contract bans pets.", bucket: "one", why: "The landlord says it; the tenant neither confirms nor denies." },
        { claim: "What «measures» the landlord would take.", bucket: "none", why: "Nobody says." },
      ],
      summary: "Los dos coinciden en que hubo un perro en el piso. El casero dice que se oye todas las noches; el inquilino, que fueron dos noches y que ya no está. Nadie aclara qué medidas tomaría el casero.",
    },
    {
      id: "retraso",
      title: "Who made the project late?",
      a: { who: "Manager's email", text: "El proyecto se ha retrasado porque el equipo de diseño entregó tarde." },
      b: { who: "Designer's voice note", text: "Entregamos el martes, como habíamos acordado. El problema es que el cliente cambió el encargo el lunes." },
      items: [
        { claim: "The project is behind schedule.", bucket: "both", why: "The manager says so, and the designer talks about «the problem»." },
        { claim: "Design delivered late.", bucket: "one", why: "Only the manager says so; the designer says they were on time." },
        { claim: "Delivery had been agreed for Tuesday.", bucket: "one", why: "Only the designer says so." },
        { claim: "The client changed the brief on Monday.", bucket: "one", why: "Only the designer says so." },
        { claim: "How long the change actually delayed things.", bucket: "none", why: "Nobody says." },
      ],
      summary: "Los dos coinciden en que hay un retraso. Para la jefa, fue culpa de diseño; para la diseñadora, entregaron el martes como estaba acordado y el cliente cambió el encargo el lunes. Nadie dice cuánto retrasó ese cambio.",
    },
  ],
  en: [
    {
      id: "dog",
      title: "El perro del piso",
      a: { who: "Email del casero", text: "Just a reminder that your tenancy agreement doesn't allow pets. The neighbours say they can hear a dog every night. If this isn't sorted, I'll take action." },
      b: { who: "WhatsApp del inquilino", text: "Hi, I don't have a dog. I looked after my sister's dog this weekend, just for two nights. She's taken him back now." },
      items: [
        { claim: "Hubo un perro en el piso en algún momento.", bucket: "both", why: "Los vecinos lo oyeron; el inquilino cuidó al perro de su hermana." },
        { claim: "El perro estuvo todas las noches.", bucket: "one", why: "Solo lo dice el casero, repitiendo a los vecinos." },
        { claim: "El perro ya no está.", bucket: "one", why: "Solo lo dice el inquilino." },
        { claim: "El contrato prohíbe las mascotas.", bucket: "one", why: "Lo dice el casero; el inquilino ni lo confirma ni lo niega." },
        { claim: "Qué medidas tomaría el casero.", bucket: "none", why: "Nadie lo dice." },
      ],
      summary: "They both agree there was a dog in the flat. The landlord says it's every night; the tenant says it was two nights and the dog's gone. Nobody says what action the landlord would take.",
    },
    {
      id: "late",
      title: "¿Quién retrasó el proyecto?",
      a: { who: "Email de la jefa", text: "The project's running late because the design team delivered late." },
      b: { who: "Audio de la diseñadora", text: "We delivered on Tuesday, as agreed. The problem is the client changed the brief on Monday." },
      items: [
        { claim: "El proyecto va con retraso.", bucket: "both", why: "Lo dice la jefa, y la diseñadora habla de «the problem»." },
        { claim: "Diseño entregó tarde.", bucket: "one", why: "Solo lo dice la jefa; la diseñadora dice que llegaron a tiempo." },
        { claim: "La entrega estaba acordada para el martes.", bucket: "one", why: "Solo lo dice la diseñadora." },
        { claim: "El cliente cambió el encargo el lunes.", bucket: "one", why: "Solo lo dice la diseñadora." },
        { claim: "Cuánto retrasó ese cambio en realidad.", bucket: "none", why: "Nadie lo dice." },
      ],
      summary: "They both agree the project's late. The manager blames design; the designer says they delivered on Tuesday as agreed and the client changed the brief on Monday. Nobody says how much the change actually delayed things.",
    },
  ],
};

export type Place = { id: string; label: string; flavour: "spain" | "neutral" | "rioplatense" };
export type Dialect = { id: string; means: string; lines: { place: string; text: string }[]; note: string };
export const PLACES: Record<Course, Place[]> = {
  es: [
    { id: "es", label: "🇪🇸 Madrid", flavour: "spain" },
    { id: "mx", label: "🇲🇽 Mexico City", flavour: "neutral" },
    { id: "ar", label: "🇦🇷 Buenos Aires", flavour: "rioplatense" },
  ],
  en: [
    { id: "uk", label: "🇬🇧 London", flavour: "neutral" },
    { id: "us", label: "🇺🇸 New York", flavour: "neutral" },
    { id: "ie", label: "🇮🇪 Dublin", flavour: "neutral" },
  ],
};
export const DIALECTS: Record<Course, Dialect[]> = {
  es: [
    { id: "coche", means: "Are you taking the car or the underground?", lines: [{ place: "es", text: "¿Vosotros cogéis el coche o vais en metro?" }, { place: "mx", text: "¿Ustedes van a agarrar el carro o se van en metro?" }, { place: "ar", text: "¿Ustedes se toman el auto o van en subte?" }], note: "Vosotros is only Spain. Coche (Spain), carro (Mexico), auto (Argentina). In Buenos Aires the underground is el subte." },
    { id: "movil", means: "Have you got your phone?", lines: [{ place: "es", text: "¿Tienes el móvil?" }, { place: "mx", text: "¿Traes tu celular?" }, { place: "ar", text: "¿Tenés el celu?" }], note: "Móvil in Spain, celular across Latin America. Tenés is the vos form used in Argentina." },
    { id: "vamos", means: "OK, let's go.", lines: [{ place: "es", text: "Vale, vamos." }, { place: "mx", text: "Órale, vámonos." }, { place: "ar", text: "Dale, vamos." }], note: "Vale is Spain's OK; órale is very Mexican; dale is everywhere in Argentina." },
    { id: "piso", means: "The flat is really nice.", lines: [{ place: "es", text: "El piso está muy bien." }, { place: "mx", text: "El departamento está padrísimo." }, { place: "ar", text: "El departamento está re lindo." }], note: "Piso (Spain), departamento (Americas). Padrísimo is Mexican for great; re means really in Argentina." },
  ],
  en: [
    { id: "lift", means: "¿Subimos al piso en ascensor?", lines: [{ place: "uk", text: "Shall we take the lift up to the flat?" }, { place: "us", text: "Should we take the elevator up to the apartment?" }, { place: "ie", text: "Will we take the lift up to the flat?" }], note: "Lift y flat son británicos e irlandeses; elevator y apartment, americanos. «Will we…?» para proponer algo es muy irlandés." },
    { id: "press", means: "Guárdalo en el armario.", lines: [{ place: "uk", text: "Pop it in the cupboard." }, { place: "us", text: "Put it in the closet." }, { place: "ie", text: "Put it in the press." }], note: "En Irlanda, «the press» es el armario de la cocina. «Pop it in» es muy británico." },
    { id: "fine", means: "Tranquilo, no pasa nada.", lines: [{ place: "uk", text: "No worries, it's fine." }, { place: "us", text: "No problem, it's all good." }, { place: "ie", text: "Sure, it's grand." }], note: "«Grand» en Irlanda significa «bien, sin problema». «It's all good» suena muy americano." },
    { id: "great", means: "Nos lo pasamos genial.", lines: [{ place: "uk", text: "It was brilliant." }, { place: "us", text: "It was awesome." }, { place: "ie", text: "It was great craic." }], note: "Brilliant es el «genial» británico; awesome, el americano; «craic» (se dice «crac») es la diversión irlandesa." },
  ],
};

/** A fixed shuffle so the lines never sit in the same order as the places (server and phone agree). */
export function order<T>(xs: T[], seed: number): T[] {
  const rot = (seed % (xs.length - 1)) + 1;
  return xs.map((_, i) => xs[(i + rot) % xs.length]!);
}
