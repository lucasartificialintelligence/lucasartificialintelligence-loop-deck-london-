/**
 * Sound mix-ups (26 Dec, #11): pairs of words that change meaning with one sound, each with a plain tip in the learner's
 * own language. Hear one at random and pick which it was; then say one and see which the phone heard (an estimate).
 * es: for English speakers learning Spanish (tips in English). en: for Spanish speakers learning English (tips in Spanish).
 */
/** `same`: the two sound alike (or one is a mistake), so they stay out of the "which did you hear?" game. */
export type Mix = { id: string; a: string; b: string; am: string; bm: string; tip: string; same?: true };

export const MIXUPS: Record<"en" | "es", Mix[]> = {
  es: [
    { id: "r-rr", a: "pero", b: "perro", am: "but", bm: "dog", tip: "One r is a single quick tap, like the tt in «butter» said fast. Two r's roll: let the tip of your tongue flutter." },
    { id: "caro-carro", a: "caro", b: "carro", am: "expensive", bm: "cart", tip: "Same again: tap for «caro», roll for «carro». If you can't roll yet, make the rr longer and stronger." },
    { id: "pelo-pero", a: "pelo", b: "pero", am: "hair", bm: "but", tip: "For l, the tongue stays pressed behind your top teeth. For the single r, it touches and flicks away." },
    { id: "papa-papa", a: "papa", b: "papá", am: "potato", bm: "dad", tip: "The written accent moves the stress. «PA-pa» is a potato; «pa-PÁ» is your dad." },
    { id: "casa-caza", a: "casa", b: "caza", am: "house", bm: "hunting", tip: "In most of Spain, z sounds like the th in «think». In Latin America both sound like s, and context tells you which." },
    { id: "hola-ola", a: "hola", b: "ola", am: "hello", bm: "wave", tip: "The h is always silent, so these two sound exactly the same. Only the situation tells them apart.", same: true },
    { id: "jamon-amon", a: "jota", b: "yo", am: "the letter j", bm: "I", tip: "The j is a strong breathy h from the back of the throat. The y is like the y in «yes»." },
    { id: "vaca-baca", a: "vaca", b: "baca", am: "cow", bm: "roof rack", tip: "B and v sound the same in Spanish. Don't bite your lip for the v: both are soft, with the lips almost touching." },
  ],
  en: [
    { id: "ship-sheep", a: "ship", b: "sheep", am: "barco", bm: "oveja", tip: "«Ship» es una i corta y relajada, casi una e. «Sheep» es una i larga y tensa, como sonriendo." },
    { id: "live-leave", a: "live", b: "leave", am: "vivir", bm: "irse", tip: "Lo mismo: «live», corta y relajada; «leave», larga, estirando la i." },
    { id: "full-fool", a: "full", b: "fool", am: "lleno", bm: "tonto", tip: "«Full» es una u corta, con la boca relajada. «Fool» es una u larga, con los labios redondos." },
    { id: "think-sink", a: "think", b: "sink", am: "pensar", bm: "fregadero", tip: "Para «th», saca un poco la lengua entre los dientes y sopla. Como la z de España. Para «s», la lengua se queda dentro." },
    { id: "yet-jet", a: "yet", b: "jet", am: "todavía", bm: "avión a reacción", tip: "«Yet» empieza suave, como la i de «hielo». «Jet» empieza con más fuerza, como la «ch» pero con voz." },
    { id: "chair-share", a: "chair", b: "share", am: "silla", bm: "compartir", tip: "«Chair» empieza con un golpe, como «ch». «Share» es un soplo largo, como cuando pides silencio: «shh»." },
    { id: "bat-bad", a: "bat", b: "bad", am: "murciélago", bm: "malo", tip: "Al final, «t» corta el sonido de golpe. «d» suena más suave, y la vocal de antes es un poco más larga." },
    { id: "spain", a: "Spain", b: "espain", am: "España", bm: "(así no se dice)", tip: "En inglés no hay una e delante de «s» más consonante. Empieza directamente con la s: «sss-pain», «sss-tation».", same: true },
  ],
};
