import type { Lesson, Segment } from "@/lib/types";

/**
 * More London Life packs (small talk and the weather, the supermarket checkout, the office and video calls), an
 * emergency rescue, and the two-minute welcome. Each pack carries a short cultural note in the Guide's voice: how
 * things are done, never a rule or a number to rely on.
 */
const g = (id: string, text: string): Segment => ({ id, kind: "say", voice: "guide", lang: "es", text });

export const PACK_SMALLTALK: Lesson = {
  id: "pack-smalltalk",
  module: 0,
  track: "pack",
  title: "Small talk and the weather",
  titleEs: "Charla y el tiempo",
  goalEs: "Hablar del tiempo, del fin de semana y de nada en particular, como hace todo Londres: con el ascensor, la cola o un compañero nuevo.",
  minutes: 10,
  segments: [
    g("s01", "Nota de cultura: en Londres, hablar del tiempo no es aburrido, es la forma de decir «te veo, soy amable». Nadie espera una respuesta profunda. Se queja uno un poco, se ríe, y ya."),
    { id: "w01", kind: "street", line: "Miserable out there, isn't it?", hintEs: "Se queja del tiempo. Dale la razón: sí, y encima llueve otra vez.", meaningEs: "Qué día tan feo, ¿eh?", answers: [{ text: "Yeah it's raining again" }, { text: "I know it's freezing" }, { text: "Yeah awful isn't it" }], keys: [["yeah", "know", "awful", "raining", "cold", "freezing", "horrible"]], good: "Supposed to clear up by the weekend, apparently.", retry: "Not great out there, is it?", think: 3, tags: ["polite"] },
    { id: "d01", kind: "decode", fast: "S'posed t'clear up by the weekend, apparen'ly.", answers: [{ text: "It's supposed to clear up by the weekend apparently" }, { text: "Supposed to clear up by the weekend" }], es: "Dicen que mejora para el fin de semana.", tags: ["weak-form", "glottal-t"] },
    { id: "w02", kind: "street", line: "Got anything nice planned for the weekend?", hintEs: "¿Algún plan para el finde? Di que vas a ir a un mercado con unos amigos.", answers: [{ text: "I'm going to a market with some friends" }, { text: "Yeah I'm gonna go to a market with friends" }, { text: "Not much maybe a market with friends" }], keys: [["market", "friends", "going", "gonna", "not much"]], good: "Oh nice. Borough's lovely if the sun's out.", retry: "Doing anything this weekend?", think: 4, tags: ["gonna", "linking"], stretch: { es: "si no llueve", en: "if it doesn't rain" } },
    { id: "w03", kind: "street", line: "How long have you been in London, then?", hintEs: "¿Cuánto llevas en Londres? Di que unos tres meses.", answers: [{ text: "About three months" }, { text: "I've been here about three months" }], keys: [["month", "months", "weeks", "year", "years"]], good: "And d'you like it so far?", retry: "Have you been here long?", think: 3.5, tags: ["tense", "th"] },
    { id: "w04", kind: "street", line: "And d'you like it so far?", hintEs: "¿Te gusta de momento? Di que sí, menos el tiempo.", answers: [{ text: "Yeah I love it except the weather" }, { text: "I love it apart from the weather" }, { text: "Yeah apart from the weather" }], keys: [["love", "like", "yeah", "yes"]], good: "Ha! You'll fit right in.", retry: "Enjoying it?", think: 3.5, tags: ["th", "polite"] },
    { id: "t01", kind: "subtext", line: "Could be worse, I suppose.", voice: "local", saidEs: "Podría ser peor, supongo.", meantEs: "Está bastante bien, en realidad. Es una forma británica de decir que todo va bien sin presumir.", tune: "fall", tags: ["polite"] },
    { id: "p01", kind: "prompt", es: "Por lo menos no llueve.", answers: [{ text: "At least it's not raining" }, { text: "At least it isn't raining" }], think: 3, tags: ["glottal-t", "linking"] },
    g("s02", "Listo. La próxima vez que alguien te diga «miserable out there», ya sabes: queja breve, sonrisa, y a otra cosa."),
  ],
};

export const PACK_CHECKOUT: Lesson = {
  id: "pack-checkout",
  module: 0,
  track: "pack",
  title: "Shops and the checkout",
  titleEs: "Tiendas y la caja",
  goalEs: "Pasar por caja sin bloquearte: bolsa, tarjeta de puntos, pago, el tique y las cajas de autoservicio.",
  minutes: 8,
  segments: [
    g("s01", "Nota de cultura: en la caja de un súper de Londres todo va muy rápido y casi con monosílabos. Un «cheers» o un «thanks» al final basta."),
    { id: "c01", kind: "street", line: "D'you need a bag?", hintEs: "¿Necesitas bolsa? Di que no, que traes la tuya.", answers: [{ text: "No thanks I've got one" }, { text: "No I'm fine thanks" }], keys: [["no", "got", "fine"]], good: "Got a loyalty card?", retry: "Any bags?", think: 2.5, tags: ["polite"] },
    { id: "c02", kind: "street", line: "Got a loyalty card?", hintEs: "¿Tienes tarjeta de cliente? Di que no.", answers: [{ text: "No sorry" }, { text: "No I don't" }], keys: [["no", "don't", "haven't"]], good: "No worries. That's twelve forty.", retry: "Any loyalty card?", think: 2, tags: ["polite"] },
    { id: "d01", kind: "decode", fast: "Tha's twelve for'y. Card or cash?", answers: [{ text: "That's twelve forty card or cash" }, { text: "That's twelve pounds forty card or cash" }], es: "Son doce libras con cuarenta. ¿Tarjeta o efectivo?", tags: ["glottal-t", "dark-l"] },
    { id: "c03", kind: "street", line: "Card or cash?", hintEs: "Di que con tarjeta, sin contacto.", answers: [{ text: "Card please" }, { text: "Contactless please" }, { text: "Card thanks" }], keys: [["card", "contactless", "phone"]], good: "Lovely. D'you want your receipt?", retry: "How are you paying?", think: 2, tags: ["final-consonant"] },
    { id: "c04", kind: "street", line: "D'you want your receipt?", hintEs: "¿Quieres el tique? Di que no, gracias.", answers: [{ text: "No thanks" }, { text: "No I'm alright thanks" }, { text: "Yes please" }], keys: [["no", "yes", "alright", "please"]], good: "Cheers, have a good one.", retry: "Receipt?", think: 2, tags: ["silent-letter"] },
    { id: "d02", kind: "decode", fast: "Unexpected item in the bagging area.", answers: [{ text: "There's an unexpected item in the bagging area" }, { text: "Unexpected item in the bagging area" }], es: "La caja de autoservicio dice que hay algo en la zona de bolsas que no esperaba. Llama a alguien con la mano.", tags: ["linking"] },
    { id: "p01", kind: "prompt", es: "Perdona, la máquina no funciona.", answers: [{ text: "Sorry the machine isn't working" }, { text: "Excuse me the machine's not working" }], think: 3.5, tags: ["polite", "glottal-t"] },
    { id: "p02", kind: "prompt", es: "¿Dónde está la leche?", answers: [{ text: "Where's the milk" }, { text: "Where can I find the milk" }], think: 2.5, tags: ["dark-l"] },
    g("s02", "Listo. Caja superada. Y si la máquina protesta, levanta la mano: alguien viene."),
  ],
};

export const PACK_OFFICE: Lesson = {
  id: "pack-office",
  module: 0,
  track: "pack",
  title: "The office and video calls",
  titleEs: "La oficina y las videollamadas",
  goalEs: "Sobrevivir a una videollamada (micro, pantalla, conexión), quedar para una llamada rápida y avisar de que algo no funciona.",
  minutes: 9,
  segments: [
    g("s01", "Nota de cultura: en una oficina británica, casi nada se pide directamente. «Shall we…?» y «Would it be possible…?» son la norma, también entre compañeros."),
    { id: "o01", kind: "street", line: "Can everyone hear me okay?", hintEs: "Pregunta si se le oye bien. Di que sí, perfectamente.", answers: [{ text: "Yes loud and clear" }, { text: "Yeah we can hear you fine" }], keys: [["yes", "yeah", "hear", "clear", "fine"]], good: "Great. Oh, I think you're on mute.", retry: "Am I coming through okay?", think: 2.5, tags: ["silent-h"] },
    { id: "p01", kind: "prompt", es: "Perdón, estaba silenciado.", answers: [{ text: "Sorry I was on mute" }, { text: "Sorry I was muted" }], think: 2.5, tags: ["polite"] },
    { id: "p02", kind: "prompt", es: "¿Puedes compartir la pantalla?", answers: [{ text: "Can you share your screen" }, { text: "Could you share your screen" }], think: 3, tags: ["polite", "e-before-s"], tune: "rise" },
    { id: "p03", kind: "prompt", es: "Se me ha congelado el portátil.", answers: [{ text: "My laptop's frozen" }, { text: "My laptop has frozen" }], think: 3, tags: ["glottal-t", "tense"] },
    { id: "o02", kind: "street", line: "Shall we jump on a quick call later?", hintEs: "Te propone una llamada rápida luego. Di que sí y propón las tres.", answers: [{ text: "Sure how about three" }, { text: "Yeah does three work for you" }, { text: "Sounds good how about three o'clock" }], keys: [["three", "two", "four", "after", "later", "o'clock"]], good: "Three's perfect. I'll send you an invite.", retry: "Fancy a quick call this afternoon?", think: 3.5, tags: ["polite", "th"] },
    { id: "d01", kind: "decode", fast: "I'll ping you an invite. Jus' circle back if it doesn' work.", answers: [{ text: "I'll send you an invite just tell me if it doesn't work" }, { text: "I'll send you an invitation let me know if it doesn't work" }], es: "Te mando una invitación. Dime algo si no te va bien.", tags: ["glottal-t", "linking"] },
    { id: "p04", kind: "prompt", es: "¿Sería posible moverla a mañana?", answers: [{ text: "Would it be possible to move it to tomorrow" }, { text: "Could we move it to tomorrow" }], think: 4.5, tags: ["polite", "b-v"] },
    g("s02", "Listo. «Shall we…?», «Would it be possible…?»: con estas dos, cualquier petición suena a oficina británica."),
  ],
};

export const PACKS_2: Lesson[] = [PACK_SMALLTALK, PACK_CHECKOUT, PACK_OFFICE];

export const RESCUE_EMERGENCY: Lesson = {
  id: "rescue-emergency",
  module: 0,
  track: "rescue",
  title: "Emergency call",
  titleEs: "Una emergencia",
  goalEs: "Si pasa algo grave: pedir una ambulancia, decir qué ha pasado y dónde estás, claro y despacio.",
  minutes: 3,
  segments: [
    g("s01", "Rescate rápido: una emergencia. En el Reino Unido, el número es el 999. Habla despacio y claro: lo que pasa, dónde estás. Ellos te guían."),
    { id: "p01", kind: "prompt", es: "Necesito una ambulancia.", answers: [{ text: "I need an ambulance" }], think: 2.5, tags: ["linking"] },
    { id: "p02", kind: "prompt", es: "Ha habido un accidente.", answers: [{ text: "There's been an accident" }], think: 3, tags: ["tense", "th"] },
    { id: "p03", kind: "prompt", es: "No respira.", answers: [{ text: "He's not breathing" }, { text: "She's not breathing" }, { text: "They're not breathing" }], think: 2.5, tags: ["th"] },
    { id: "st01", kind: "street", line: "Emergency, which service?", hintEs: "Te preguntan qué servicio. Di ambulancia.", answers: [{ text: "Ambulance please" }, { text: "Ambulance" }], keys: [["ambulance", "police", "fire"]], good: "Putting you through. What's the address of the emergency?", retry: "Which service do you need?", think: 2, tags: ["polite"] },
    { id: "st02", kind: "street", line: "What's the address of the emergency?", hintEs: "Di la dirección: el número y la calle, y una referencia si no la sabes.", answers: [{ text: "Twenty two Brick Lane" }, { text: "I'm on Brick Lane near the station" }, { text: "I don't know I'm outside the station" }], keys: [["street", "road", "lane", "near", "outside", "station", "number"]], good: "Okay. Stay on the line, help is on its way.", retry: "Where are you? Tell me the street.", think: 4, tags: ["e-before-s"] },
  ],
};

/** Two minutes before Lesson 1: how it works, what to say when you're lost, and that mistakes are the method. */
export const WELCOME: Lesson = {
  id: "welcome",
  module: 0,
  track: "intro",
  title: "Welcome",
  titleEs: "Bienvenida: cómo funciona",
  goalEs: "Dos minutos para saber cómo funciona: auriculares, respondes en voz alta, y qué decir si te pierdes.",
  minutes: 2,
  segments: [
    g("s01", "Hola. Bienvenido a Loop Deck. Aquí no hay apuntes ni deberes. Solo tus auriculares, tu voz y Londres."),
    g("s02", "Funciona así: yo te digo algo en español, tú lo dices en inglés en voz alta, y luego oyes cómo lo diría un londinense. Equivocarte es parte del método: es como el cerebro aprende."),
    g("s03", "Si te pierdes, di «otra vez» y lo repito. Si quieres más despacio, di «más despacio». Si no sabes qué decir, di «no sé» o «ayuda» y te doy una pista. Y para saltar una frase, di «siguiente»."),
    { id: "p01", kind: "prompt", es: "Probemos. Di: hola.", answers: [{ text: "Hello" }, { text: "Hi" }, { text: "Hiya" }], think: 2, tags: ["silent-h"] },
    { id: "a01", kind: "say", voice: "a", lang: "en", text: "Hiya!" },
    g("s04", "Perfecto. Tu nota se calcula en tu propio móvil, y Loop Deck no guarda grabaciones de tu voz. Ahora sí: empieza la lección uno."),
  ],
};
