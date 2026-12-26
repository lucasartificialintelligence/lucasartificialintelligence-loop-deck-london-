/**
 * Life in Spain packs (26 Dec, #27): the Spanish counterparts of the English course's London Life packs. Renting a
 * flat, the health centre, a job interview and the town hall. What to say in each moment, in the usual lesson shape:
 * the Guide sets the scene in English, you say it in Spanish, you hear it said properly. These teach the language for
 * the situation; they don't explain rules or procedures, which differ from place to place and change.
 */
import type { EsLesson, EsSegment } from "@/lib/spanish";

const g = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "en", text });
const es = (id: string, text: string): EsSegment => ({ id, kind: "say", lang: "es", text });
const p = (id: string, cue: string, answers: string[], tip?: string): EsSegment => ({ id, kind: "prompt", cue, answers, think: 5, ...(tip ? { tip } : {}) });

export const ES_LIFE_PISO: EsLesson = {
  id: "eslife1",
  module: 0,
  title: "Life in Spain: renting a flat",
  goal: "Ask about a flat, arrange a viewing, ask what's included and say what you need.",
  minutes: 12,
  tags: ["life"],
  segments: [
    g("s01", "You've seen a flat online and you're calling the owner. First scene: the phone call."),
    es("s02", "¿Sí? ¿Dígame?"),
    p("p01", "Hello, I'm calling about the flat on the website.", ["Hola, llamo por el piso de la web", "Hola, llamo por el piso del anuncio", "Hola, le llamo por el piso de la web"], "Llamo por: I'm calling about. Short and natural."),
    p("p02", "Is it still available?", ["¿Todavía está disponible?", "¿Sigue disponible?", "¿Está disponible todavía?"]),
    p("p03", "Could I see it this week?", ["¿Podría verlo esta semana?", "¿Puedo verlo esta semana?"], "Podría is softer: could I."),
    es("s03", "Sí, claro. ¿Le viene bien el jueves a las seis?"),
    p("p04", "Thursday at six is fine.", ["El jueves a las seis me viene bien", "El jueves a las seis está bien", "Me viene bien el jueves a las seis"]),
    g("s04", "Second scene: the viewing. Ask the questions that matter before you sign anything."),
    p("p05", "How much is the rent a month?", ["¿Cuánto es el alquiler al mes?", "¿Cuánto cuesta el alquiler al mes?"]),
    p("p06", "Are the bills included?", ["¿Los gastos están incluidos?", "¿Están incluidos los gastos?", "¿Incluye los gastos?"], "Bills are gastos: water, light, gas."),
    p("p07", "How much is the deposit?", ["¿Cuánto es la fianza?", "¿De cuánto es la fianza?"]),
    p("p08", "Is it furnished?", ["¿Está amueblado?", "¿Está amueblado el piso?"]),
    p("p09", "I'd like to stay for a year.", ["Me gustaría quedarme un año", "Quiero quedarme un año", "Me quedaría un año"]),
    g("s05", "Last scene: something's wrong in the flat. Call the owner."),
    p("p10", "The boiler isn't working and there's no hot water.", ["La caldera no funciona y no hay agua caliente", "No funciona la caldera y no hay agua caliente"]),
    p("p11", "When can someone come and fix it?", ["¿Cuándo puede venir alguien a arreglarlo?", "¿Cuándo pueden venir a arreglarlo?"]),
    g("s06", "That's the flat. Say one out loud today: ¿Los gastos están incluidos?"),
  ],
};

export const ES_LIFE_SALUD: EsLesson = {
  id: "eslife2",
  module: 0,
  title: "Life in Spain: the health centre",
  goal: "Ask for an appointment, explain what's wrong and understand the advice.",
  minutes: 12,
  tags: ["life"],
  segments: [
    g("s01", "You need to see a doctor. First scene: the front desk of the health centre."),
    es("s02", "Buenos días. ¿En qué le puedo ayudar?"),
    p("p01", "Good morning. I'd like an appointment with the doctor.", ["Buenos días, quería una cita con el médico", "Buenos días, quería pedir cita con el médico", "Buenos días, quería cita con el médico"], "Quería: the soft way to ask for something."),
    p("p02", "I'm new here. What do I need?", ["Soy nuevo aquí, ¿qué necesito?", "Soy nueva aquí, ¿qué necesito?", "Acabo de llegar, ¿qué necesito?"], "A woman says nueva."),
    es("s03", "¿Tiene la tarjeta sanitaria?"),
    p("p03", "Not yet. Can you tell me how to get it?", ["Todavía no. ¿Me puede decir cómo conseguirla?", "Todavía no, ¿me dice cómo conseguirla?", "Aún no. ¿Me puede decir cómo se consigue?"]),
    p("p04", "Is there anything today?", ["¿Hay algo para hoy?", "¿Hay cita para hoy?"]),
    g("s04", "Second scene: with the doctor. Say what's wrong and for how long."),
    p("p05", "I've had a sore throat for four days.", ["Me duele la garganta desde hace cuatro días", "Tengo dolor de garganta desde hace cuatro días"], "For how long: desde hace."),
    p("p06", "I've got a temperature at night.", ["Tengo fiebre por la noche", "Por la noche tengo fiebre"]),
    p("p07", "I'm allergic to penicillin.", ["Soy alérgico a la penicilina", "Soy alérgica a la penicilina"], "Allergic is what you are: soy alérgico, or alérgica."),
    es("s05", "Tome esto con la comida y beba mucha agua. Si no mejora, vuelva."),
    p("p08", "With food? Could you write it down for me?", ["¿Con la comida? ¿Me lo puede escribir?", "¿Con la comida? ¿Me lo escribe, por favor?"]),
    p("p09", "And if it doesn't get better, I come back?", ["¿Y si no mejora, vuelvo?", "Y si no mejora, ¿vuelvo?"]),
    g("s06", "That's the health centre. Say one out loud today: Me duele la garganta desde hace cuatro días."),
  ],
};

export const ES_LIFE_TRABAJO: EsLesson = {
  id: "eslife3",
  module: 0,
  title: "Life in Spain: a job interview",
  goal: "Introduce yourself, talk about your experience and ask your own questions.",
  minutes: 14,
  tags: ["life"],
  segments: [
    g("s01", "A job interview in Spanish. Keep your answers short, clear and true. First, introduce yourself."),
    es("s02", "Buenos días. Siéntese, por favor. Cuénteme un poco sobre usted."),
    p("p01", "I'm from Manchester and I've lived in Spain for two years.", ["Soy de Mánchester y llevo dos años viviendo en España", "Soy de Mánchester y vivo en España desde hace dos años"], "Llevo dos años viviendo: I've been living for two years."),
    p("p02", "I've worked in customer service for five years.", ["Llevo cinco años trabajando en atención al cliente", "He trabajado cinco años en atención al cliente"]),
    es("s03", "¿Por qué quiere trabajar con nosotros?"),
    p("p03", "Because I like working with people, and your company has a good name.", ["Porque me gusta trabajar con gente y su empresa tiene buena fama", "Porque me gusta trabajar con personas y su empresa tiene buena fama"]),
    es("s04", "¿Cuál es su mayor punto fuerte?"),
    p("p04", "I'm organised and I learn fast.", ["Soy organizado y aprendo rápido", "Soy organizada y aprendo rápido"], "A woman says organizada."),
    p("p05", "Sorry, could you repeat the question?", ["Perdone, ¿puede repetir la pregunta?", "Perdone, ¿me puede repetir la pregunta?"], "Always fine to ask. It buys you time too."),
    g("s05", "Now your turn to ask. It shows you're serious."),
    p("p06", "What would a normal day be like?", ["¿Cómo sería un día normal?", "¿Cómo es un día normal?"]),
    p("p07", "Is it full-time or part-time?", ["¿Es a jornada completa o a media jornada?", "¿Es jornada completa o media jornada?"]),
    p("p08", "When will I hear from you?", ["¿Cuándo sabré algo?", "¿Cuándo me dirán algo?"]),
    p("p09", "Thank you very much for your time.", ["Muchas gracias por su tiempo"]),
    g("s06", "That's the interview. Say one out loud today: Llevo dos años viviendo en España."),
  ],
};

export const ES_LIFE_AYUNTAMIENTO: EsLesson = {
  id: "eslife4",
  module: 0,
  title: "Life in Spain: the town hall",
  goal: "Ask for an appointment, say what you've come for, and ask about the papers you need.",
  minutes: 12,
  tags: ["life"],
  segments: [
    g("s01", "Paperwork in Spanish. You're at the town hall. First scene: the information desk."),
    es("s02", "Buenos días. ¿Tiene cita?"),
    p("p01", "No, I haven't got an appointment. How do I get one?", ["No, no tengo cita. ¿Cómo la pido?", "No tengo cita, ¿cómo la puedo pedir?", "No, no tengo cita. ¿Cómo se pide?"]),
    p("p02", "I've come to register my address.", ["Vengo a empadronarme", "Vengo a registrar mi dirección"], "Empadronarse is to register where you live."),
    p("p03", "Which papers do I need?", ["¿Qué papeles necesito?", "¿Qué documentos necesito?"]),
    es("s03", "El pasaporte y el contrato de alquiler."),
    p("p04", "The passport and the rental contract. Is a copy OK?", ["El pasaporte y el contrato de alquiler. ¿Vale una copia?", "El pasaporte y el contrato. ¿Sirve una copia?"]),
    g("s04", "Second scene: at the window. Something isn't quite right."),
    p("p05", "Sorry, I don't understand. Could you say it more slowly?", ["Perdone, no entiendo. ¿Puede hablar más despacio?", "Perdone, no lo entiendo. ¿Lo puede decir más despacio?"]),
    p("p06", "Could you write down the name of the form?", ["¿Me puede escribir el nombre del formulario?", "¿Me escribe el nombre del impreso?"]),
    p("p07", "Do I have to come back, or can I do it online?", ["¿Tengo que volver o lo puedo hacer por internet?", "¿Tengo que volver o se puede hacer por internet?"]),
    p("p08", "How long does it take?", ["¿Cuánto tarda?", "¿Cuánto tiempo tarda?"]),
    p("p09", "Thank you, you've been very kind.", ["Gracias, ha sido muy amable", "Muchas gracias, es usted muy amable"]),
    g("s05", "That's the town hall. Say one out loud today: ¿Qué papeles necesito?"),
  ],
};

export const ES_LIFE: EsLesson[] = [ES_LIFE_PISO, ES_LIFE_SALUD, ES_LIFE_TRABAJO, ES_LIFE_AYUNTAMIENTO];
