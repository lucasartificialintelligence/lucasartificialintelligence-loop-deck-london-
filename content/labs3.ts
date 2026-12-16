import type { Lesson, Segment } from "@/lib/types";

/**
 * The third set of labs: the traps Spanish speakers fall into (false friends, silent letters, b and v), the music of
 * London speech (linking, weak forms, question tags, softeners, taking turns), the ear for what you'll really hear
 * (numbers and prices, the phone, voicemail, young London speech, UK words), and six boss battles: one hard gauntlet
 * per habit, for when you think you've got it.
 */

const g = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });
const lab = (id: string, title: string, titleEs: string, goalEs: string, minutes: number, segments: Segment[]): Lesson => ({ id, module: 0, track: "lab", title, titleEs, goalEs, minutes, segments });

export const LAB_FALSE_FRIENDS = lab("lab-false-friends", "False friends", "Falsos amigos", "Las palabras que parecen españolas y no lo son: actually, embarrassed, sensible, library, realise. Decir lo que quieres decir.", 6, [
  g("s01", "Laboratorio de falsos amigos. Palabras que se parecen al español y te traicionan. Diego va a caer en todas; tú no."),
  { id: "p01", kind: "prompt", es: "En realidad, soy de Perú.", answers: [{ text: "Actually I'm from Peru" }], think: 3, tags: ["false-friend"], mistakes: [{ said: "Actually I live in Lima, I mean now", fix: "«Actually» no es «actualmente»: es «en realidad». Actualmente, en inglés, es «at the moment». Actually I'm from Peru.", tag: "false-friend" }] },
  { id: "p02", kind: "prompt", es: "Ahora mismo vivo en Londres.", answers: [{ text: "At the moment I live in London" }, { text: "I'm living in London at the moment" }, { text: "Right now I'm living in London" }], think: 4, tags: ["false-friend", "tense"], mistakes: [{ said: "Actually I live in London", fix: "Para «actualmente», di «at the moment». At the moment I live in London.", tag: "false-friend" }] },
  { id: "p03", kind: "prompt", es: "Qué vergüenza.", answers: [{ text: "I'm so embarrassed" }, { text: "That's so embarrassing" }], think: 3, tags: ["false-friend"], mistakes: [{ said: "I'm so embarrassed, I'm going to have a baby", fix: "Cuidado: «embarrassed» es avergonzado, no embarazada. Embarazada es «pregnant».", tag: "false-friend" }] },
  { id: "p04", kind: "prompt", es: "Es una persona muy sensata.", answers: [{ text: "She's very sensible" }, { text: "He's very sensible" }], think: 3.5, tags: ["false-friend"], mistakes: [{ said: "She's very sensible, she cries a lot", fix: "«Sensible» en inglés es sensata. Sensible, de sentimientos, es «sensitive».", tag: "false-friend" }] },
  { id: "p05", kind: "prompt", es: "¿Hay una biblioteca por aquí?", answers: [{ text: "Is there a library near here" }, { text: "Is there a library around here" }], think: 3.5, tags: ["false-friend", "linking"], tune: "rise", mistakes: [{ said: "Is there a bookshop, a library, to buy books?", fix: "«Library» es biblioteca. La librería, donde compras libros, es «bookshop».", tag: "false-friend" }] },
  { id: "p06", kind: "prompt", es: "No me di cuenta.", answers: [{ text: "I didn't realise" }], think: 2.5, tags: ["false-friend", "tense"], mistakes: [{ said: "I didn't realise the project, I'm sorry", fix: "«Realise» es darse cuenta. Realizar un proyecto es «carry out» o «do».", tag: "false-friend" }] },
  { id: "p07", kind: "prompt", es: "Estoy resfriado.", answers: [{ text: "I've got a cold" }, { text: "I have a cold" }], think: 3, tags: ["false-friend"], mistakes: [{ said: "I'm constipated", fix: "¡Ojo! «Constipated» es estreñido. Resfriado es «I've got a cold».", tag: "false-friend" }] },
  g("s02", "Listo. Una cosa para hoy: antes de usar una palabra que se parece al español, pregúntate si de verdad significa lo mismo."),
]);

export const LAB_LINKING = lab("lab-linking", "Linking: r, w and y", "Unir palabras: r, w e y", "Cómo Londres pega una vocal con la siguiente metiendo una r, una w o una y que no está escrita: far away, go out, I agree.", 6, [
  g("s01", "Cuando una palabra acaba en vocal y la siguiente empieza por vocal, el inglés no se para: mete un sonido puente. Una r, una w o una y."),
  { id: "e01", kind: "peel", fast: "Is i' far-raway? I'll go-wout an' see-yit.", full: "Is it far away? I'll go out and see it.", slow: "Is it – far-r-away? – I'll go-w-out – and see-y-it", es: "¿Está lejos? Saldré a verlo.", askEs: "¿Qué pregunta primero? Di las palabras clave.", anchors: ["far away", "far"], tags: ["linking"] },
  { id: "x01", kind: "xray", fast: "Go-wout", slow: "go – w – out", full: "Go out", es: "Salir", tags: ["linking"] },
  { id: "p01", kind: "prompt", es: "¿Está lejos?", answers: [{ text: "Is it far away" }], think: 2.5, tags: ["linking"], tune: "rise", reset: "Antes: di «far» y sin cortar entra en «away». La r de «far» se oye, como puente: fa-ra-way." },
  { id: "p02", kind: "prompt", es: "Voy a salir.", answers: [{ text: "I'm going out" }, { text: "I'm going to go out" }, { text: "I'm gonna go out", street: true }], think: 2.5, tags: ["linking", "gonna"] },
  { id: "p03", kind: "prompt", es: "Estoy de acuerdo.", answers: [{ text: "I agree" }], think: 2, tags: ["linking"], mistakes: [{ said: "I. Agree.", fix: "Sin pausa: entre «I» y «agree» hay una y que no se escribe. I-yagree." }] },
  { id: "p04", kind: "prompt", es: "Ahora mismo voy.", answers: [{ text: "I'll be there in a minute" }, { text: "I'm on my way" }], think: 3, tags: ["linking"] },
  { id: "p05", kind: "prompt", es: "¿Lo has visto?", answers: [{ text: "Did you see it" }, { text: "Have you seen it" }], think: 2.5, tags: ["linking", "tense"], tune: "rise" },
  { id: "r01", kind: "rhythm", chunk: "is it FAR a-WAY", bpm: 86, tags: ["linking", "stress"] },
  g("s02", "Listo. Hoy, escucha «go out», «see it», «far away»: nunca hay un hueco entre las palabras."),
]);

export const LAB_BLACKOUT = lab("lab-blackout", "Schwa blackout", "Apagón de la schwa", "Entender una frase aunque las palabras pequeñas casi desaparezcan: oír solo las fuertes y reconstruir el resto.", 6, [
  g("s01", "Apagón: en inglés rápido, las palabras pequeñas (a, of, to, for, and) se apagan. Vas a oír solo las fuertes y a reconstruir la frase entera."),
  { id: "d01", kind: "decode", fast: "Cuppa tea 'n' a bi' o' toast?", answers: [{ text: "A cup of tea and a bit of toast" }, { text: "Cup of tea and a bit of toast" }], es: "¿Una taza de té y un poco de tostada?", tags: ["schwa", "weak-form"] },
  { id: "d02", kind: "decode", fast: "Wha' time's i' s'posed t'start?", answers: [{ text: "What time is it supposed to start" }, { text: "What time's it supposed to start" }], es: "¿A qué hora se supone que empieza?", tags: ["schwa", "glottal-t"] },
  { id: "d03", kind: "decode", fast: "Gonna g'down t'the shops f'some milk.", answers: [{ text: "I'm going to go down to the shops for some milk" }, { text: "Going to go down to the shops for some milk" }, { text: "I'm gonna go down to the shops for some milk" }], es: "Voy a bajar a la tienda a por leche.", tags: ["schwa", "weak-form", "gonna"] },
  { id: "r01", kind: "rhythm", chunk: "a CUP of TEA and a BIT of TOAST", bpm: 92, tags: ["schwa", "stress"] },
  { id: "p01", kind: "prompt", es: "¿Una taza de té?", answers: [{ text: "A cup of tea" }, { text: "Cup of tea" }, { text: "Cuppa tea", street: true }], think: 2.5, tags: ["schwa", "weak-form"], tune: "rise" },
  { id: "p02", kind: "prompt", es: "Voy a la tienda a por leche.", answers: [{ text: "I'm going to the shop for some milk" }, { text: "I'm going to the shops for milk" }, { text: "I'm popping to the shop for some milk", street: true }], think: 4, tags: ["schwa", "weak-form", "dark-l"] },
  g("s02", "Listo. Hoy, cuando no entiendas una frase, quédate solo con las palabras fuertes: casi siempre basta."),
]);

export const LAB_SILENT = lab("lab-silent", "Silent letters and moving stress", "Letras mudas y acento que se mueve", "Wednesday, island, receipt, comfortable: lo que no suena. Y photograph, photography: la fuerza que cambia de sitio.", 6, [
  g("s01", "El inglés no se lee como se escribe. Hoy, letras que nadie pronuncia, y palabras de la misma familia con la fuerza en otro sitio."),
  { id: "p01", kind: "prompt", es: "Nos vemos el miércoles.", answers: [{ text: "See you on Wednesday" }, { text: "See you Wednesday" }], think: 2.5, tags: ["silent-letter"], mistakes: [{ said: "See you on Wed-nes-day", fix: "Dos sílabas, sin la d del medio: WENZ-day.", tag: "silent-letter" }] },
  { id: "p02", kind: "prompt", es: "¿Me das el tique, por favor?", answers: [{ text: "Can I have the receipt please" }, { text: "Could I get a receipt please" }], think: 3, tags: ["silent-letter", "polite"], mistakes: [{ said: "Can I have the re-keipt", fix: "La p no suena: ri-SEET.", tag: "silent-letter" }] },
  { id: "p03", kind: "prompt", es: "Este sofá es muy cómodo.", answers: [{ text: "This sofa is really comfortable" }, { text: "This sofa's really comfortable" }], think: 3.5, tags: ["silent-letter", "stress"], mistakes: [{ said: "It's very com-for-TA-ble", fix: "Tres sílabas, fuerza al principio: KUMF-tuh-bl.", tag: "silent-letter" }] },
  { id: "p04", kind: "prompt", es: "Es una isla preciosa.", answers: [{ text: "It's a beautiful island" }, { text: "It's a lovely island" }], think: 3, tags: ["silent-letter"], mistakes: [{ said: "It's a beautiful is-land", fix: "La s no suena: AI-lund.", tag: "silent-letter" }] },
  { id: "x01", kind: "xray", fast: "PHOtograph, phoTOgraphy, photoGRAPHic", slow: "PHO – to – graph · pho – TO – gra – phy · pho – to – GRA – phic", full: "photograph, photography, photographic", es: "fotografía (la foto), fotografía (el arte), fotográfico", tags: ["stress"] },
  { id: "p05", kind: "prompt", es: "Me encanta la fotografía.", answers: [{ text: "I love photography" }], think: 2.5, tags: ["stress", "cognate"], mistakes: [{ said: "I love PHO-to-gra-phy", fix: "La fuerza salta a la segunda: pho-TO-graphy.", tag: "stress" }] },
  { id: "p06", kind: "prompt", es: "Estudio economía.", answers: [{ text: "I study economics" }, { text: "I'm studying economics" }], think: 3, tags: ["stress", "cognate", "e-before-s"], mistakes: [{ said: "I estudy e-CO-no-mics", fix: "Sin e delante de la s, y la fuerza en NOM: eco-NOM-ics.", tag: "stress" }] },
  g("s02", "Listo. Hoy, cuando oigas una palabra larga parecida al español, escucha dónde cae la fuerza: casi nunca donde la pondrías tú."),
]);

export const LAB_TAGS = lab("lab-tags", "Question tags", "Las coletillas: isn't it?", "It's cold, isn't it? You're from Spain, aren't you? Oír si te preguntan o solo charlan, por la melodía, y usarlas.", 6, [
  g("s01", "Los británicos terminan muchas frases con una coletilla: isn't it, aren't you, don't you. Si la voz baja, solo está charlando y espera que digas que sí. Si sube, de verdad pregunta."),
  { id: "t01", kind: "subtext", line: "Lovely day, isn't it?", voice: "local", saidEs: "Qué día tan bonito, ¿no es así?", meantEs: "Solo es charla: di «yeah, gorgeous» y sigue.", tune: "fall", tags: ["polite"] },
  { id: "t02", kind: "subtext", line: "You're not from round here, are you?", voice: "local", saidEs: "No eres de aquí, ¿verdad?", meantEs: "Pregunta de verdad, con curiosidad: dile de dónde eres.", tune: "rise", tags: ["polite"] },
  { id: "p01", kind: "prompt", es: "Hace frío, ¿eh?", answers: [{ text: "It's cold isn't it" }, { text: "It's freezing isn't it" }, { text: "Cold innit", street: true }], think: 3, tags: ["polite", "glottal-t"], tune: "fall" },
  { id: "p02", kind: "prompt", es: "Eres de Madrid, ¿no?", answers: [{ text: "You're from Madrid aren't you" }], think: 3.5, tags: ["polite", "linking"], tune: "rise" },
  { id: "p03", kind: "prompt", es: "No hablas español, ¿verdad?", answers: [{ text: "You don't speak Spanish do you" }], think: 4, tags: ["polite", "e-before-s"], tune: "rise", mistakes: [{ said: "You don't speak Spanish, isn't it?", fix: "La coletilla copia el verbo: don't speak, do you.", tag: "polite" }] },
  { id: "p04", kind: "prompt", es: "Ha sido una semana larga, ¿eh?", answers: [{ text: "It's been a long week hasn't it" }, { text: "It's been a long week innit", street: true }], think: 4, tags: ["polite", "tense"], tune: "fall" },
  g("s02", "Listo. Hoy, escucha si la coletilla baja o sube. Si baja, basta con «yeah»."),
]);

export const LAB_SOFT = lab("lab-soft", "Softeners: just, a bit, I was wondering", "Suavizar: just, a bit, I was wondering", "Pedir, quejarte y decir que no a la británica: con just, a bit, I was wondering y would you mind.", 6, [
  g("s01", "En Londres, lo directo suena brusco. Se suaviza todo: un «just», un «a bit», un «I was wondering». No es falsedad: es el tono normal."),
  { id: "t01", kind: "subtext", line: "It's a bit loud in here, isn't it?", voice: "local", saidEs: "Hay un poco de ruido aquí, ¿no?", meantEs: "Por favor, baja la música.", tune: "fall", tags: ["polite"] },
  { id: "p01", kind: "prompt", es: "Me preguntaba si podría salir antes hoy.", answers: [{ text: "I was wondering if I could leave early today" }, { text: "I was just wondering if I could leave a bit early today" }], think: 5, tags: ["polite", "tense"], grow: [{ es: "Me preguntaba si podría salir un poco antes hoy, si no es molestia.", answers: [{ text: "I was wondering if I could leave a bit early today if that's okay" }] }] },
  { id: "p02", kind: "prompt", es: "¿Te importaría cerrar la ventana?", answers: [{ text: "Would you mind closing the window" }, { text: "Would you mind shutting the window" }], think: 3.5, tags: ["polite", "linking"], tune: "fall-rise" },
  { id: "p03", kind: "prompt", es: "Esto está un poco frío.", answers: [{ text: "This is a bit cold" }, { text: "This is a little bit cold" }, { text: "Sorry this is a bit cold" }], think: 3, tags: ["polite", "dark-l"], mistakes: [{ said: "This is cold. Change it.", fix: "Así suena a orden. Suavízalo: sorry, this is a bit cold.", tag: "polite" }] },
  { id: "p04", kind: "prompt", es: "No estoy seguro de que eso esté del todo bien.", answers: [{ text: "I'm not sure that's quite right" }, { text: "I'm not sure that's right" }], think: 4, tags: ["polite", "glottal-t"] },
  { id: "p05", kind: "prompt", es: "Solo una pregunta rápida.", answers: [{ text: "Just a quick question" }], think: 2.5, tags: ["polite"] },
  g("s02", "Listo. Hoy, cuenta cuántas veces oyes «just» y «a bit» en una conversación británica."),
]);

export const LAB_TURNS = lab("lab-turns", "Taking turns: cutting in and being cut off", "Turnos: interrumpir y que te interrumpan", "Entrar en una conversación rápida sin parecer brusco, ceder la palabra y retomar lo tuyo cuando te cortan.", 6, [
  g("s01", "En una conversación rápida, si esperas un silencio perfecto, no hablas nunca. Hoy: cómo entrar, cómo ceder y cómo retomar."),
  { id: "p01", kind: "prompt", es: "Perdona que te interrumpa, pero…", answers: [{ text: "Sorry to interrupt but" }, { text: "Sorry to jump in but" }], think: 3, tags: ["polite", "glottal-t"] },
  { id: "st01", kind: "street", line: "Oh sorry, you go.", hintEs: "Habéis hablado a la vez y te cede la palabra. Dile que no, que siga él.", answers: [{ text: "No no you go" }, { text: "No go on" }, { text: "Sorry go ahead" }], keys: [["go", "ahead", "after"]], good: "Ha, alright. I was just gonna say the last train's at midnight.", retry: "Sorry, what were you saying?", think: 2.5, tags: ["polite"] },
  { id: "st02", kind: "street", line: "Anyway, so I was telling Dan about the flat, and he reckons…", hintEs: "Te han cortado hace un momento. Retoma lo tuyo con educación: «como iba diciendo…».", answers: [{ text: "Sorry as I was saying" }, { text: "Sorry just to finish what I was saying" }, { text: "As I was saying" }], keys: [["saying", "finish", "said"]], good: "Oh sorry, go on, go on.", retry: "Sorry, did you want to say something?", think: 3.5, tags: ["polite", "tense"] },
  { id: "p02", kind: "prompt", es: "Volviendo a lo que decías…", answers: [{ text: "Going back to what you were saying" }, { text: "Back to what you were saying" }], think: 4, tags: ["polite", "tense"] },
  { id: "p03", kind: "prompt", es: "Perdona, sigue.", answers: [{ text: "Sorry go on" }, { text: "Sorry carry on" }], think: 2, tags: ["polite"] },
  g("s02", "Listo. Hoy, escucha cómo los británicos se pisan y se ceden la palabra: sorry, go on; no, you go."),
]);

export const LAB_NUMBERS = lab("lab-numbers", "Numbers, prices and postcodes", "Números, precios y códigos postales", "Three pound fifty, thirteen o thirty, SE1, un número de móvil y una fecha: oírlos a la primera y decirlos claros.", 7, [
  g("s01", "Los números en la calle van rápido. Precios sin «pounds» al final, el cero que se dice «oh», y códigos postales con letras."),
  { id: "m01", kind: "pair", a: { en: "It's thirteen pounds", es: "son trece libras" }, b: { en: "It's thirty pounds", es: "son treinta libras" }, tags: ["stress", "th"] },
  { id: "m02", kind: "pair", a: { en: "Platform fifteen", es: "andén quince" }, b: { en: "Platform fifty", es: "andén cincuenta" }, tags: ["stress"] },
  { id: "d01", kind: "decode", fast: "Tha's three fifty, please.", answers: [{ text: "That's three fifty please" }, { text: "That's three pounds fifty please" }], es: "Son tres libras con cincuenta, por favor.", tags: ["glottal-t", "th"] },
  { id: "d02", kind: "decode", fast: "It's oh-seven-seven-double-oh, one-two-three, four-five-six.", answers: [{ text: "Oh seven seven double oh one two three four five six" }, { text: "07700 123456" }], es: "Es el 07700 123456.", tags: ["linking"] },
  { id: "p01", kind: "prompt", es: "Son dos libras con cincuenta.", answers: [{ text: "It's two pounds fifty" }, { text: "It's two fifty" }, { text: "Two fifty" }], think: 3, tags: ["final-s"] },
  { id: "p02", kind: "prompt", es: "Mi código postal es SE1 7PB.", answers: [{ text: "My postcode is SE1 7PB" }, { text: "My postcode is S E one seven P B" }], think: 5, tags: ["e-before-s"] },
  { id: "p03", kind: "prompt", es: "El trece, no el treinta.", answers: [{ text: "Thirteen not thirty" }, { text: "Thirteen, not thirty" }], think: 3, tags: ["stress", "th"], reset: "Antes: thir-TEEN, con la fuerza al final y la ee larga. THIR-ty, con la fuerza al principio." },
  { id: "p04", kind: "prompt", es: "Nací el veintitrés de mayo.", answers: [{ text: "I was born on the twenty third of May" }, { text: "My birthday's the twenty third of May" }], think: 4.5, tags: ["th", "tense"] },
  g("s02", "Listo. Hoy, cuando oigas un precio, fíjate en que casi nunca dicen «pounds» al final: «three fifty»."),
]);

export const LAB_REPLY = lab("lab-reply", "Hear it, answer it", "Oír y contestar al momento", "Las frases que te dicen veinte veces al día en Londres y la respuesta natural, sin pensar: you alright?, cheers, sorry!", 6, [
  g("s01", "Respuestas de reflejo. Un londinense te dice algo corto; tú contestas lo que diría un londinense, al momento. Sin traducir."),
  { id: "st01", kind: "street", line: "You alright?", hintEs: "No es una pregunta de salud: es un hola. Contesta «sí, bien, ¿y tú?».", meaningEs: "¿Qué tal? (un saludo)", answers: [{ text: "Yeah not bad you" }, { text: "Yeah good thanks you" }, { text: "Yeah fine and you" }], keys: [["yeah", "good", "fine", "not bad", "alright"]], good: "Yeah, can't complain.", retry: "Alright?", think: 2, tags: ["polite"] },
  { id: "st02", kind: "street", line: "Cheers, mate.", hintEs: "Te da las gracias. Contesta «de nada» a la londinense.", answers: [{ text: "No worries" }, { text: "No problem" }, { text: "You're welcome" }], keys: [["worries", "problem", "welcome", "pleasure"]], good: "Have a good one.", retry: "Cheers!", think: 2, tags: ["polite"] },
  { id: "st03", kind: "street", line: "Oh, sorry!", hintEs: "Alguien te ha rozado y se disculpa. Dile que no pasa nada.", answers: [{ text: "No you're fine" }, { text: "No worries" }, { text: "That's alright" }], keys: [["fine", "worries", "alright", "okay"]], good: "Sorry, sorry.", retry: "Sorry about that!", think: 2, tags: ["polite"] },
  { id: "st04", kind: "street", line: "What you up to this weekend?", hintEs: "¿Qué haces este finde? Di una cosa que vas a hacer.", answers: [{ text: "Not much just relaxing" }, { text: "I'm going to see some friends" }, { text: "I'm gonna see some friends" }], keys: [["going", "gonna", "not much", "nothing", "seeing", "see", "work", "relax"]], good: "Nice one.", retry: "Got any plans this weekend?", think: 3.5, tags: ["gonna"] },
  { id: "st05", kind: "street", line: "D'you want a hand with that?", hintEs: "¿Te echo una mano? Acepta con educación.", answers: [{ text: "Oh yes please that'd be great" }, { text: "That would be lovely thanks" }, { text: "Yeah go on thanks" }], keys: [["please", "thanks", "thank", "great", "lovely"]], good: "No bother.", retry: "Want some help?", think: 2.5, tags: ["polite"] },
  { id: "st06", kind: "street", line: "Have a good one!", hintEs: "Se despide deseándote un buen día. Contesta lo mismo.", answers: [{ text: "You too" }, { text: "Cheers you too" }], keys: [["you too", "too", "cheers"]], good: "Ta-ra!", retry: "Have a good day!", think: 1.5, tags: ["polite"] },
  g("s02", "Listo. Hoy, cuando alguien te diga «you alright?», contesta antes de pensar: «yeah, not bad, you?»."),
]);

export const LAB_PHONE = lab("lab-phone", "The phone and voicemail", "Por teléfono y en el buzón", "Llamar, deletrear tu nombre, pedir que repitan cuando se corta y entender un mensaje de voz rápido.", 7, [
  g("s01", "Por teléfono no ves la boca de nadie: es lo más difícil. Hoy, una llamada entera y dos mensajes de voz."),
  { id: "st01", kind: "street", line: "Hiya, who's calling, please?", hintEs: "Pregunta quién llama. Di tu nombre y que llamas por la habitación.", answers: [{ text: "Hi it's Carla I'm calling about the room" }, { text: "Hello this is Carla I'm ringing about the room" }], keys: [["it's", "this is", "my name"], ["room", "flat", "calling", "ringing"]], good: "Oh hi Carla. How d'you spell your surname?", retry: "Sorry, who's this?", think: 4, tags: ["linking"] },
  { id: "st02", kind: "street", line: "How d'you spell your surname?", hintEs: "Deletrea tu apellido, letra a letra.", answers: [{ text: "G A R C I A" }, { text: "It's G A R C I A" }], keys: [["a", "e", "i", "o", "r", "s", "g", "c"]], good: "Lovely, got it.", retry: "Sorry, could you spell that again?", think: 6, tags: ["e-before-s"] },
  { id: "p01", kind: "prompt", es: "Perdona, se corta. ¿Puedes repetirlo?", answers: [{ text: "Sorry you're breaking up can you say that again" }, { text: "Sorry you're breaking up could you repeat that" }], think: 5, tags: ["polite", "linking"] },
  { id: "p02", kind: "prompt", es: "¿Te puedo llamar luego?", answers: [{ text: "Can I call you back later" }, { text: "Can I ring you back later" }], think: 3.5, tags: ["polite", "dark-l"], tune: "rise" },
  { id: "p03", kind: "prompt", es: "¿Le puedo dejar un mensaje?", answers: [{ text: "Can I leave a message" }, { text: "Could I leave a message" }], think: 3, tags: ["polite"] },
  { id: "v01", kind: "decode", fast: "Hiya, it's Sam from the agency, jus' callin' t'say the viewing's moved t'Thursday at four. Gimme a ring back. Ta.", answers: [{ text: "The viewing has moved to Thursday at four" }, { text: "The viewing is on Thursday at four" }, { text: "Thursday at four" }], es: "La visita al piso se ha cambiado al jueves a las cuatro; que le devuelvas la llamada.", tags: ["glottal-t", "weak-form"] },
  { id: "v02", kind: "decode", fast: "Ah, hi, it's the surgery. Your appointment tomorrow's been cancelled, sorry. Call us t'rebook.", answers: [{ text: "The appointment tomorrow has been cancelled" }, { text: "My appointment tomorrow is cancelled" }], es: "Han cancelado tu cita de mañana; llama para pedir otra.", tags: ["tense", "weak-form"] },
  g("s02", "Listo. Por teléfono, pedir que repitan es normal: «sorry, you're breaking up» no ofende a nadie."),
]);

export const LAB_MLE = lab("lab-mle", "Young London: understanding MLE", "El Londres joven: entender el MLE", "Entender el inglés multicultural de Londres que oirás en el bus y en el instituto: innit, bare, peak, allow it. Para entenderlo, no para imitarlo.", 6, [
  g("s01", "El inglés multicultural de Londres, el MLE, lo hablan muchos jóvenes de la ciudad, de todos los orígenes. Es una forma de hablar con sus propias reglas, no un inglés mal hablado. Hoy solo vas a entenderlo; no hace falta que lo uses."),
  { id: "d01", kind: "decode", fast: "It's bare cold today, innit.", answers: [{ text: "It's very cold today isn't it" }, { text: "It's really cold today isn't it" }], es: "Hace muchísimo frío hoy, ¿eh? (bare = muy, mucho).", tags: ["glottal-t"] },
  { id: "d02", kind: "decode", fast: "Missed the bus by like two seconds. Tha's peak, man.", answers: [{ text: "I missed the bus by two seconds that's bad luck" }, { text: "That's unlucky" }, { text: "That's bad luck" }], es: "He perdido el bus por dos segundos. Qué mala suerte (peak = mala suerte, faena).", tags: ["glottal-t"] },
  { id: "d03", kind: "decode", fast: "Allow it, bruv, it's not tha' deep.", answers: [{ text: "Forget it it's not that serious" }, { text: "Stop it it's not that serious" }, { text: "Leave it it's not a big deal" }], es: "Déjalo, tío, no es para tanto.", tags: ["glottal-t", "th"] },
  { id: "d04", kind: "decode", fast: "You comin' or wha'? We're link'n' up at six.", answers: [{ text: "Are you coming we're meeting up at six" }, { text: "Are you coming we're meeting at six" }], es: "¿Vienes o qué? Quedamos a las seis (link up = quedar).", tags: ["glottal-t", "final-consonant"] },
  { id: "d05", kind: "decode", fast: "Say less, I'm on my way.", answers: [{ text: "Okay I'm on my way" }, { text: "Got it I'm on my way" }, { text: "Understood I'm coming" }], es: "Entendido, ya voy (say less = no digas más, entendido).", tags: ["linking"] },
  g("s02", "Listo. Si oyes esto en el bus, ya sabes lo que significa. Para hablar tú, el inglés claro de las lecciones vale en todas partes."),
]);

export const LAB_UKUS = lab("lab-ukus", "UK words, not US words", "Palabras británicas, no americanas", "Flat, queue, lift, chips, crisps, trainers, the bill: lo que se dice en Londres cuando lo que aprendiste era americano.", 6, [
  g("s01", "Mucho inglés de series es americano. En Londres te entenderán igual, pero estas palabras te harán sonar de aquí."),
  { id: "p01", kind: "prompt", es: "Estoy buscando un piso.", answers: [{ text: "I'm looking for a flat" }], think: 3, tags: ["linking"], mistakes: [{ said: "I'm looking for an apartment", fix: "Se entiende, pero en Londres es «flat». I'm looking for a flat." }] },
  { id: "p02", kind: "prompt", es: "¿Es esta la cola?", answers: [{ text: "Is this the queue" }], think: 2.5, tags: ["linking"], tune: "rise", mistakes: [{ said: "Is this the line?", fix: "En Londres, la cola es «queue», y se respeta muchísimo. Is this the queue?" }] },
  { id: "p03", kind: "prompt", es: "Unas patatas fritas y una bolsa de patatas de bolsa.", answers: [{ text: "Some chips and a packet of crisps" }, { text: "Chips and a bag of crisps" }], think: 4.5, tags: ["final-s", "e-before-s"], mistakes: [{ said: "Some fries and a bag of chips", fix: "En Londres, «chips» son las fritas calientes y «crisps» las de bolsa." }] },
  { id: "p04", kind: "prompt", es: "¿Nos traes la cuenta, por favor?", answers: [{ text: "Could we have the bill please" }, { text: "Can we get the bill please" }], think: 3.5, tags: ["polite", "dark-l"], mistakes: [{ said: "Can we have the check please?", fix: "En un restaurante de Londres, «the bill»." }] },
  { id: "p05", kind: "prompt", es: "Me he comprado unas zapatillas nuevas.", answers: [{ text: "I've bought some new trainers" }, { text: "I bought some new trainers" }], think: 3.5, tags: ["tense", "final-s"], mistakes: [{ said: "I bought new sneakers", fix: "En Londres, «trainers»." }] },
  { id: "p06", kind: "prompt", es: "Cogemos el ascensor.", answers: [{ text: "Let's take the lift" }, { text: "Let's get the lift" }], think: 2.5, tags: ["final-consonant"], mistakes: [{ said: "Let's take the elevator", fix: "En Londres, «lift»." }] },
  g("s02", "Listo. Hoy, si ves una serie británica, apunta mentalmente: flat, queue, lift, bill."),
]);

export const LAB_COULDVE = lab("lab-couldve", "Could've, should've, would've", "Could've, should've, would've", "Lo que podrías, deberías o habrías hecho: cómo suena de verdad (coulda, shoulda) y cómo decirlo.", 6, [
  g("s01", "Could have, should have, would have: casi nunca se dicen enteros. Suenan «could-uv», y rápido, «coulda»."),
  { id: "x01", kind: "xray", fast: "You should've told me", slow: "you – should-uv – told me", full: "You should have told me", es: "Me lo tendrías que haber dicho", tags: ["weak-form", "tense"] },
  { id: "p01", kind: "prompt", es: "Me lo tendrías que haber dicho.", answers: [{ text: "You should have told me" }, { text: "You should've told me" }], think: 3.5, tags: ["weak-form", "tense", "dark-l"], mistakes: [{ said: "You should told me", fix: "Falta el «have», aunque suene pequeño: should-uv told me.", tag: "weak-form" }] },
  { id: "p02", kind: "prompt", es: "Podría haber ido, pero estaba cansado.", answers: [{ text: "I could have gone but I was tired" }, { text: "I could've gone but I was tired" }], think: 4.5, tags: ["weak-form", "tense"] },
  { id: "p03", kind: "prompt", es: "Habría venido si me lo hubieras dicho.", answers: [{ text: "I would have come if you'd told me" }, { text: "I would've come if you'd told me" }, { text: "I would have come if you had told me" }], think: 5.5, tags: ["weak-form", "tense"] },
  { id: "d01", kind: "decode", fast: "Shoulda left earlier, innit.", answers: [{ text: "I should have left earlier" }, { text: "We should have left earlier" }], es: "Tendríamos que haber salido antes.", tags: ["weak-form"] },
  g("s02", "Listo. Hoy, caza un «should've» o un «could've» en una serie: casi nunca suena el «have» entero."),
]);

export const LAB_WEAK = lab("lab-weak", "Weak forms and prepositions at the end", "Formas débiles y preposiciones al final", "To, for, can y of se encogen en medio de la frase, pero suenan enteras al final: who are you waiting FOR?", 6, [
  g("s01", "Palabras como «for», «to» o «can» tienen dos formas: la débil en medio de la frase, «fuh», y la fuerte cuando acaban la frase: «for»."),
  { id: "m01", kind: "pair", a: { en: "I can go", es: "puedo ir" }, b: { en: "I can't go", es: "no puedo ir" }, tags: ["weak-form", "glottal-t"] },
  { id: "p01", kind: "prompt", es: "¿A quién esperas?", answers: [{ text: "Who are you waiting for" }], think: 3, tags: ["weak-form", "glottal-t"], tune: "fall", mistakes: [{ said: "For who are you waiting?", fix: "En inglés la preposición se va al final, y ahí suena fuerte: who are you waiting FOR?", tag: "weak-form" }] },
  { id: "p02", kind: "prompt", es: "¿De dónde eres?", answers: [{ text: "Where are you from" }], think: 2, tags: ["weak-form"], tune: "fall" },
  { id: "p03", kind: "prompt", es: "¿Para qué es esto?", answers: [{ text: "What's this for" }, { text: "What is this for" }], think: 2.5, tags: ["weak-form", "th"], tune: "fall" },
  { id: "p04", kind: "prompt", es: "Puedo venir a las dos.", answers: [{ text: "I can come at two" }], think: 3, tags: ["weak-form", "schwa"], reset: "Antes: «can» en medio de la frase suena «kn», casi sin vocal. «Can't» se alarga: kaant." },
  { id: "p05", kind: "prompt", es: "Voy a por un café.", answers: [{ text: "I'm going for a coffee" }, { text: "I'm going to get a coffee" }, { text: "I'm gonna get a coffee", street: true }], think: 3, tags: ["weak-form", "schwa", "gonna"] },
  g("s02", "Listo. Hoy, escucha «can» y «can't»: la diferencia está en la vocal, larga o casi muda."),
]);

export const LAB_PHRASAL = lab("lab-phrasal", "Everyday phrasal verbs", "Verbos con partícula de cada día", "Sort out, pick up, run out of, put off, turn up, look after: los verbos que Londres usa en vez de las palabras «cultas».", 7, [
  g("s01", "Donde tú dirías «solucionar» o «recoger», un londinense dice «sort out» o «pick up». Hoy, los ocho más útiles."),
  { id: "p01", kind: "prompt", es: "Yo lo soluciono.", answers: [{ text: "I'll sort it out" }], think: 2.5, tags: ["linking", "glottal-t"], mistakes: [{ said: "I'll solution it", fix: "Solucionar, en Londres: sort out. I'll sort it out." }] },
  { id: "p02", kind: "prompt", es: "Te recojo a las ocho.", answers: [{ text: "I'll pick you up at eight" }], think: 3, tags: ["linking", "glottal-t"] },
  { id: "p03", kind: "prompt", es: "Nos hemos quedado sin leche.", answers: [{ text: "We've run out of milk" }, { text: "We've run out of milk again" }], think: 3.5, tags: ["linking", "tense", "dark-l"] },
  { id: "p04", kind: "prompt", es: "Lo sigo dejando para luego.", answers: [{ text: "I keep putting it off" }], think: 3.5, tags: ["linking", "glottal-t"] },
  { id: "p05", kind: "prompt", es: "No se presentó.", answers: [{ text: "He didn't turn up" }, { text: "She didn't turn up" }, { text: "He didn't show up" }], think: 3, tags: ["linking", "tense"] },
  { id: "p06", kind: "prompt", es: "¿Puedes cuidar de mi perro el finde?", answers: [{ text: "Can you look after my dog this weekend" }, { text: "Could you look after my dog at the weekend" }], think: 4.5, tags: ["polite", "linking"], tune: "rise" },
  { id: "p07", kind: "prompt", es: "Me llevo bien con mis compañeros de piso.", answers: [{ text: "I get on well with my flatmates" }, { text: "I get on with my flatmates" }], think: 4, tags: ["linking", "glottal-t"] },
  { id: "p08", kind: "prompt", es: "Lo he dejado. Ya no fumo.", answers: [{ text: "I've given up I don't smoke any more" }, { text: "I gave up I don't smoke anymore" }], think: 4.5, tags: ["tense", "e-before-s"] },
  g("s02", "Listo. Hoy, escucha la partícula al final (up, out, off): ahí está el significado."),
]);

/** Boss battles: one per habit, hard sentences back to back, then a street turn that needs it. */
const boss = (id: string, habit: string, titleEs: string, goalEs: string, segments: Segment[]): Lesson =>
  lab(id, `Boss battle: ${habit}`, `Jefe final: ${titleEs}`, goalEs, 6, [g("b00", `Jefe final: ${titleEs}. Frases difíciles, una detrás de otra. Si sacas un 80 en todas, este hábito es tuyo.`), ...segments, g("b99", "Fin del jefe final. Mira tu nota: si alguna frase quedó por debajo de 80, vuelve mañana, solo a por esa.")]);

export const BOSS_TH = boss("boss-th", "th", "la th", "Think, three, the, those, Thursday: la lengua entre los dientes, sin convertirla en t, d, s ni f.", [
  { id: "p01", kind: "prompt", es: "Creo que son las tres y treinta.", answers: [{ text: "I think it's three thirty" }], think: 3.5, tags: ["th"], reset: "Antes: punta de la lengua entre los dientes, y sopla. Sin tocar el paladar." },
  { id: "p02", kind: "prompt", es: "Esos tres son mis hermanos.", answers: [{ text: "Those three are my brothers" }], think: 3.5, tags: ["th"] },
  { id: "p03", kind: "prompt", es: "Gracias por todo el jueves.", answers: [{ text: "Thanks for everything on Thursday" }], think: 4, tags: ["th"] },
  { id: "p04", kind: "prompt", es: "Eso es lo que pensaba.", answers: [{ text: "That's what I thought" }], think: 3, tags: ["th", "glottal-t"] },
  { id: "st01", kind: "street", line: "What's the date today?", hintEs: "¿Qué día es hoy? Di el jueves trece.", answers: [{ text: "It's Thursday the thirteenth" }, { text: "Thursday the thirteenth" }], keys: [["thursday", "thirteenth", "thirtieth", "third"]], good: "Cheers. Thought so.", retry: "Sorry, what's the date?", think: 3.5, tags: ["th"] },
]);
export const BOSS_T = boss("boss-t", "the London t", "la t de Londres", "Bottle of water, a bit of a lot: la t cortada en la garganta en frases seguidas, sin perder el ritmo.", [
  { id: "p01", kind: "prompt", es: "Una botella de agua, por favor.", answers: [{ text: "A bottle of water please" }, { text: "A bo'le of wa'er please", street: true }], think: 3, tags: ["glottal-t"] },
  { id: "p02", kind: "prompt", es: "Un poco, no mucho.", answers: [{ text: "A little bit not a lot" }, { text: "Just a bit not a lot" }], think: 3, tags: ["glottal-t", "dark-l"] },
  { id: "p03", kind: "prompt", es: "No te preocupes, está bien.", answers: [{ text: "Don't worry it's alright" }, { text: "Don't worry it's fine" }], think: 3, tags: ["glottal-t"] },
  { id: "p04", kind: "prompt", es: "¿Qué estás tomando?", answers: [{ text: "What are you getting" }, { text: "What are you having" }], think: 3, tags: ["glottal-t", "linking"] },
  { id: "st01", kind: "street", line: "Wha' can I ge' you?", hintEs: "¿Qué te pongo? Pide una botella de agua y un poco de hielo.", answers: [{ text: "A bottle of water and a bit of ice please" }, { text: "Can I get a bottle of water with a bit of ice" }], keys: [["water"], ["ice", "bottle"]], good: "Lovely, coming up.", retry: "Sorry, what was that?", think: 4, tags: ["glottal-t"] },
]);
export const BOSS_H = boss("boss-h", "h", "la h", "Hungry, happy, help, here, hotel: solo aire, nunca jota, y muda en hour y honest.", [
  { id: "p01", kind: "prompt", es: "Tengo hambre y estoy feliz.", answers: [{ text: "I'm hungry and I'm happy" }, { text: "I'm hungry and happy" }], think: 3, tags: ["silent-h"] },
  { id: "p02", kind: "prompt", es: "¿Me puedes ayudar aquí?", answers: [{ text: "Can you help me here" }, { text: "Could you help me here" }], think: 3, tags: ["silent-h"] },
  { id: "p03", kind: "prompt", es: "El hotel está a una hora.", answers: [{ text: "The hotel is an hour away" }, { text: "The hotel's an hour away" }], think: 3.5, tags: ["silent-h"] },
  { id: "p04", kind: "prompt", es: "Sinceramente, él tiene razón.", answers: [{ text: "Honestly he's right" }, { text: "To be honest he's right" }], think: 3, tags: ["silent-h"] },
  { id: "st01", kind: "street", line: "How long have you been here?", hintEs: "¿Cuánto llevas aquí? Di media hora.", answers: [{ text: "About half an hour" }, { text: "Half an hour" }], keys: [["half", "hour"]], good: "Ha, me too.", retry: "Sorry, how long?", think: 3, tags: ["silent-h"] },
]);
export const BOSS_BV = boss("boss-bv", "b and v", "la b y la v", "Very, vote, berry, best, I love it: la v con los dientes en el labio y la b con los dos labios. Nada de mezclarlas.", [
  { id: "m01", kind: "pair", a: { en: "Very good", es: "muy bien" }, b: { en: "Berry good", es: "una baya buena" }, tags: ["b-v"] },
  { id: "m02", kind: "pair", a: { en: "I need a vet", es: "necesito un veterinario" }, b: { en: "I need a bet", es: "necesito una apuesta" }, tags: ["b-v"] },
  { id: "p01", kind: "prompt", es: "Muy bien, me encanta.", answers: [{ text: "Very good I love it" }, { text: "Very nice I love it" }], think: 3, tags: ["b-v"], reset: "Antes: muerde suave el labio de abajo con los dientes de arriba y di «vvvv», que vibre. Para la b, junta los dos labios." },
  { id: "p02", kind: "prompt", es: "Vivo en una casa muy grande.", answers: [{ text: "I live in a very big house" }], think: 3.5, tags: ["b-v", "silent-h"] },
  { id: "p03", kind: "prompt", es: "El mejor vídeo de la semana.", answers: [{ text: "The best video of the week" }], think: 3, tags: ["b-v", "th"] },
  { id: "p04", kind: "prompt", es: "Voy a votar.", answers: [{ text: "I'm going to vote" }, { text: "I'm gonna vote", street: true }], think: 2.5, tags: ["b-v", "gonna"] },
]);
export const BOSS_S = boss("boss-s", "s without e", "la s sin e", "Spain, speak, street, Stratford, student: empezar directo en la s, sin la e española delante.", [
  { id: "p01", kind: "prompt", es: "Soy estudiante. Hablo español.", answers: [{ text: "I'm a student I speak Spanish" }], think: 3.5, tags: ["e-before-s"], reset: "Antes: sisea una s larga, ssss, y sin parar entra en la palabra. Nada de e delante." },
  { id: "p02", kind: "prompt", es: "Vivo en una calle tranquila en Stratford.", answers: [{ text: "I live on a quiet street in Stratford" }], think: 4, tags: ["e-before-s", "silent-h"] },
  { id: "p03", kind: "prompt", es: "Para aquí, por favor.", answers: [{ text: "Stop here please" }, { text: "Could you stop here please" }], think: 2.5, tags: ["e-before-s"] },
  { id: "p04", kind: "prompt", es: "Espera, es muy especial.", answers: [{ text: "Wait it's very special" }, { text: "Hang on it's really special" }], think: 3, tags: ["e-before-s", "b-v"] },
  { id: "st01", kind: "street", line: "Where d'you study?", hintEs: "¿Dónde estudias? Di en una escuela de Stratford.", answers: [{ text: "I study at a school in Stratford" }, { text: "At a school in Stratford" }], keys: [["school", "stratford", "study"]], good: "Oh nice, near the station?", retry: "Sorry, where do you study?", think: 3.5, tags: ["e-before-s"] },
]);
export const BOSS_SCHWA = boss("boss-schwa", "schwa", "la schwa", "A cup of tea, a bit of a problem, going to the station: las vocales pequeñas relajadas, frase tras frase.", [
  { id: "p01", kind: "prompt", es: "Es un poco problema.", answers: [{ text: "It's a bit of a problem" }], think: 3, tags: ["schwa", "glottal-t"] },
  { id: "p02", kind: "prompt", es: "Voy a la estación.", answers: [{ text: "I'm going to the station" }], think: 2.5, tags: ["schwa", "e-before-s"] },
  { id: "p03", kind: "prompt", es: "Una taza de té y un trozo de tarta.", answers: [{ text: "A cup of tea and a piece of cake" }, { text: "A cup of tea and a slice of cake" }], think: 4, tags: ["schwa", "weak-form"] },
  { id: "r01", kind: "rhythm", chunk: "it's a BIT of a PROBlem", bpm: 92, tags: ["schwa", "stress"] },
  { id: "p04", kind: "prompt", es: "Por la tarde, en el centro.", answers: [{ text: "In the afternoon in the centre" }], think: 3.5, tags: ["schwa", "th"] },
]);
export const BOSSES: Lesson[] = [BOSS_TH, BOSS_T, BOSS_H, BOSS_BV, BOSS_S, BOSS_SCHWA];

export const LABS_3: Lesson[] = [LAB_FALSE_FRIENDS, LAB_LINKING, LAB_BLACKOUT, LAB_SILENT, LAB_TAGS, LAB_SOFT, LAB_TURNS, LAB_NUMBERS, LAB_REPLY, LAB_PHONE, LAB_MLE, LAB_UKUS, LAB_COULDVE, LAB_WEAK, LAB_PHRASAL];

/** Voicemails for the weekly and monthly tests: one a week, in turn. */
export const VOICEMAILS: Segment[] = [
  { id: "vm1", kind: "decode", fast: "Hiya, it's Sam from the agency, jus' callin' t'say the viewing's moved t'Thursday at four. Gimme a ring back. Ta.", answers: [{ text: "The viewing has moved to Thursday at four" }, { text: "The viewing is on Thursday at four" }, { text: "Thursday at four" }], es: "La visita se ha cambiado al jueves a las cuatro.", tags: ["glottal-t", "weak-form"] },
  { id: "vm2", kind: "decode", fast: "Ah, hi, it's the surgery. Your appointment tomorrow's been cancelled, sorry. Call us t'rebook.", answers: [{ text: "The appointment tomorrow has been cancelled" }, { text: "My appointment tomorrow is cancelled" }], es: "Han cancelado tu cita de mañana.", tags: ["tense", "weak-form"] },
  { id: "vm3", kind: "decode", fast: "Hey, it's Jess. Runnin' 'bout ten minutes late, sorry, the Tube's rammed. See you outside the station.", answers: [{ text: "She's running ten minutes late see you outside the station" }, { text: "She's ten minutes late" }, { text: "Running about ten minutes late" }], es: "Llega unos diez minutos tarde; el metro va lleno. Os veis fuera de la estación.", tags: ["glottal-t", "linking"] },
  { id: "vm4", kind: "decode", fast: "Hello, this is a message for Diego. Your parcel couldn't be delivered today, we'll try again tomorrow mornin'.", answers: [{ text: "The parcel couldn't be delivered they'll try again tomorrow morning" }, { text: "They'll try again tomorrow morning" }], es: "No pudieron entregar el paquete; lo intentan mañana por la mañana.", tags: ["final-consonant", "weak-form"] },
];
