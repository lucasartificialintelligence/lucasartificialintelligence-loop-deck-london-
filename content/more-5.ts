/**
 * The fifth set (31 Dec, afternoon): pattern ladders (#2), open answers (#3), fast-speech decoding (#4), phone menus
 * (#5), spoken-journal prompts (#6), conversation fillers (#7), word partners (#8), word families (#9), marking
 * standards (#15), cross-curricular phrases (#16), the Year 6→7 passport (#17), parents' evening (#18), the wallet card
 * (#22), official offices (#23) and parents abroad (#24). Spain Spanish and London English, invented names, no medical
 * doses, no legal advice. Native review before schools.
 */
type C = "en" | "es";
export type Group = { head: string; lines: [string, string][] };

// ---------- #2 Pattern ladder: repeat → swap → change → ask → free ----------
export type Ladder = { id: string; pattern: string; means: string; steps: { kind: "repeat" | "swap" | "change" | "ask" | "free"; prompt: string; target: string }[] };
export const LADDERS: Record<C, Ladder[]> = {
  es: [
    { id: "me-gusta", pattern: "Me gusta + thing / doing", means: "I like…", steps: [
      { kind: "repeat", prompt: "Say it after the voice.", target: "Me gusta el café." },
      { kind: "swap", prompt: "Swap the thing: tea (el té).", target: "Me gusta el té." },
      { kind: "change", prompt: "Make it plural: I like the films (las películas).", target: "Me gustan las películas." },
      { kind: "ask", prompt: "Ask someone if they like football.", target: "¿Te gusta el fútbol?" },
      { kind: "free", prompt: "Say what you like doing at the weekend.", target: "Me gusta" },
    ] },
    { id: "tengo-que", pattern: "Tengo que + verb", means: "I have to…", steps: [
      { kind: "repeat", prompt: "Say it after the voice.", target: "Tengo que trabajar." },
      { kind: "swap", prompt: "Swap the verb: to study (estudiar).", target: "Tengo que estudiar." },
      { kind: "change", prompt: "Make it 'we': we have to go.", target: "Tenemos que ir." },
      { kind: "ask", prompt: "Ask: do you have to work tomorrow?", target: "¿Tienes que trabajar mañana?" },
      { kind: "free", prompt: "Say one thing you have to do this week.", target: "Tengo que" },
    ] },
    { id: "voy-a", pattern: "Voy a + verb", means: "I'm going to…", steps: [
      { kind: "repeat", prompt: "Say it after the voice.", target: "Voy a comer." },
      { kind: "swap", prompt: "Swap the verb: to sleep (dormir).", target: "Voy a dormir." },
      { kind: "change", prompt: "Make it 'she': she's going to travel.", target: "Va a viajar." },
      { kind: "ask", prompt: "Ask: what are you going to do?", target: "¿Qué vas a hacer?" },
      { kind: "free", prompt: "Say your plan for tonight.", target: "Voy a" },
    ] },
    { id: "hace", pattern: "Hace + time + que", means: "It's been… since / for…", steps: [
      { kind: "repeat", prompt: "Say it after the voice.", target: "Hace dos años que vivo aquí." },
      { kind: "swap", prompt: "Swap the time: three months (tres meses).", target: "Hace tres meses que vivo aquí." },
      { kind: "change", prompt: "Change the verb: I've been studying Spanish for a year.", target: "Hace un año que estudio español." },
      { kind: "ask", prompt: "Ask: how long have you lived here?", target: "¿Cuánto tiempo hace que vives aquí?" },
      { kind: "free", prompt: "Say how long you've done something.", target: "Hace" },
    ] },
  ],
  en: [
    { id: "like", pattern: "I like + -ing / thing", means: "Me gusta…", steps: [
      { kind: "repeat", prompt: "Repite después de la voz.", target: "I like coffee." },
      { kind: "swap", prompt: "Cambia la cosa: té (tea).", target: "I like tea." },
      { kind: "change", prompt: "Con una actividad: me gusta nadar.", target: "I like swimming." },
      { kind: "ask", prompt: "Pregunta si le gusta el fútbol.", target: "Do you like football?" },
      { kind: "free", prompt: "Di qué te gusta hacer el fin de semana.", target: "I like" },
    ] },
    { id: "have-to", pattern: "I have to + verb", means: "Tengo que…", steps: [
      { kind: "repeat", prompt: "Repite después de la voz.", target: "I have to work." },
      { kind: "swap", prompt: "Cambia el verbo: estudiar (study).", target: "I have to study." },
      { kind: "change", prompt: "Con «she»: ella tiene que irse.", target: "She has to go." },
      { kind: "ask", prompt: "Pregunta: ¿tienes que trabajar mañana?", target: "Do you have to work tomorrow?" },
      { kind: "free", prompt: "Di una cosa que tienes que hacer esta semana.", target: "I have to" },
    ] },
    { id: "going-to", pattern: "I'm going to + verb", means: "Voy a…", steps: [
      { kind: "repeat", prompt: "Repite después de la voz.", target: "I'm going to eat." },
      { kind: "swap", prompt: "Cambia el verbo: dormir (sleep).", target: "I'm going to sleep." },
      { kind: "change", prompt: "Con «she»: va a viajar.", target: "She's going to travel." },
      { kind: "ask", prompt: "Pregunta: ¿qué vas a hacer?", target: "What are you going to do?" },
      { kind: "free", prompt: "Di tu plan para esta noche.", target: "I'm going to" },
    ] },
    { id: "been", pattern: "I've been + -ing + for / since", means: "Llevo… / Hace… que…", steps: [
      { kind: "repeat", prompt: "Repite después de la voz.", target: "I've been living here for two years." },
      { kind: "swap", prompt: "Cambia el tiempo: tres meses.", target: "I've been living here for three months." },
      { kind: "change", prompt: "Cambia el verbo: llevo un año estudiando inglés.", target: "I've been studying English for a year." },
      { kind: "ask", prompt: "Pregunta: ¿cuánto tiempo llevas viviendo aquí?", target: "How long have you been living here?" },
      { kind: "free", prompt: "Di cuánto tiempo llevas haciendo algo.", target: "I've been" },
    ] },
  ],
};

// ---------- #3 Open answers: checked for target structures, not exact words ----------
export type OpenPrompt = { id: string; ask: string; hint: string; checks: { label: string; any: string[] }[] };
export const OPEN: Record<C, OpenPrompt[]> = {
  es: [
    { id: "weekend", ask: "¿Qué hiciste el fin de semana?", hint: "Say two things you did, and when.", checks: [{ label: "A past verb (-é / -ó / fui)", any: ["fui", "comí", "vi", "hice", "salí", "estuve", "jugué", "trabajé", "visité", "cené", "comí"] }, { label: "A time word", any: ["sábado", "domingo", "viernes", "ayer", "por la mañana", "por la tarde", "por la noche"] }, { label: "A linking word", any: ["y", "luego", "después", "también", "pero"] }] },
    { id: "home", ask: "¿Cómo es tu casa?", hint: "Say what it's like and one thing you like or don't.", checks: [{ label: "es / está / tiene", any: ["es", "está", "tiene", "hay"] }, { label: "A describing word", any: ["grande", "pequeña", "pequeño", "bonita", "bonito", "luminosa", "antigua", "moderna", "cómoda"] }, { label: "An opinion", any: ["me gusta", "me encanta", "no me gusta", "prefiero"] }] },
    { id: "plans", ask: "¿Qué vas a hacer en verano?", hint: "Say a plan and why.", checks: [{ label: "voy a / quiero / me gustaría", any: ["voy a", "vamos a", "quiero", "me gustaría", "pienso"] }, { label: "A reason", any: ["porque", "para"] }, { label: "A place or a person", any: ["con", "en", "a "] }] },
    { id: "food", ask: "¿Qué comes normalmente?", hint: "Say what and when, and what you prefer.", checks: [{ label: "A food word", any: ["pan", "fruta", "arroz", "pasta", "pescado", "pollo", "verduras", "café", "huevos", "ensalada"] }, { label: "How often", any: ["normalmente", "siempre", "a veces", "nunca", "todos los días"] }, { label: "A preference", any: ["prefiero", "me gusta", "me encanta"] }] },
  ],
  en: [
    { id: "weekend", ask: "What did you do at the weekend?", hint: "Di dos cosas que hiciste y cuándo.", checks: [{ label: "Un verbo en pasado", any: ["went", "had", "saw", "did", "played", "watched", "visited", "worked", "met", "ate", "stayed"] }, { label: "Una palabra de tiempo", any: ["saturday", "sunday", "friday", "yesterday", "morning", "afternoon", "evening", "night"] }, { label: "Un conector", any: ["and", "then", "after", "also", "but"] }] },
    { id: "home", ask: "What's your home like?", hint: "Di cómo es y una cosa que te gusta o no.", checks: [{ label: "it's / it has / there's", any: ["it's", "it is", "it has", "it's got", "there's", "there is", "there are"] }, { label: "Un adjetivo", any: ["big", "small", "nice", "bright", "old", "modern", "cosy", "lovely"] }, { label: "Una opinión", any: ["i like", "i love", "i don't like", "i prefer"] }] },
    { id: "plans", ask: "What are you going to do this summer?", hint: "Di un plan y por qué.", checks: [{ label: "going to / want to / I'd like to", any: ["going to", "want to", "i'd like", "would like", "planning"] }, { label: "Una razón", any: ["because", "so", "to "] }, { label: "Un lugar o una persona", any: ["with", "in ", "to "] }] },
    { id: "food", ask: "What do you usually eat?", hint: "Di qué y cuándo, y qué prefieres.", checks: [{ label: "Un alimento", any: ["bread", "fruit", "rice", "pasta", "fish", "chicken", "vegetables", "coffee", "eggs", "salad", "toast"] }, { label: "Con qué frecuencia", any: ["usually", "always", "sometimes", "never", "every day"] }, { label: "Una preferencia", any: ["i prefer", "i like", "i love"] }] },
  ],
};

// ---------- #4 Fast-speech decoder ----------
export const DECODE: Record<C, { said: string; wrong: string[] }[]> = {
  es: [
    { said: "¿Qué vas a hacer?", wrong: ["¿Qué vas hacer?", "¿Qué va a hacer?"] },
    { said: "No sé si lo he dicho.", wrong: ["No sé si lo dicho.", "No se si lo ha dicho."] },
    { said: "Está a la vuelta de la esquina.", wrong: ["Está la vuelta de esquina.", "Esta a la vuelta de la esquina?"] },
    { said: "¿Para qué lo quieres?", wrong: ["¿Por qué lo quieres?", "¿Para qué lo quiere?"] },
    { said: "Me lo ha dado mi hermano.", wrong: ["Me ha dado mi hermano.", "Me lo dado mi hermano."] },
    { said: "Vamos a ver qué pasa.", wrong: ["Vamos ver qué pasa.", "Vamos a ver que pase."] },
  ],
  en: [
    { said: "What are you going to do?", wrong: ["What you going do?", "What do you going to do?"] },
    { said: "I should have told you.", wrong: ["I should told you.", "I should of tell you."] },
    { said: "Do you want to get a coffee?", wrong: ["Do you want get coffee?", "You want to get a coffee?"] },
    { said: "It's just around the corner.", wrong: ["It's just round corner.", "Is just around the corner."] },
    { said: "Let me know what you think.", wrong: ["Let me know what you thing.", "Let me now what you think."] },
    { said: "I'll have a look at it later.", wrong: ["I have a look at it later.", "I'll have look at later."] },
  ],
};

// ---------- #5 Automated phone menus ----------
export type Menu = { id: string; title: { en: string; es: string }; voice: string; options: { key: string; text: string }[]; task: string; answer: string; then: string };
export const MENUS: Record<C, Menu[]> = {
  es: [
    { id: "health", title: { en: "Health centre appointments line", es: "Línea de citas del centro de salud" }, voice: "Bienvenido. Para pedir cita, pulse uno. Para anular una cita, pulse dos. Para hablar con recepción, pulse tres.", options: [{ key: "1", text: "pedir cita" }, { key: "2", text: "anular una cita" }, { key: "3", text: "recepción" }], task: "You want to cancel an appointment.", answer: "2", then: "Quiero anular la cita del martes, por favor." },
    { id: "bank", title: { en: "Bank helpline", es: "Línea del banco" }, voice: "Para consultar su saldo, pulse uno. Si ha perdido su tarjeta, pulse dos. Para otras consultas, pulse nueve.", options: [{ key: "1", text: "saldo" }, { key: "2", text: "tarjeta perdida" }, { key: "9", text: "otras consultas" }], task: "You've lost your card.", answer: "2", then: "He perdido mi tarjeta y quiero bloquearla." },
    { id: "delivery", title: { en: "Delivery company", es: "Empresa de mensajería" }, voice: "Para saber dónde está su paquete, pulse uno. Para cambiar la dirección de entrega, pulse dos. Para devoluciones, pulse tres.", options: [{ key: "1", text: "dónde está el paquete" }, { key: "2", text: "cambiar la dirección" }, { key: "3", text: "devoluciones" }], task: "You want to return something.", answer: "3", then: "Quiero devolver un paquete, por favor." },
  ],
  en: [
    { id: "health", title: { en: "GP surgery line", es: "Línea de la consulta médica (GP)" }, voice: "Welcome to the surgery. To book an appointment, press one. To cancel an appointment, press two. For reception, press three.", options: [{ key: "1", text: "book an appointment" }, { key: "2", text: "cancel an appointment" }, { key: "3", text: "reception" }], task: "Quieres anular una cita.", answer: "2", then: "I'd like to cancel my appointment on Tuesday, please." },
    { id: "bank", title: { en: "Bank helpline", es: "Línea del banco" }, voice: "To check your balance, press one. If you've lost your card, press two. For anything else, press nine.", options: [{ key: "1", text: "balance" }, { key: "2", text: "lost card" }, { key: "9", text: "anything else" }], task: "Has perdido tu tarjeta.", answer: "2", then: "I've lost my card and I'd like to block it." },
    { id: "delivery", title: { en: "Delivery company", es: "Empresa de mensajería" }, voice: "To track your parcel, press one. To change your delivery address, press two. For returns, press three.", options: [{ key: "1", text: "track a parcel" }, { key: "2", text: "change the address" }, { key: "3", text: "returns" }], task: "Quieres devolver algo.", answer: "3", then: "I'd like to return a parcel, please." },
  ],
};

// ---------- #6 Spoken-journal prompts ----------
export const JOURNAL: Record<C, string[]> = {
  es: ["¿Qué has hecho hoy?", "¿Qué has comido hoy?", "¿Con quién has hablado hoy?", "¿Qué vas a hacer mañana?", "¿Qué ha sido lo mejor del día?", "¿Qué tiempo ha hecho hoy?", "¿Qué te ha hecho reír esta semana?"],
  en: ["What did you do today?", "What did you eat today?", "Who did you talk to today?", "What are you doing tomorrow?", "What was the best part of your day?", "What was the weather like today?", "What made you laugh this week?"],
};

// ---------- #7 Conversation fillers ----------
export const FILLERS: Record<C, { word: string; use: string; line: string }[]> = {
  es: [
    { word: "Pues…", use: "To start an answer, like 'well…'", line: "Pues… no sé, la verdad." },
    { word: "Bueno…", use: "To move on or soften: 'OK, well…'", line: "Bueno, vamos a ver." },
    { word: "O sea…", use: "To explain again: 'I mean…'", line: "O sea, que no vienes." },
    { word: "A ver…", use: "To buy thinking time: 'let's see…'", line: "A ver… creo que el martes." },
    { word: "Es que…", use: "To give an excuse: 'the thing is…'", line: "Es que tengo mucho trabajo." },
    { word: "¿Sabes?", use: "To check they're with you: 'you know?'", line: "Es muy majo, ¿sabes?" },
    { word: "Vale", use: "To agree: 'OK'", line: "Vale, nos vemos a las ocho." },
    { word: "¿No?", use: "A tag at the end: 'isn't it?'", line: "Hace frío, ¿no?" },
  ],
  en: [
    { word: "Well…", use: "Para empezar una respuesta: «pues…»", line: "Well… I'm not sure, to be honest." },
    { word: "Anyway…", use: "Para cambiar de tema: «bueno…»", line: "Anyway, let's get going." },
    { word: "I mean…", use: "Para explicarlo otra vez: «o sea…»", line: "I mean, you're not coming, then." },
    { word: "Let me think…", use: "Para ganar tiempo: «a ver…»", line: "Let me think… Tuesday, I reckon." },
    { word: "The thing is…", use: "Para dar una excusa: «es que…»", line: "The thing is, I've got loads of work." },
    { word: "You know?", use: "Para comprobar que te siguen: «¿sabes?»", line: "He's really nice, you know?" },
    { word: "Fair enough", use: "Para aceptar algo: «vale, es lógico»", line: "Fair enough, see you at eight." },
    { word: "…isn't it?", use: "Coletilla final: «¿no?»", line: "It's cold, isn't it?" },
  ],
};

// ---------- #8 Word partners (collocations) ----------
export const PARTNERS: Record<C, { right: string; wrong: string; means: string }[]> = {
  es: [
    { right: "hacer una pregunta", wrong: "preguntar una pregunta", means: "to ask a question" },
    { right: "tomar una decisión", wrong: "hacer una decisión", means: "to make a decision" },
    { right: "dar un paseo", wrong: "tomar un paseo", means: "to go for a walk" },
    { right: "echar de menos", wrong: "perder de menos", means: "to miss someone" },
    { right: "pasarlo bien", wrong: "tenerlo bien", means: "to have a good time" },
    { right: "hacer cola", wrong: "esperar cola", means: "to queue" },
    { right: "prestar atención", wrong: "pagar atención", means: "to pay attention" },
    { right: "cumplir años", wrong: "hacer años", means: "to have a birthday" },
  ],
  en: [
    { right: "make a decision", wrong: "take a decision", means: "tomar una decisión" },
    { right: "do homework", wrong: "make homework", means: "hacer los deberes" },
    { right: "have a shower", wrong: "take a shower bath", means: "ducharse" },
    { right: "make a mistake", wrong: "do a mistake", means: "cometer un error" },
    { right: "pay attention", wrong: "put attention", means: "prestar atención" },
    { right: "miss the bus", wrong: "lose the bus", means: "perder el autobús" },
    { right: "have a good time", wrong: "pass a good time", means: "pasarlo bien" },
    { right: "go for a walk", wrong: "give a walk", means: "dar un paseo" },
  ],
};

// ---------- #9 Word families ----------
export const FAMILIES: Record<C, { root: string; words: [string, string][]; line: string }[]> = {
  es: [
    { root: "trabaj-", words: [["trabajar", "to work"], ["el trabajo", "work, job"], ["el trabajador", "worker"]], line: "El trabajo de un trabajador es trabajar." },
    { root: "viaj-", words: [["viajar", "to travel"], ["el viaje", "trip"], ["el viajero", "traveller"]], line: "Me encanta viajar: el próximo viaje es a Sevilla." },
    { root: "comer / com-", words: [["comer", "to eat"], ["la comida", "food, lunch"], ["el comedor", "dining room"]], line: "Comemos la comida en el comedor." },
    { root: "jug-", words: [["jugar", "to play"], ["el juego", "game"], ["el jugador", "player"]], line: "El jugador juega a un juego nuevo." },
    { root: "cocin-", words: [["cocinar", "to cook"], ["la cocina", "kitchen, cooking"], ["el cocinero", "cook"]], line: "El cocinero cocina en la cocina." },
    { root: "pregunt-", words: [["preguntar", "to ask"], ["la pregunta", "question"], ["preguntón", "nosy"]], line: "No seas preguntón: una pregunta y ya." },
  ],
  en: [
    { root: "work", words: [["to work", "trabajar"], ["a worker", "trabajador"], ["workable", "factible"]], line: "The workers work hard, but is the plan workable?" },
    { root: "travel", words: [["to travel", "viajar"], ["a traveller", "viajero"], ["travel (n.)", "los viajes"]], line: "I love travel: travellers travel light." },
    { root: "teach", words: [["to teach", "enseñar"], ["a teacher", "profesor"], ["teaching", "la enseñanza"]], line: "Teachers teach, and teaching is hard work." },
    { root: "play", words: [["to play", "jugar"], ["a player", "jugador"], ["playful", "juguetón"]], line: "The player plays well and he's very playful." },
    { root: "cook", words: [["to cook", "cocinar"], ["a cook", "cocinero"], ["a cooker", "la cocina (el aparato)"]], line: "Careful: a cook cooks on a cooker." },
    { root: "help", words: [["to help", "ayudar"], ["helpful", "útil, servicial"], ["helpless", "indefenso"]], line: "She was really helpful when I felt helpless." },
  ],
};

// ---------- #15 Marking standards: sample answers at each band ----------
export const STANDARDS: Record<C, { prompt: string; samples: { band: 1 | 2 | 3 | 4; text: string; why: string }[] }[]> = {
  es: [
    { prompt: "Describe tu fin de semana.", samples: [
      { band: 1, text: "Sábado… playa. Bien.", why: "Single words; no verb; the listener has to guess." },
      { band: 2, text: "El sábado voy a la playa. Es bien.", why: "Set phrases; tense slip (voy for fui); 'es bien'." },
      { band: 3, text: "El sábado fui a la playa con mi hermana y comimos paella. Fue muy divertido.", why: "Past tense, a linking word, an opinion; clear." },
      { band: 4, text: "Pues el sábado fui a la playa con mi hermana; hacía un calor horrible, así que nos quedamos en un chiringuito comiendo paella. ¡Lo pasamos genial!", why: "Range, two past tenses, a reason, natural fillers; flows." },
    ] },
    { prompt: "¿Prefieres la ciudad o el campo?", samples: [
      { band: 1, text: "Ciudad. Sí.", why: "One word, no reason." },
      { band: 2, text: "Prefiero la ciudad porque es grande.", why: "A preference and a simple reason." },
      { band: 3, text: "Prefiero la ciudad porque hay más cosas que hacer, pero el campo es más tranquilo.", why: "Reason plus a contrast with 'pero'." },
      { band: 4, text: "La verdad es que depende: para trabajar prefiero la ciudad, pero si tuviera hijos, viviría en el campo, porque es más tranquilo.", why: "Nuance, a conditional, a reason; leads the answer." },
    ] },
  ],
  en: [
    { prompt: "Describe your weekend.", samples: [
      { band: 1, text: "Saturday… beach. Good.", why: "Palabras sueltas; sin verbo; quien escucha tiene que adivinar." },
      { band: 2, text: "On Saturday I go to the beach. Is good.", why: "Frases hechas; fallo de tiempo (go por went); «is good» sin «it»." },
      { band: 3, text: "On Saturday I went to the beach with my sister and we had fish and chips. It was great.", why: "Pasado, un conector, una opinión; claro." },
      { band: 4, text: "Well, on Saturday I went to the beach with my sister; it was boiling, so we ended up in a café having fish and chips. We had a brilliant time!", why: "Variedad, conectores, una consecuencia, muletillas naturales; fluido." },
    ] },
    { prompt: "Would you rather live in a city or the countryside?", samples: [
      { band: 1, text: "City. Yes.", why: "Una palabra, sin razón." },
      { band: 2, text: "I prefer the city because is big.", why: "Una preferencia y una razón simple; falta «it»." },
      { band: 3, text: "I'd rather live in the city because there's more to do, but the countryside is quieter.", why: "Razón y contraste con «but»." },
      { band: 4, text: "Honestly, it depends: for work I'd choose the city, but if I had kids, I'd move to the countryside because it's calmer.", why: "Matiz, condicional, razón; lleva la respuesta." },
    ] },
  ],
};

// ---------- #16 Cross-curricular phrases ----------
export const CROSS: Record<C, Group[]> = {
  es: [
    { head: "➗ Maths", lines: [["Dos más dos son cuatro.", "Two plus two is four."], ["Diez menos tres son siete.", "Ten minus three is seven."], ["Tres por cuatro son doce.", "Three times four is twelve."], ["La mitad de veinte es diez.", "Half of twenty is ten."], ["¿Cuánto es el total?", "What's the total?"]] },
    { head: "🔬 Science", lines: [["El agua hierve a cien grados.", "Water boils at a hundred degrees."], ["Las plantas necesitan luz.", "Plants need light."], ["¿Qué pasa si…?", "What happens if…?"], ["Creo que va a flotar.", "I think it's going to float."], ["Mira los resultados.", "Look at the results."]] },
    { head: "⚽ PE", lines: [["¡Corred!", "Run! (to the group)"], ["Pasa la pelota.", "Pass the ball."], ["En fila, por favor.", "In a line, please."], ["¡A la de tres!", "On three!"], ["Bebed agua.", "Drink some water. (to the group)"]] },
  ],
  en: [
    { head: "➗ Matemáticas", lines: [["Two plus two is four.", "Dos más dos son cuatro."], ["Ten minus three is seven.", "Diez menos tres son siete."], ["Three times four is twelve.", "Tres por cuatro son doce."], ["Half of twenty is ten.", "La mitad de veinte es diez."], ["What's the total?", "¿Cuánto es el total?"]] },
    { head: "🔬 Ciencias", lines: [["Water boils at a hundred degrees.", "El agua hierve a cien grados."], ["Plants need light.", "Las plantas necesitan luz."], ["What happens if…?", "¿Qué pasa si…?"], ["I think it's going to float.", "Creo que va a flotar."], ["Look at the results.", "Mira los resultados."]] },
    { head: "⚽ Educación física", lines: [["Run!", "¡Corred!"], ["Pass the ball.", "Pasa la pelota."], ["Line up, please.", "En fila, por favor."], ["On three!", "¡A la de tres!"], ["Have some water.", "Bebed agua."]] },
  ],
};

// ---------- #17 The Year 6→7 passport ----------
export const PASSPORT: Record<C, string[]> = {
  es: ["I can say hello and my name.", "I can say how old I am.", "I can count to 20.", "I can say what I like and don't like.", "I can name 10 foods.", "I can ask and answer 'how are you?'", "I can say the days of the week.", "I can name colours and animals.", "I can sing one song or chant.", "I can ask for something politely."],
  en: ["Sé saludar y decir mi nombre.", "Sé decir cuántos años tengo.", "Sé contar hasta 20.", "Sé decir qué me gusta y qué no.", "Sé nombrar 10 alimentos.", "Sé preguntar y contestar «how are you?».", "Sé decir los días de la semana.", "Sé nombrar colores y animales.", "Sé cantar una canción o un ritmo.", "Sé pedir algo con educación."],
};

// ---------- #18 Parents' evening (for teachers) ----------
export const PARENTS_EVENING: Record<C, Group[]> = {
  es: [
    { head: "Welcome", lines: [["Buenas tardes, gracias por venir.", "Good evening, thanks for coming."], ["Siéntense, por favor.", "Please take a seat."], ["Soy la profesora de inglés.", "I'm the English teacher."]] },
    { head: "Good news", lines: [["Trabaja muy bien en clase.", "They work very well in class."], ["Ha mejorado mucho este trimestre.", "They've improved a lot this term."], ["Participa mucho.", "They take part a lot."]] },
    { head: "Something to work on", lines: [["Tiene que hablar un poco más en clase.", "They need to speak a bit more in class."], ["A veces le cuesta concentrarse.", "Sometimes they find it hard to concentrate."], ["Sería bueno practicar cinco minutos en casa.", "Five minutes' practice at home would help."]] },
    { head: "Closing", lines: [["¿Tienen alguna pregunta?", "Do you have any questions?"], ["Pueden escribirme cuando quieran.", "You can write to me any time."], ["Gracias, que pasen buena tarde.", "Thank you, have a good evening."]] },
  ],
  en: [
    { head: "Bienvenida", lines: [["Good evening, thanks for coming.", "Buenas tardes, gracias por venir."], ["Please take a seat.", "Siéntense, por favor."], ["I'm the Spanish teacher.", "Soy la profesora de español."]] },
    { head: "Buenas noticias", lines: [["They work really well in class.", "Trabaja muy bien en clase."], ["They've come on a lot this term.", "Ha mejorado mucho este trimestre."], ["They join in a lot.", "Participa mucho."]] },
    { head: "Algo que mejorar", lines: [["They need to speak up a bit more in class.", "Tiene que hablar un poco más en clase."], ["Sometimes they find it hard to focus.", "A veces le cuesta concentrarse."], ["Five minutes' practice at home would really help.", "Cinco minutos de práctica en casa ayudarían mucho."]] },
    { head: "Despedida", lines: [["Have you got any questions?", "¿Tienen alguna pregunta?"], ["Feel free to email me any time.", "Pueden escribirme cuando quieran."], ["Thanks, have a good evening.", "Gracias, que pasen buena tarde."]] },
  ],
};

// ---------- #22 Wallet card ----------
/** Statements only: what the person needs others to know. No doses, no advice. */
export const CARD_ITEMS: { id: string; en: string; es: string }[] = [
  { id: "nuts", en: "I'm allergic to nuts.", es: "Soy alérgico/a a los frutos secos." },
  { id: "peanuts", en: "I'm allergic to peanuts.", es: "Soy alérgico/a a los cacahuetes." },
  { id: "gluten", en: "I can't eat gluten (coeliac).", es: "No puedo comer gluten (soy celíaco/a)." },
  { id: "milk", en: "I can't have milk or dairy.", es: "No puedo tomar leche ni lácteos." },
  { id: "shellfish", en: "I'm allergic to shellfish.", es: "Soy alérgico/a al marisco." },
  { id: "egg", en: "I'm allergic to eggs.", es: "Soy alérgico/a al huevo." },
  { id: "vegetarian", en: "I'm vegetarian: no meat or fish.", es: "Soy vegetariano/a: ni carne ni pescado." },
  { id: "diabetes", en: "I have diabetes.", es: "Tengo diabetes." },
  { id: "epilepsy", en: "I have epilepsy.", es: "Tengo epilepsia." },
  { id: "deaf", en: "I'm deaf or hard of hearing: please face me and speak clearly.", es: "Soy sordo/a o tengo dificultad para oír: míreme y hable con claridad." },
  { id: "inhaler", en: "I carry an inhaler.", es: "Llevo un inhalador." },
  { id: "epipen", en: "I carry an adrenaline pen.", es: "Llevo una pluma de adrenalina." },
];

// ---------- #23 Official offices · #24 Parents abroad ----------
export const OFFICES: Record<C, Group[]> = {
  es: [
    { head: "At the counter", lines: [["Buenos días, tengo cita a las diez.", "Good morning, I have an appointment at ten."], ["¿Dónde se coge número?", "Where do I take a ticket?"], ["Vengo a hacer un trámite.", "I've come to do some paperwork."], ["¿Qué documentos necesito?", "Which documents do I need?"]] },
    { head: "Forms", lines: [["¿Me puede ayudar con este formulario?", "Could you help me with this form?"], ["¿Qué pongo aquí?", "What do I put here?"], ["¿Hace falta una fotocopia?", "Do I need a photocopy?"], ["¿Dónde firmo?", "Where do I sign?"]] },
    { head: "Not sure?", lines: [["No lo he entendido, ¿me lo explica otra vez?", "I didn't understand; could you explain again?"], ["¿Me lo puede escribir?", "Could you write it down for me?"], ["¿Tengo que volver otro día?", "Do I need to come back another day?"]] },
  ],
  en: [
    { head: "En el mostrador", lines: [["Hello, I've got an appointment at ten.", "Buenos días, tengo cita a las diez."], ["Do I need to take a ticket?", "¿Tengo que coger número?"], ["I'm here to sort out some paperwork.", "Vengo a hacer un trámite."], ["Which documents do I need?", "¿Qué documentos necesito?"]] },
    { head: "Formularios", lines: [["Could you help me with this form?", "¿Me puede ayudar con este formulario?"], ["What do I put here?", "¿Qué pongo aquí?"], ["Do you need a copy?", "¿Necesita una copia?"], ["Where do I sign?", "¿Dónde firmo?"]] },
    { head: "¿No lo tienes claro?", lines: [["Sorry, I didn't catch that. Could you explain again?", "Perdone, no lo he entendido. ¿Me lo explica otra vez?"], ["Could you write it down for me?", "¿Me lo puede escribir?"], ["Do I need to come back another day?", "¿Tengo que volver otro día?"]] },
  ],
};
export const PARENTS_ABROAD: Record<C, Group[]> = {
  es: [
    { head: "Talking to the teacher", lines: [["Soy la madre de un alumno de segundo.", "I'm the mother of a pupil in year two."], ["¿Qué tal va en clase?", "How are they getting on in class?"], ["En casa habla poco español; ¿cómo le podemos ayudar?", "They speak little Spanish at home; how can we help?"], ["¿Hay algún problema?", "Is there a problem?"]] },
    { head: "The school office", lines: [["Hoy no viene: está enfermo.", "They're not coming in today: they're ill."], ["Vengo a recogerlo antes, tiene médico.", "I'm collecting them early; they have a doctor's appointment."], ["¿A qué hora es la salida?", "What time do they finish?"]] },
    { head: "Other parents", lines: [["Hola, soy la madre de Leo.", "Hi, I'm Leo's mum."], ["¿Te apuntas al grupo de padres?", "Are you joining the parents' group?"], ["¿Quedamos un día en el parque?", "Shall we meet up at the park one day?"]] },
  ],
  en: [
    { head: "Con la maestra", lines: [["I'm the mum of a child in Year Two.", "Soy la madre de un alumno de segundo."], ["How are they getting on in class?", "¿Qué tal va en clase?"], ["We don't speak much English at home; how can we help?", "En casa hablamos poco inglés; ¿cómo podemos ayudar?"], ["Is there a problem?", "¿Hay algún problema?"]] },
    { head: "La secretaría", lines: [["They won't be in today: they're poorly.", "Hoy no viene: está malito."], ["I'm picking them up early; they've got a doctor's appointment.", "Vengo a recogerlo antes, tiene médico."], ["What time is pick-up?", "¿A qué hora es la salida?"]] },
    { head: "Otros padres", lines: [["Hi, I'm Leo's mum.", "Hola, soy la madre de Leo."], ["Are you in the class WhatsApp group?", "¿Estás en el grupo de WhatsApp de la clase?"], ["Fancy meeting at the park one day?", "¿Quedamos un día en el parque?"]] },
  ],
};
