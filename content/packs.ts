import type { Lesson } from "@/lib/types";

/**
 * London Life packs: short branching scenes for the moments of a new life in London, after the core twelve. Each
 * scene is a few street turns with a whispered bridge if you freeze and a nudge to stretch short answers.
 */

export const PACK_ARRIVAL: Lesson = {
  id: "pack-arrival",
  module: 0,
  track: "pack",
  title: "Arrival and getting around",
  titleEs: "Llegar y moverte",
  goalEs: "Tus primeras horas en Londres: contestar en el control del aeropuerto, resolver un problema con la tarjeta en el metro y preguntar el camino sin bloquearte.",
  minutes: 12,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Acabas de aterrizar. Primera escena: el control de pasaportes. Preguntas cortas, respuestas cortas y claras." },
    { id: "a01", kind: "street", line: "Morning. What's the purpose of your visit?", hintEs: "Te pregunta el motivo de tu viaje. Di que vienes a estudiar inglés, o de vacaciones.", meaningEs: "Buenos días. ¿Cuál es el motivo de su visita?", answers: [{ text: "I'm here to study English" }, { text: "I'm on holiday" }, { text: "I'm visiting friends" }], keys: [["study", "holiday", "visit", "visiting", "work", "tourism", "course"]], good: "Lovely. And how long are you staying?", retry: "Sorry, why are you visiting the UK?", think: 4, tags: ["e-before-s"] },
    { id: "a02", kind: "street", line: "And how long are you staying?", hintEs: "¿Cuánto tiempo te quedas? Di las semanas o los meses.", answers: [{ text: "Three weeks" }, { text: "For two months" }, { text: "About six months" }], keys: [["week", "weeks", "month", "months", "days", "year"]], good: "And where are you staying?", retry: "How long will you be here?", think: 3, tags: ["final-s"], stretch: { es: "y luego vuelvo a casa", en: "and then I'm going back home" } },
    { id: "a03", kind: "street", line: "And where are you staying?", hintEs: "¿Dónde te alojas? Di con unos amigos, o en un hostal, y la zona.", answers: [{ text: "With friends in Brixton" }, { text: "In a hostel in Camden" }, { text: "I'm staying with a friend in Hackney" }], keys: [["with", "hostel", "hotel", "flat", "friend", "friends", "staying"]], good: "Lovely. Enjoy your stay.", retry: "Where will you be staying?", think: 4, tags: ["linking"] },
    { id: "sx1", kind: "sfx", sound: "doors" },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Segunda escena: la barrera del metro no te deja pasar con la tarjeta. Hay una empleada al lado." },
    { id: "a04", kind: "street", line: "You alright there? Is your card not working?", hintEs: "Pregunta si tu tarjeta no funciona. Dile que no, que la barrera no te deja pasar.", answers: [{ text: "No it's not working" }, { text: "No the gate won't open" }, { text: "Yeah it's not letting me through" }], keys: [["not", "won't", "doesn't", "isn't"]], good: "Let me have a look. Have you got another card?", retry: "Is your card not letting you through?", think: 4, tags: ["glottal-t"] },
    { id: "a05", kind: "street", line: "Have you got another card you can use?", hintEs: "¿Tienes otra tarjeta? Di que sí, o pregunta si puedes usar el móvil.", answers: [{ text: "Yeah I've got another one" }, { text: "Can I use my phone" }, { text: "Could I use my phone instead" }], keys: [["yeah", "yes", "phone", "another", "one", "card"]], good: "Yeah, just tap your phone there. Sorted.", retry: "Another card, or your phone?", think: 3.5, tags: ["polite"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Última escena: sales a la calle y no sabes dónde estás. Pregunta a alguien." },
    { id: "a06", kind: "street", line: "You look a bit lost. Can I help?", hintEs: "Te ofrece ayuda. Pregunta cómo llegar al mercado de Camden.", answers: [{ text: "Yes please how do I get to Camden Market" }, { text: "Could you tell me the way to Camden Market" }, { text: "Is this the right way to Camden Market" }], keys: [["camden"], ["way", "get", "how", "where"]], good: "Straight down here, second left, you can't miss it.", retry: "Where are you trying to get to?", think: 4.5, tags: ["polite", "linking"] },
    { id: "d01", kind: "decode", fast: "S'raigh' down 'ere, second lef', can' miss i'.", answers: [{ text: "Straight down here second left you can't miss it" }], es: "Todo recto, la segunda a la izquierda, no tiene pérdida.", tags: ["glottal-t", "silent-h"] },
    { id: "a07", kind: "street", line: "Second left, you can't miss it.", hintEs: "Dale las gracias.", answers: [{ text: "Brilliant thanks a lot" }, { text: "Thank you so much" }, { text: "Cheers" }], keys: [["thanks", "thank", "cheers", "brilliant"]], good: "No worries. Enjoy London!", retry: "Sorry?", think: 2.5, tags: ["th"] },
  ],
};

export const PACK_HOUSING: Lesson = {
  id: "pack-housing",
  module: 0,
  track: "pack",
  title: "Housing and flatmates",
  titleEs: "Piso y compañeros",
  goalEs: "Ver una habitación y preguntar por facturas y depósito, pedirle a un compañero que baje la música, y avisar de una avería, todo con educación británica.",
  minutes: 12,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Primera escena: ves una habitación en la zona 3. Pregunta todo lo que importa, sin miedo." },
    { id: "h01", kind: "street", line: "So this is the room. What do you reckon?", hintEs: "Te enseña la habitación y te pregunta qué te parece. Di que es bonita y pregunta si las facturas están incluidas.", meaningEs: "Esta es la habitación. ¿Qué te parece?", answers: [{ text: "It's lovely are bills included" }, { text: "It's really nice are the bills included" }, { text: "I like it are bills included" }], keys: [["bills", "included"]], good: "Bills are extra, about eighty a month.", retry: "Sorry, what did you want to know?", think: 5, tags: ["final-s", "polite"] },
    { id: "d01", kind: "decode", fast: "Bills are extra, abou' eigh'y a month.", answers: [{ text: "Bills are extra about eighty a month" }, { text: "Bills are extra about eighty pounds a month" }], es: "Las facturas van aparte, unas ochenta al mes.", tags: ["glottal-t", "th"] },
    { id: "h02", kind: "street", line: "Anything else you want to know?", hintEs: "Pregunta cuánto es el depósito.", answers: [{ text: "How much is the deposit" }, { text: "What's the deposit" }, { text: "Could I ask how much the deposit is" }], keys: [["deposit"]], good: "It's a month's rent. Is that alright?", retry: "Anything about the deposit or the contract?", think: 3.5, tags: ["polite"] },
    { id: "h03", kind: "street", line: "It's a month's rent. Is that alright?", hintEs: "Di que vale, pero que te gustaría pensarlo.", answers: [{ text: "Fair enough I'd like to think about it" }, { text: "That's fine but I need to think about it" }, { text: "Okay can I think about it" }], keys: [["think"]], good: "Course. Let me know by Friday, yeah?", retry: "Is the deposit okay for you?", think: 4, tags: ["th", "polite"], stretch: { es: "y te digo algo mañana", en: "and get back to you tomorrow" } },
    { id: "sx1", kind: "sfx", sound: "rain" },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Segunda escena: ya vives allí. Son las doce de la noche y tu compañero tiene la música muy alta." },
    { id: "h04", kind: "street", line: "Oh, hey! Everything alright?", hintEs: "Pídele con mucha educación que baje la música, que mañana trabajas temprano.", answers: [{ text: "Sorry would you mind turning the music down" }, { text: "Could you turn the music down a bit please" }, { text: "Would you mind turning it down I've got work early" }], keys: [["mind", "could", "would", "can"], ["down", "music", "quieter"]], good: "Oh God, sorry! Course. I didn't realise.", retry: "Sorry, what was that? I can't hear you!", think: 5, tags: ["polite"] },
    { id: "h05", kind: "street", line: "I didn't realise it was so late. Sorry!", hintEs: "Quítale importancia, a la británica.", answers: [{ text: "No worries thanks" }, { text: "No worries don't worry about it" }, { text: "That's alright thanks" }], keys: [["worries", "worry", "alright", "fine", "thanks"]], good: "Night!", retry: "Sorry again!", think: 3, tags: ["polite"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Última escena: la caldera no funciona. Llamas a tu casero." },
    { id: "h06", kind: "street", line: "Hello, this is Mark speaking.", hintEs: "Dile quién eres (el inquilino de la habitación 2) y que la caldera no funciona.", answers: [{ text: "Hi it's the tenant from room two the boiler isn't working" }, { text: "Hi I'm in room two the boiler's not working" }], keys: [["boiler", "heating", "hot water"], ["not", "isn't", "broken", "doesn't", "working"]], good: "Oh no. Since when?", retry: "Sorry, what's the problem?", think: 5, tags: ["dark-l", "glottal-t"] },
    { id: "h07", kind: "street", line: "Oh no. Since when?", hintEs: "Desde ayer. Pregúntale si podría mandar a alguien hoy.", answers: [{ text: "Since yesterday could you send someone today" }, { text: "Since yesterday would you mind sending someone today" }], keys: [["yesterday", "morning", "night", "days"], ["send", "someone", "today", "come"]], good: "I'll get someone round this afternoon. Sorry about that.", retry: "When did it stop working?", think: 5, tags: ["polite", "tense"] },
  ],
};

export const PACK_SOCIAL: Lesson = {
  id: "pack-social",
  module: 0,
  track: "pack",
  title: "Work, gigs and socialising",
  titleEs: "Trabajo, conciertos y vida social",
  goalEs: "Atender en una cafetería con cola, charlar con compañeros después de un concierto y entender la ironía de tu jefe.",
  minutes: 12,
  segments: [
    { id: "sx1", kind: "sfx", sound: "espresso" },
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Hoy estás al otro lado de la barra: trabajas en un café con cola. Te toca atender." },
    { id: "w01", kind: "street", line: "Can I get a tea with milk and a croissant, please?", hintEs: "Repite el pedido para confirmarlo y pregunta si es para tomar aquí o para llevar.", answers: [{ text: "A tea with milk and a croissant eat in or take away" }, { text: "Sure is that eat in or take away" }], keys: [["eat in", "take away", "takeaway", "here"]], good: "Take away, please.", retry: "Sorry, what was that?", think: 4.5, tags: ["glottal-t", "linking"] },
    { id: "w02", kind: "street", line: "Take away, please. How much is that?", hintEs: "Dile el precio: cinco libras ochenta.", answers: [{ text: "That's five eighty please" }, { text: "Five pounds eighty please" }], keys: [["five"], ["eighty"]], good: "Card's fine?", retry: "Sorry, how much?", think: 3.5, tags: ["th", "final-s"] },
    { id: "w03", kind: "street", line: "Card's fine?", hintEs: "Dile que sí, que acerque la tarjeta, y dale las gracias.", answers: [{ text: "Yeah just tap there thanks" }, { text: "Yes card's fine thank you" }], keys: [["tap", "fine", "yes", "yeah"]], good: "Cheers, have a good one!", retry: "Can I pay by card?", think: 3.5, tags: ["polite"] },
    { id: "sx2", kind: "sfx", sound: "pub" },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Por la noche, después de un concierto, charlas con compañeros del trabajo." },
    { id: "w04", kind: "street", line: "That was brilliant, wasn't it? Have you seen them before?", hintEs: "Di que nunca los habías visto en directo, y que te ha encantado.", answers: [{ text: "No never live I loved it" }, { text: "No I've never seen them live it was amazing" }], keys: [["never", "first", "seen"], ["loved", "amazing", "brilliant", "great"]], good: "Same! So how's the café treating you?", retry: "First time seeing them?", think: 4.5, tags: ["tense"], stretch: { es: "sobre todo la última canción", en: "especially the last song" } },
    { id: "w05", kind: "street", line: "So how's the café treating you?", hintEs: "Te pregunta qué tal el trabajo. Contesta con ironía británica: no está mal.", answers: [{ text: "Not bad actually" }, { text: "Not too bad to be honest" }, { text: "It's not bad busy but fun" }], keys: [["not bad", "alright", "fine", "good"]], good: "Ha, 'not bad.' You're learning!", retry: "Enjoying the job?", think: 3.5, tags: ["polite"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Al día siguiente, tu jefa te da su opinión. Escucha qué quiere decir de verdad." },
    { id: "t01", kind: "subtext", line: "Your latte art is… quite interesting.", saidEs: "Tu arte en el latte es… bastante interesante.", meantEs: "Tienes que practicar más.", tune: "fall-rise", tags: ["polite"] },
    { id: "w06", kind: "street", line: "Maybe practise a bit more before the weekend?", hintEs: "Acepta con humor: vale, es justo, practicaré.", answers: [{ text: "Fair enough I'll practise" }, { text: "Fair enough I'll bear that in mind" }, { text: "Fair enough I'll work on it" }], keys: [["fair enough", "fair", "practise", "practice", "work on"]], good: "Good stuff. You're doing great, honestly.", retry: "Could you practise a bit more?", think: 3.5, tags: ["polite", "dark-l"] },
  ],
};

export const PACKS: Lesson[] = [PACK_ARRIVAL, PACK_HOUSING, PACK_SOCIAL];
