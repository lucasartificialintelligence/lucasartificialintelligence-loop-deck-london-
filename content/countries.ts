/**
 * Spanish around the world (31 Dec): six country packs beside the Spain Spanish course. Mexico, Colombia, the Dominican
 * Republic, Peru, Costa Rica and Argentina. Each pack teaches what differs: the accent, how people say "you",
 * everyday words, three short lessons and two real-life scenes. Machine-drafted from well-known features of each
 * variety; every pack is a pilot, noindex, until a speaker from that country has checked it. Usage varies by region
 * and by person inside every country: these are common patterns, not rules.
 */
import type { Country } from "@/lib/audio";
import { NEW_PACKS } from "@/content/countries-new";

export type Pack = {
  id: Country;
  flag: string;
  name: string;
  /** The name inside a sentence: "the Dominican Republic". */
  inName?: string;
  /** For a region inside a country: the nearest voice a phone can have, said plainly. */
  voiceNote?: string;
  nameEs: string;
  voiceTag: string;
  intro: string;
  accent: { feature: string; example: string; sounds: string }[];
  you: string;
  words: { word: string; means: string; spain: string; line: string }[];
  lessons: { title: string; lines: [es: string, en: string][] }[];
  scenes: { title: string; steps: { them: string; you: string; hint: string }[] }[];
};

const L = (title: string, lines: [string, string][]) => ({ title, lines });

const FIRST: Pack[] = [
  {
    id: "mx",
    flag: "🇲🇽",
    name: "Mexico",
    nameEs: "México",
    voiceTag: "es-MX",
    intro: "Mexican Spanish is the variety most Spanish speakers in the world hear in films, TV and dubbing. Clear vowels, steady rhythm, and lots of very polite little words.",
    accent: [
      { feature: "c/z sound like s", example: "gracias, cerveza", sounds: "«grasias», «servesa»" },
      { feature: "Clear, full consonants", example: "pescado, todos", sounds: "the s and d stay strong" },
      { feature: "x in some names sounds like j", example: "México, Oaxaca", sounds: "«Méjico», «Oajaca»" },
    ],
    you: "Tú with friends, usted with older people and strangers. For 'you all', always ustedes, never vosotros.",
    words: [
      { word: "el carro", means: "car", spain: "el coche", line: "Vamos en carro." },
      { word: "el celular", means: "mobile phone", spain: "el móvil", line: "Se me olvidó el celular." },
      { word: "el camión", means: "city bus", spain: "el autobús", line: "¿Este camión va al centro?" },
      { word: "ahorita", means: "in a moment (or now; it depends!)", spain: "ahora mismo / luego", line: "Ahorita vengo." },
      { word: "padre / chido", means: "great, cool", spain: "guay", line: "¡Qué padre!" },
      { word: "la chamba", means: "work, a job", spain: "el curro", line: "Tengo mucha chamba." },
      { word: "¿Qué onda?", means: "What's up?", spain: "¿Qué pasa?", line: "¿Qué onda, cómo estás?" },
      { word: "¿Mande?", means: "Sorry? Pardon? (polite)", spain: "¿Perdona?", line: "¿Mande? No le escuché." },
    ],
    lessons: [
      L("Hello", [["¡Hola! ¿Cómo estás?", "Hi! How are you?"], ["Muy bien, gracias. ¿Y tú?", "Very well, thanks. And you?"], ["Mucho gusto.", "Nice to meet you."], ["¿Mande?", "Sorry? (polite)"], ["¿Qué onda?", "What's up?"], ["¡Qué padre!", "How cool!"]]),
      L("Out and about", [["¿Este camión va al centro?", "Does this bus go to the centre?"], ["¿Me da un agua, por favor?", "Could I have a water, please?"], ["¿Cuánto es?", "How much is it?"], ["Se me olvidó el celular.", "I forgot my phone."], ["¿Dónde está el baño?", "Where's the toilet?"], ["Ahorita vengo.", "I'll be back in a moment."]]),
      L("Making plans", [["¿Qué van a hacer ustedes el sábado?", "What are you all doing on Saturday?"], ["¿Vamos por unos tacos?", "Shall we go for some tacos?"], ["Sale, nos vemos a las ocho.", "OK, see you at eight."], ["Tengo mucha chamba.", "I've got loads of work."], ["Ahí nos vemos.", "See you there."], ["¡Que te vaya bien!", "Take care!"]]),
    ],
    scenes: [
      { title: "At a café", steps: [{ them: "Buenas, ¿qué le sirvo?", you: "Un café de olla, por favor.", hint: "Order a café de olla." }, { them: "¿Algo de comer?", you: "Sí, una concha, por favor.", hint: "Ask for a concha (sweet bread)." }, { them: "Son cuarenta y cinco pesos.", you: "Aquí tiene. Gracias.", hint: "Pay and thank them." }, { them: "A usted. ¡Que le vaya bien!", you: "Igualmente.", hint: "Say 'you too'." }] },
      { title: "A taxi", steps: [{ them: "Buenas tardes, ¿a dónde lo llevo?", you: "Al centro, por favor.", hint: "Say: to the centre." }, { them: "¿Por dónde quiere que me vaya?", you: "Por donde usted quiera.", hint: "Say: whichever way you like." }, { them: "Ya llegamos.", you: "¿Cuánto le debo?", hint: "Ask how much you owe." }, { them: "Ciento veinte.", you: "Aquí tiene. Gracias.", hint: "Pay and thank them." }] },
    ],
  },
  {
    id: "co",
    flag: "🇨🇴",
    name: "Colombia",
    nameEs: "Colombia",
    voiceTag: "es-CO",
    intro: "Colombian Spanish, especially from Bogotá, is often praised for being clear and well paced. It's very polite: you'll hear usted everywhere.",
    accent: [
      { feature: "c/z sound like s", example: "gracias, plaza", sounds: "«grasias», «plasa»" },
      { feature: "Clear, unhurried in Bogotá", example: "¿cómo está?", sounds: "every syllable said" },
      { feature: "On the Caribbean coast, the s softens", example: "¿cómo estás?", sounds: "closer to «¿cómo etá?»" },
    ],
    you: "Usted is used a lot, even between friends, partners and with children in some regions. In Medellín and the Paisa region you'll also hear vos.",
    words: [
      { word: "chévere / bacano", means: "great, cool", spain: "guay", line: "¡Qué chévere!" },
      { word: "parce / parcero", means: "mate", spain: "tío", line: "¿Qué más, parce?" },
      { word: "un tinto", means: "a small black coffee", spain: "un café solo", line: "Me regala un tinto, por favor." },
      { word: "¿Qué más?", means: "How's it going?", spain: "¿Qué tal?", line: "¡Hola! ¿Qué más?" },
      { word: "la plata", means: "money", spain: "el dinero", line: "No tengo plata." },
      { word: "el carro", means: "car", spain: "el coche", line: "Vamos en el carro." },
      { word: "el celular", means: "mobile phone", spain: "el móvil", line: "Le escribo al celular." },
      { word: "¿Me regala…?", means: "Could I have…? (polite, not 'give me for free')", spain: "¿Me pone…?", line: "¿Me regala una empanada?" },
    ],
    lessons: [
      L("Hello", [["¡Buenos días! ¿Cómo está?", "Good morning! How are you?"], ["Bien, gracias, ¿y usted?", "Fine, thanks, and you?"], ["¿Qué más?", "How's it going?"], ["Mucho gusto.", "Nice to meet you."], ["¡Qué chévere!", "How great!"], ["Con mucho gusto.", "You're welcome."]]),
      L("Out and about", [["¿Me regala un tinto, por favor?", "Could I have a black coffee, please?"], ["¿Cuánto vale?", "How much is it?"], ["¿Dónde queda el museo?", "Where's the museum?"], ["Le escribo al celular.", "I'll message your phone."], ["No tengo plata.", "I haven't got any money."], ["¿Me regala una empanada?", "Could I have an empanada?"]]),
      L("Making plans", [["¿Qué va a hacer el fin de semana?", "What are you doing at the weekend?"], ["¿Vamos a tomar algo?", "Shall we go for a drink?"], ["Listo, nos vemos a las siete.", "Done, see you at seven."], ["¿Qué más, parce? ¿Todo bien?", "How's it going, mate? All good?"], ["Fue muy bacano.", "It was really cool."], ["Que esté muy bien.", "Take care."]]),
    ],
    scenes: [
      { title: "At a café", steps: [{ them: "Buenas, ¿qué le provoca?", you: "¿Me regala un tinto, por favor?", hint: "Ask for a black coffee (tinto)." }, { them: "¿Algo más?", you: "Sí, un buñuelo.", hint: "Ask for a buñuelo." }, { them: "Son cuatro mil pesos.", you: "Listo, aquí tiene.", hint: "Say 'done' and pay." }, { them: "Con mucho gusto.", you: "Gracias, que esté bien.", hint: "Thank them and say take care." }] },
      { title: "A taxi", steps: [{ them: "Buenas, ¿para dónde va?", you: "Para el centro, por favor.", hint: "Say: to the centre." }, { them: "¿Por la séptima o por la autopista?", you: "Por donde haya menos tráfico.", hint: "Say: whichever has less traffic." }, { them: "Listo, llegamos.", you: "¿Cuánto es?", hint: "Ask how much." }, { them: "Quince mil.", you: "Aquí tiene. Muchas gracias.", hint: "Pay and thank them." }] },
    ],
  },
  {
    id: "paisa",
    flag: "🇨🇴",
    name: "Colombia: Medellín (Paisa)",
    nameEs: "Colombia: Medellín (paisa)",
    inName: "Medellín (Paisa Spanish)",
    voiceTag: "es-CO",
    voiceNote: "No phone offers a Paisa voice, only general Colombian ones at best. You'll hear the nearest Colombian voice the device has: listen to it for the words and rhythm, and use the accent notes for what makes Medellín sound like Medellín.",
    intro: "Paisa Spanish is spoken in Medellín and the coffee region (Antioquia, Caldas, Risaralda, Quindío). It's famous for its warmth, its sing-song tune, vos, and «pues» at the end of everything.",
    accent: [
      { feature: "The s is often said with the tip of the tongue raised", example: "sí, señor", sounds: "many hear it as closer to Spain's s than to other Latin American accents" },
      { feature: "A sing-song tune that stretches the end of a phrase", example: "¡Ave María, pues!", sounds: "rising, then a long fall" },
      { feature: "«Pues» softened at the end of a sentence", example: "¿Qué más, pues?", sounds: "often «¿Qué más, pue?»" },
    ],
    you: "Vos with friends and family, with its own verb forms: vos sos, vos tenés, vos querés, ¿cómo te llamás? Usted is also very common, even inside families and between couples. Tú is heard much less than in Bogotá.",
    words: [
      { word: "parce / parcero", means: "mate", spain: "tío", line: "¿Qué más, parce?" },
      { word: "¡Ave María!", means: "Wow! / Good grief!", spain: "¡Madre mía!", line: "¡Ave María, qué calor!" },
      { word: "pues", means: "a softener at the end: then, well, come on", spain: "pues / venga", line: "Venga pues." },
      { word: "¡Hágale (pues)!", means: "Go for it! / OK, let's do it!", spain: "¡Venga, vale!", line: "—¿Vamos? —¡Hágale pues!" },
      { word: "¡Qué nota!", means: "How great!", spain: "¡Qué guay!", line: "¡Qué nota esa canción!" },
      { word: "berraco", means: "tough, brave, great at something (or angry: depends on context)", spain: "valiente / cabreado", line: "Ese man es muy berraco." },
      { word: "¡Qué pena!", means: "Sorry, I'm embarrassed (not 'what a pity')", spain: "¡Perdona!", line: "¡Qué pena con vos!" },
      { word: "¡Eso!", means: "Great! / Exactly!", spain: "¡Eso es!", line: "¡Eso, parce!" },
    ],
    lessons: [
      L("Hello", [["¡Hola! ¿Qué más, pues?", "Hi! How's it going?"], ["Bien, ¿y vos?", "Good, and you?"], ["¿Vos cómo te llamás?", "What's your name?"], ["Mucho gusto.", "Nice to meet you."], ["¡Ave María, qué nota!", "Wow, how great!"], ["Bueno, pues, nos vemos.", "Right then, see you."]]),
      L("Out and about", [["¿Me regalás un tinto, por favor?", "Could I have a black coffee, please?"], ["¡Qué pena con vos!", "Sorry! (I'm embarrassed)"], ["¿Cuánto vale?", "How much is it?"], ["¿Dónde queda el metro?", "Where's the metro?"], ["¡Ave María, qué calor!", "Wow, it's hot!"], ["Listo, gracias.", "Done, thanks."]]),
      L("Making plans", [["¿Qué vas a hacer el sábado?", "What are you doing on Saturday?"], ["¿Vamos a Guatapé?", "Shall we go to Guatapé?"], ["¡Hágale pues!", "Let's do it!"], ["¿Vos podés el domingo?", "Can you do Sunday?"], ["¡Eso, parce!", "Great, mate!"], ["Que te vaya bien.", "Take care."]]),
    ],
    scenes: [
      { title: "At a café", steps: [{ them: "¡Buenas! ¿Qué te provoca?", you: "¿Me regalás un tinto y una arepa, por favor?", hint: "Ask for a black coffee and an arepa (vos form: regalás)." }, { them: "¿La arepa con queso?", you: "Sí, con queso, pues.", hint: "Say yes, with cheese (add pues)." }, { them: "Son seis mil.", you: "Listo, aquí tenés.", hint: "Say done, here you are (vos form: tenés)." }, { them: "Con mucho gusto. ¡Que te vaya bien!", you: "Igualmente, ¡chao!", hint: "Say same to you, bye." }] },
      { title: "A taxi", steps: [{ them: "Buenas, ¿pa' dónde vamos?", you: "Pal Parque Lleras, por favor.", hint: "Say: to Parque Lleras (pal = para el)." }, { them: "¿Por la Las Vegas o por la Regional?", you: "Por donde haya menos trancón.", hint: "Say: whichever has less traffic (trancón = traffic jam)." }, { them: "Listo, llegamos.", you: "¿Cuánto es?", hint: "Ask how much." }, { them: "Doce mil.", you: "Tomá. ¡Muchas gracias!", hint: "Hand it over (vos form: tomá) and thank them." }] },
    ],
  },
  {
    id: "do",
    flag: "🇩🇴",
    name: "Dominican Republic",
    inName: "the Dominican Republic",
    nameEs: "República Dominicana",
    voiceTag: "es-DO",
    intro: "Dominican Spanish is fast, warm and full of rhythm. It's one of the hardest to follow at first, mostly because of the sounds that get dropped.",
    accent: [
      { feature: "The s at the end of a syllable often drops", example: "¿Cómo estás? · los niños", sounds: "«¿Cómo etá?» · «lo niño»" },
      { feature: "d between vowels can disappear", example: "cansado, todo", sounds: "«cansao», «toó»" },
      { feature: "In the Cibao region, r at the end of a syllable can sound like i", example: "porque, comer", sounds: "«poique», «comei»" },
    ],
    you: "Tú is very common, and people often say it out loud: «¿tú quieres?», «¿qué tú quieres?» (with tú before the verb in questions). Usted with older people and in formal places.",
    words: [
      { word: "la guagua", means: "bus", spain: "el autobús", line: "La guagua viene ahora." },
      { word: "el concho", means: "shared taxi on a set route", spain: "taxi compartido", line: "Vamos en concho." },
      { word: "un chin", means: "a little bit", spain: "un poco", line: "Dame un chin." },
      { word: "la vaina", means: "thing, stuff", spain: "la cosa", line: "¿Qué es esa vaina?" },
      { word: "¿Qué lo que?", means: "What's up?", spain: "¿Qué pasa?", line: "¡Hey! ¿Qué lo que?" },
      { word: "jevi", means: "cool", spain: "guay", line: "Eso está jevi." },
      { word: "el colmado", means: "corner shop", spain: "la tienda de barrio", line: "Voy al colmado." },
      { word: "tíguere", means: "street-smart guy (can be praise or not)", spain: "espabilado", line: "Ese es un tíguere." },
    ],
    lessons: [
      L("Hello", [["¡Hola! ¿Cómo tú estás?", "Hi! How are you?"], ["Bien, gracias a Dios.", "Fine, thank God."], ["¿Qué lo que?", "What's up?"], ["Mucho gusto.", "Nice to meet you."], ["Eso está jevi.", "That's cool."], ["Nos vemos.", "See you."]]),
      L("Out and about", [["¿Dónde se coge la guagua?", "Where do I get the bus?"], ["Voy al colmado.", "I'm going to the corner shop."], ["¿Cuánto cuesta eso?", "How much is that?"], ["Dame un chin más.", "Give me a little bit more."], ["¿Qué es esa vaina?", "What's that thing?"], ["Vamos en concho.", "Let's get a shared taxi."]]),
      L("Making plans", [["¿Qué tú vas a hacer hoy?", "What are you doing today?"], ["Vamos a la playa el domingo.", "Let's go to the beach on Sunday."], ["Dale, ahí nos vemos.", "OK, see you there."], ["Estoy cansado.", "I'm tired. (often «cansao»)"], ["Eso estuvo jevi.", "That was cool."], ["Cuídate mucho.", "Take care."]]),
    ],
    scenes: [
      { title: "At the corner shop (colmado)", steps: [{ them: "¡Qué lo que! ¿Qué tú quieres?", you: "Un agua fría, por favor.", hint: "Ask for a cold water." }, { them: "¿Algo más?", you: "Y un chin de pan.", hint: "And a little bit of bread." }, { them: "Son cien pesos.", you: "Aquí tiene. Gracias.", hint: "Pay and thank them." }, { them: "A la orden.", you: "Nos vemos.", hint: "Say see you." }] },
      { title: "A shared taxi (concho)", steps: [{ them: "¡Vamos, vamos! ¿Pa' dónde?", you: "Al parque, por favor.", hint: "Say: to the park." }, { them: "Súbete atrás.", you: "Ok, gracias.", hint: "Say OK, thanks." }, { them: "Ya llegamos al parque.", you: "¿Cuánto es?", hint: "Ask how much." }, { them: "Cincuenta.", you: "Aquí tiene.", hint: "Pay." }] },
    ],
  },
  {
    id: "pe",
    flag: "🇵🇪",
    name: "Peru",
    nameEs: "Perú",
    voiceTag: "es-PE",
    intro: "Spanish from Lima is often described as clear and fairly slow, a good place to start with Latin American Spanish. The Andes add their own words and rhythm.",
    accent: [
      { feature: "c/z sound like s", example: "gracias, zapato", sounds: "«grasias», «sapato»" },
      { feature: "Clear vowels, every syllable said (Lima)", example: "buenas tardes", sounds: "nothing swallowed" },
      { feature: "Many words from Quechua", example: "la cancha, la palta", sounds: "toasted maize, avocado" },
    ],
    you: "Tú with friends, usted with older people and strangers. Ustedes for 'you all'.",
    words: [
      { word: "chévere", means: "great, cool", spain: "guay", line: "¡Qué chévere!" },
      { word: "pata / causa", means: "mate", spain: "tío", line: "¿Qué tal, causa?" },
      { word: "la chamba", means: "work", spain: "el curro", line: "Tengo chamba mañana." },
      { word: "al toque", means: "right away", spain: "enseguida", line: "Voy al toque." },
      { word: "la combi", means: "minibus", spain: "el microbús", line: "Tomo la combi." },
      { word: "la palta", means: "avocado", spain: "el aguacate", line: "Un pan con palta, por favor." },
      { word: "el jato", means: "home, house (slang)", spain: "la casa", line: "Vamos a mi jato." },
      { word: "¿Ya?", means: "OK? / Ready?", spain: "¿Vale?", line: "Nos vemos a las ocho, ¿ya?" },
    ],
    lessons: [
      L("Hello", [["¡Hola! ¿Qué tal?", "Hi! How's it going?"], ["Bien, gracias, ¿y tú?", "Fine, thanks, and you?"], ["¿Qué tal, causa?", "How's it going, mate?"], ["Encantado.", "Pleased to meet you."], ["¡Qué chévere!", "How cool!"], ["Chau, nos vemos.", "Bye, see you."]]),
      L("Out and about", [["Un pan con palta, por favor.", "An avocado roll, please."], ["¿Esta combi va a Miraflores?", "Does this minibus go to Miraflores?"], ["¿Cuánto es?", "How much is it?"], ["Voy al toque.", "I'm coming right away."], ["¿Dónde queda la plaza?", "Where's the square?"], ["Gracias, muy amable.", "Thanks, very kind."]]),
      L("Making plans", [["¿Qué vas a hacer el sábado?", "What are you doing on Saturday?"], ["Vamos a comer un ceviche.", "Let's go and have some ceviche."], ["Nos vemos a las ocho, ¿ya?", "See you at eight, OK?"], ["Tengo chamba mañana.", "I've got work tomorrow."], ["Vamos a mi jato.", "Let's go to mine."], ["¡Cuídate!", "Take care!"]]),
    ],
    scenes: [
      { title: "At a café", steps: [{ them: "Buenas, ¿qué desea?", you: "Un café y un pan con palta, por favor.", hint: "Order a coffee and an avocado roll." }, { them: "¿Para tomar aquí o para llevar?", you: "Para llevar, por favor.", hint: "Say: to take away." }, { them: "Son doce soles.", you: "Aquí tiene. Gracias.", hint: "Pay and thank them." }, { them: "Gracias a usted.", you: "Chau, que esté bien.", hint: "Say bye, take care." }] },
      { title: "A minibus (combi)", steps: [{ them: "¡Miraflores, Miraflores! ¡Sube, sube!", you: "¿Va a Larco?", hint: "Ask if it goes to Larco avenue." }, { them: "Sí, sube nomás.", you: "¿Cuánto es el pasaje?", hint: "Ask how much the fare is." }, { them: "Dos soles.", you: "Bajo en la esquina, por favor.", hint: "Say you're getting off at the corner." }, { them: "¡Baja, baja!", you: "Gracias.", hint: "Thank them." }] },
    ],
  },
  {
    id: "cr",
    flag: "🇨🇷",
    name: "Costa Rica",
    nameEs: "Costa Rica",
    voiceTag: "es-CR",
    intro: "Costa Rican Spanish is calm and polite, famous for «pura vida». Ticos use usted a lot, even with friends and family.",
    accent: [
      { feature: "c/z sound like s", example: "gracias", sounds: "«grasias»" },
      { feature: "The strong rr can sound softer", example: "carro, perro", sounds: "closer to an English r for many speakers" },
      { feature: "Calm, even rhythm", example: "¿cómo le va?", sounds: "unhurried" },
    ],
    you: "Usted is the everyday choice for many Ticos, even with friends, partners and children. Vos is also used, mostly among friends. Tú is heard less than in many countries.",
    words: [
      { word: "pura vida", means: "hello / thanks / great / all good", spain: "genial", line: "¿Cómo está? ¡Pura vida!" },
      { word: "mae", means: "mate", spain: "tío", line: "¿Qué hubo, mae?" },
      { word: "tuanis", means: "cool", spain: "guay", line: "¡Qué tuanis!" },
      { word: "¿Diay?", means: "Well…? / So…?", spain: "¿Y bien?", line: "¿Diay, vamos o no?" },
      { word: "con mucho gusto", means: "you're welcome", spain: "de nada", line: "—Gracias. —Con mucho gusto." },
      { word: "la soda", means: "small, cheap local restaurant", spain: "el bar de menú", line: "Comemos en la soda." },
      { word: "el carro", means: "car", spain: "el coche", line: "Vamos en carro." },
      { word: "un rojo", means: "1,000-colón note (slang)", spain: "mil (colones)", line: "Son dos rojos." },
    ],
    lessons: [
      L("Hello", [["¡Buenas! ¿Cómo está usted?", "Hi! How are you?"], ["¡Pura vida! ¿Y usted?", "All good! And you?"], ["¿Qué hubo, mae?", "What's up, mate?"], ["Mucho gusto.", "Nice to meet you."], ["Con mucho gusto.", "You're welcome."], ["¡Qué tuanis!", "How cool!"]]),
      L("Out and about", [["Comemos en la soda.", "Let's eat at the soda."], ["¿Me da un casado, por favor?", "Could I have a casado (set plate), please?"], ["¿Cuánto es?", "How much is it?"], ["Son dos rojos.", "It's two thousand (colones)."], ["¿Dónde queda la parada del bus?", "Where's the bus stop?"], ["Muchas gracias. ¡Pura vida!", "Thanks a lot. Great!"]]),
      L("Making plans", [["¿Qué va a hacer el sábado?", "What are you doing on Saturday?"], ["Vamos a la playa.", "Let's go to the beach."], ["¿Diay, vamos o no?", "So, are we going or not?"], ["Nos vemos a las nueve.", "See you at nine."], ["Fue muy tuanis.", "It was really cool."], ["Que le vaya bien.", "Take care."]]),
    ],
    scenes: [
      { title: "At a soda", steps: [{ them: "Buenas, ¿qué le sirvo?", you: "Un casado con pollo, por favor.", hint: "Order a casado with chicken." }, { them: "¿Y de tomar?", you: "Un fresco de cas, por favor.", hint: "Ask for a fresh fruit drink (fresco)." }, { them: "Son cuatro mil quinientos.", you: "Aquí tiene. Muchas gracias.", hint: "Pay and thank them." }, { them: "Con mucho gusto.", you: "¡Pura vida!", hint: "Say pura vida." }] },
      { title: "A taxi", steps: [{ them: "Buenas, ¿para dónde va?", you: "Al centro, por favor.", hint: "Say: to the centre." }, { them: "¿Le pongo la maría?", you: "Sí, por favor.", hint: "Say yes, please. (maría = the taxi meter)" }, { them: "Ya llegamos.", you: "¿Cuánto es?", hint: "Ask how much." }, { them: "Son tres mil.", you: "Aquí tiene. Gracias.", hint: "Pay and thank them." }] },
    ],
  },
  {
    id: "ar",
    flag: "🇦🇷",
    name: "Argentina",
    nameEs: "Argentina",
    voiceTag: "es-AR",
    intro: "Spanish from Buenos Aires (Rioplatense) has a sing-song rhythm, a «sh» sound you won't hear elsewhere, and vos instead of tú.",
    accent: [
      { feature: "ll and y sound like «sh»", example: "calle, yo, me llamo", sounds: "«cashe», «sho», «me shamo»" },
      { feature: "c/z sound like s", example: "gracias", sounds: "«grasias»" },
      { feature: "A sing-song, rising-and-falling tune", example: "¿Qué hacés?", sounds: "often compared to Italian" },
    ],
    you: "Vos instead of tú, with its own verb forms: vos sos, vos tenés, vos querés, vos podés. Usted for formal situations; ustedes for 'you all'.",
    words: [
      { word: "che", means: "hey (to get attention)", spain: "oye", line: "Che, ¿vamos?" },
      { word: "dale", means: "OK, go on", spain: "vale", line: "Dale, nos vemos." },
      { word: "bárbaro", means: "great", spain: "genial", line: "¡Bárbaro!" },
      { word: "el colectivo / el bondi", means: "city bus", spain: "el autobús", line: "Me tomo el colectivo." },
      { word: "el laburo", means: "work", spain: "el curro", line: "Tengo mucho laburo." },
      { word: "re-", means: "really (before an adjective)", spain: "muy", line: "Es re lindo." },
      { word: "el mate", means: "mate, the shared herbal drink", spain: "—", line: "¿Tomamos unos mates?" },
      { word: "¿Qué hacés?", means: "Hi, how's it going?", spain: "¿Qué tal?", line: "¡Hola! ¿Qué hacés?" },
    ],
    lessons: [
      L("Hello", [["¡Hola! ¿Qué hacés?", "Hi! How's it going?"], ["Todo bien, ¿y vos?", "All good, and you?"], ["Me llamo Ana. ¿Y vos?", "My name's Ana. And you?"], ["Encantado.", "Pleased to meet you."], ["¡Bárbaro!", "Great!"], ["Chau, nos vemos.", "Bye, see you."]]),
      L("Out and about", [["¿Este colectivo va al centro?", "Does this bus go to the centre?"], ["¿Me das un café con leche?", "Could I have a white coffee?"], ["¿Cuánto sale?", "How much is it?"], ["¿Tenés cambio?", "Have you got change?"], ["Es re lindo.", "It's really nice."], ["Che, ¿dónde está el subte?", "Hey, where's the underground?"]]),
      L("Making plans", [["¿Qué querés hacer el sábado?", "What do you want to do on Saturday?"], ["¿Tomamos unos mates?", "Shall we have some mate?"], ["Dale, nos vemos a las siete.", "OK, see you at seven."], ["Tengo mucho laburo.", "I've got loads of work."], ["¿Podés venir vos?", "Can you come?"], ["¡Cuidate!", "Take care!"]]),
    ],
    scenes: [
      { title: "At a café", steps: [{ them: "Hola, ¿qué te traigo?", you: "Un cortado y dos medialunas, por favor.", hint: "Order a cortado and two croissants (medialunas)." }, { them: "¿Algo más?", you: "No, nada más, gracias.", hint: "Say nothing else, thanks." }, { them: "Son tres mil pesos.", you: "¿Puedo pagar con tarjeta?", hint: "Ask if you can pay by card." }, { them: "Sí, dale.", you: "Bárbaro, gracias.", hint: "Say great, thanks." }] },
      { title: "A taxi", steps: [{ them: "Hola, ¿adónde vas?", you: "A Palermo, por favor.", hint: "Say: to Palermo." }, { them: "¿Por la avenida o por adentro?", you: "Por donde quieras.", hint: "Say: whichever way you like (vos form)." }, { them: "Llegamos.", you: "¿Cuánto es?", hint: "Ask how much." }, { them: "Cinco mil.", you: "Tomá. Gracias, chau.", hint: "Hand it over (tomá) and say bye." }] },
    ],
  },
];

/** All packs: the first seven (31 Dec), then eight more (language packs #39). */
export const PACKS: Pack[] = [...FIRST, ...NEW_PACKS];

/** One idea, said in each country. Common everyday choices; people vary. */
export const SIX_WAYS: { en: string; spain: string; by: Record<Country, string> }[] = [
  { en: "What's up?", spain: "¿Qué pasa?", by: { mx: "¿Qué onda?", co: "¿Qué más?", paisa: "¿Qué más, pues?", do: "¿Qué lo que?", pe: "¿Qué tal, causa?", cr: "¿Qué hubo, mae?", ar: "¿Qué hacés?", cl: "¿Qué onda?", ve: "¿Qué más, chamo?", cu: "¿Qué bolá?", pr: "¿Qué es la que hay?", uy: "¿Qué hacés?", ec: "¿Qué más, pana?", gt: "¿Qué onda, vos?", bo: "¿Qué tal?" } },
  { en: "Cool!", spain: "¡Qué guay!", by: { mx: "¡Qué padre!", co: "¡Qué chévere!", paisa: "¡Qué nota!", do: "¡Qué jevi!", pe: "¡Qué chévere!", cr: "¡Qué tuanis!", ar: "¡Qué bárbaro!", cl: "¡Qué bacán!", ve: "¡Qué chévere!", cu: "¡Qué chévere!", pr: "¡Brutal!", uy: "¡Bárbaro!", ec: "¡Qué chévere!", gt: "¡Qué chilero!", bo: "¡Qué lindo!" } },
  { en: "The bus", spain: "el autobús", by: { mx: "el camión", co: "el bus", paisa: "el bus / el metro", do: "la guagua", pe: "la combi / el bus", cr: "el bus", ar: "el colectivo", cl: "la micro", ve: "la camionetica", cu: "la guagua", pr: "la guagua", uy: "el ómnibus", ec: "el bus", gt: "la camioneta", bo: "el micro / el trufi" } },
  { en: "Mate (friend)", spain: "tío", by: { mx: "güey (casual)", co: "parce", paisa: "parce / parcero", do: "mi pana", pe: "pata / causa", cr: "mae", ar: "che", cl: "compadre", ve: "chamo / pana", cu: "asere", pr: "pana", uy: "bo", ec: "pana / ñaño", gt: "vos (between friends)", bo: "amigo" } },
  { en: "Work", spain: "el curro", by: { mx: "la chamba", co: "el camello", paisa: "el camello", do: "el trabajo", pe: "la chamba", cr: "el brete", ar: "el laburo", cl: "la pega", ve: "el trabajo", cu: "la pincha", pr: "el trabajo", uy: "el laburo", ec: "el trabajo", gt: "la chamba", bo: "el trabajo" } },
  { en: "Do you want…?", spain: "¿Quieres…?", by: { mx: "¿Quieres…?", co: "¿Quiere…? (usted)", paisa: "¿Querés…? (vos)", do: "¿Tú quieres…?", pe: "¿Quieres…?", cr: "¿Quiere…? (usted)", ar: "¿Querés…? (vos)", cl: "¿Querís…? (casual)", ve: "¿Quieres…?", cu: "¿Tú quieres…?", pr: "¿Quieres…?", uy: "¿Querés…? (vos)", ec: "¿Quiere…? (usted)", gt: "¿Querés…? (vos)", bo: "¿Quiere…? (usted)" } },
];

export const inName = (p: Pack) => p.inName ?? p.name;
