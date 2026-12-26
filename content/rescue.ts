import type { Lesson } from "@/lib/types";

/**
 * Rescate rápido: two to three minutes, one tap, for when you're about to walk through the door. Three phrases built
 * up gently, brick by brick, then two fast London replies to answer, so you walk in calm.
 */
const rescue = (id: string, title: string, titleEs: string, goalEs: string, segments: Lesson["segments"]): Lesson => ({ id, module: 0, track: "rescue", title, titleEs, goalEs, minutes: 3, segments });

export const RESCUE_GP = rescue("rescue-gp", "At the GP or pharmacy", "En el médico o la farmacia", "Pedir cita, decir qué te pasa y desde cuándo, y entender lo que te preguntan en recepción.", [
  { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Rescate rápido: el médico. Tres frases y dos respuestas, y entras tranquilo." },
  { id: "p01", kind: "prompt", es: "Me gustaría pedir una cita.", answers: [{ text: "I'd like to make an appointment" }, { text: "Could I make an appointment please" }], think: 3.5, tags: ["polite", "linking"], grow: [{ es: "Me gustaría pedir una cita para hoy, si es posible.", answers: [{ text: "I'd like to make an appointment for today if possible" }] }] },
  { id: "p02", kind: "prompt", es: "Me duele la garganta desde hace tres días.", answers: [{ text: "I've had a sore throat for three days" }], think: 4.5, tags: ["tense", "th"] },
  { id: "p03", kind: "prompt", es: "¿Es algo grave?", answers: [{ text: "Is it serious" }, { text: "Is it anything serious" }], think: 2.5, tags: ["linking"], tune: "rise" },
  { id: "st01", kind: "street", line: "Morning. What's your date of birth?", hintEs: "Te pide tu fecha de nacimiento. Dila: día, mes y año.", answers: [{ text: "The fifth of March nineteen ninety" }, { text: "Fifth of March 1990" }], keys: [["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]], good: "Lovely, thanks. Take a seat, the doctor will call you.", retry: "Sorry, what's your date of birth?", think: 5, tags: ["th"] },
  { id: "st02", kind: "street", line: "And what seems to be the problem?", hintEs: "¿Qué le pasa? Di que te duele la garganta desde hace tres días.", answers: [{ text: "I've had a sore throat for three days" }, { text: "I've got a sore throat since Monday" }], keys: [["throat", "head", "cough", "pain", "temperature", "sore"]], good: "Okay. The doctor will have a look.", retry: "Sorry, what's wrong?", think: 4.5, tags: ["tense"] },
]);

export const RESCUE_FLAT = rescue("rescue-flat", "Flat viewing", "Ver un piso", "Lo que tienes que preguntar en una visita: facturas, depósito y cuándo puedes entrar.", [
  { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Rescate rápido: vas a ver un piso. Tres preguntas que no se te pueden olvidar." },
  { id: "p01", kind: "prompt", es: "¿Las facturas están incluidas?", answers: [{ text: "Are bills included" }, { text: "Are the bills included" }], think: 3, tags: ["final-s", "linking"], tune: "rise", grow: [{ es: "¿Las facturas están incluidas en el alquiler?", answers: [{ text: "Are bills included in the rent" }] }] },
  { id: "p02", kind: "prompt", es: "¿Cuánto es el depósito?", answers: [{ text: "How much is the deposit" }], think: 3, tags: ["linking"] },
  { id: "p03", kind: "prompt", es: "¿Cuándo podría entrar?", answers: [{ text: "When could I move in" }, { text: "When can I move in" }], think: 3, tags: ["polite"] },
  { id: "st01", kind: "street", line: "So, what do you reckon? Any questions?", hintEs: "Te pregunta qué te parece. Pregunta si las facturas están incluidas.", answers: [{ text: "It's nice are bills included" }, { text: "Are the bills included" }], keys: [["bills"]], good: "Bills are separate, about ninety a month.", retry: "Anything you want to know?", think: 4, tags: ["final-s"] },
  { id: "st02", kind: "street", line: "Anything else you'd like to know?", hintEs: "Pregunta cuándo podrías entrar.", answers: [{ text: "When could I move in" }, { text: "When can I move in" }], keys: [["move", "when"]], good: "From the first of next month, if you want it.", retry: "Sorry, what was that?", think: 3.5, tags: ["polite"] },
]);

export const RESCUE_JOB = rescue("rescue-job", "Trial shift or interview", "Prueba de trabajo o entrevista", "Presentarte, ganar tiempo si no sabes qué decir y preguntar cuándo te dirán algo.", [
  { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Rescate rápido: entrevista o turno de prueba. Respira. Tres frases, dos respuestas." },
  { id: "p01", kind: "prompt", es: "Encantado, soy Lucía. Vengo para la prueba.", answers: [{ text: "Nice to meet you I'm Lucia I'm here for the trial shift" }, { text: "Hi I'm Lucia I'm here for the trial" }], think: 4.5, tags: ["linking"] },
  { id: "p02", kind: "prompt", es: "Déjame pensar… tengo experiencia en atención al cliente.", answers: [{ text: "Let me think I've got experience in customer service" }, { text: "Let me think I have experience in customer service" }], think: 5, tags: ["th", "tense"] },
  { id: "p03", kind: "prompt", es: "¿Cuándo sabré algo?", answers: [{ text: "When will I hear back" }, { text: "When will I know" }], think: 3, tags: ["polite"], tune: "fall" },
  { id: "st01", kind: "street", line: "So, tell me a bit about yourself.", hintEs: "Habla un poco de ti: de dónde eres y qué has hecho.", answers: [{ text: "I'm from Colombia and I've worked in cafés for two years" }, { text: "I'm from Argentina I've worked in a restaurant" }], keys: [["from", "worked", "work", "experience"]], good: "Great. And why do you want to work here?", retry: "Sorry, could you tell me a bit about yourself?", think: 6, tags: ["tense"] },
  { id: "st02", kind: "street", line: "And why do you want to work here?", hintEs: "¿Por qué quieres trabajar aquí? Gana tiempo y contesta.", answers: [{ text: "The thing is I love working with people" }, { text: "Let me think I like the atmosphere and the team" }], keys: [["love", "like", "people", "team", "coffee", "learn", "because"]], good: "Lovely. We'll be in touch by Friday.", retry: "What made you apply here?", think: 6, tags: ["th"] },
]);

export const RESCUE_PUB = rescue("rescue-pub", "Rounds and pub banter", "Rondas y charla de pub", "Pedir una ronda, aceptar una invitación y despedirte sin quedar mal.", [
  { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Rescate rápido: el pub. Las rondas tienen sus reglas. Tres frases, dos respuestas." },
  { id: "p01", kind: "prompt", es: "Esta ronda la pago yo. ¿Qué tomas?", answers: [{ text: "It's my round what are you having" }, { text: "This one's on me what are you having" }], think: 4, tags: ["linking", "glottal-t"] },
  { id: "p02", kind: "prompt", es: "Venga, va. Un refresco, por favor.", answers: [{ text: "Go on then a soft drink please" }, { text: "Go on then a lemonade please" }], think: 3.5, tags: ["polite"] },
  { id: "p03", kind: "prompt", es: "Me tengo que ir, pero ha sido genial.", answers: [{ text: "I've got to go but it's been great" }, { text: "I've gotta head off but it's been great", street: true }], think: 4, tags: ["glottal-t", "tense"] },
  { id: "st01", kind: "street", line: "Fancy another one? It's my round.", hintEs: "Te ofrece otra. Acepta.", answers: [{ text: "Go on then cheers" }, { text: "Yeah go on please" }], keys: [["go on", "yes", "yeah", "please", "cheers"]], good: "Same again?", retry: "Another drink?", think: 3, tags: ["polite"] },
  { id: "st02", kind: "street", line: "You off already?", hintEs: "¿Ya te vas? Di que sí, que tienes que irte, y que lo has pasado genial.", answers: [{ text: "Yeah I've got to go but it's been great" }, { text: "Sorry I've gotta head off it's been great" }], keys: [["go", "off", "head", "leave"]], good: "Fair enough. Get home safe!", retry: "Are you heading home?", think: 4, tags: ["glottal-t"] },
]);

export const RESCUES: Lesson[] = [RESCUE_GP, RESCUE_FLAT, RESCUE_JOB, RESCUE_PUB];
