/**
 * Latin American Spanish pilot (30 Dec, the third 30 #30): three short lessons in Mexican Spanish for English speakers,
 * beside the main Spain Spanish course. Machine-drafted: noindex and marked as a pilot until a native speaker from
 * Mexico has checked every line.
 */
export const LATAM_LESSONS: { title: string; lines: [es: string, en: string][] }[] = [
  { title: "Lesson 1 · Hello", lines: [["¡Hola! ¿Cómo estás?", "Hi! How are you?"], ["Muy bien, gracias. ¿Y tú?", "Very well, thanks. And you?"], ["Me llamo Ana.", "My name's Ana."], ["Mucho gusto.", "Nice to meet you."], ["¿De dónde eres?", "Where are you from?"], ["Soy de Inglaterra.", "I'm from England."]] },
  { title: "Lesson 2 · At the café", lines: [["¿Me da un café, por favor?", "Could I have a coffee, please?"], ["Para llevar, por favor.", "To take away, please."], ["¿Cuánto es?", "How much is it?"], ["¿Puedo pagar con tarjeta?", "Can I pay by card?"], ["¿Me lo repite, por favor?", "Could you say that again, please?"], ["Gracias, ¡que le vaya bien!", "Thanks, have a good day!"]] },
  { title: "Lesson 3 · Getting around", lines: [["Disculpe, ¿dónde está la estación?", "Excuse me, where's the station?"], ["¿Está lejos?", "Is it far?"], ["Siga derecho.", "Go straight on."], ["Dé vuelta a la izquierda.", "Turn left."], ["¿Qué camión va al centro?", "Which bus goes to the centre?"], ["Muchas gracias.", "Thanks a lot."]] },
];

/** What changes from Spain Spanish: plain facts about common usage, not rules for everyone. */
export const LATAM_DIFF: { spain: string; latam: string; note: string }[] = [
  { spain: "vosotros", latam: "ustedes", note: "Latin America uses «ustedes» for 'you all', friends included." },
  { spain: "the «th» in «gracias»", latam: "an «s» sound", note: "«c» before e/i and «z» sound like s (seseo)." },
  { spain: "el móvil", latam: "el celular", note: "Your phone." },
  { spain: "el coche", latam: "el carro / el auto", note: "Your car; it varies by country." },
  { spain: "el zumo", latam: "el jugo", note: "Juice." },
  { spain: "el autobús", latam: "el camión (Mexico)", note: "In Mexico a city bus is often «camión»." },
  { spain: "vale", latam: "está bien / sale (Mexico)", note: "For 'OK'." },
];
