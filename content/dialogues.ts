import type { Lesson, Segment } from "@/lib/types";

/**
 * Eavesdrop and step in: Ana and Diego have a short London conversation, it stops at the key moment, and the Guide turns
 * to the listener: "Did you hear what Ana said? Now you're her." Listen to the rhythm, then speak. No text needed.
 */
const say = (id: string, voice: "guide" | "a" | "b" | "local", lang: "en" | "es", text: string): Segment => ({ id, kind: "say", voice, lang, text });

export const OVERHEAR: Lesson = {
  id: "pack-overhear",
  module: 0,
  track: "pack",
  title: "Eavesdrop and step in",
  titleEs: "Escucha y entra",
  goalEs: "Escucha a Ana y a Diego hablar como en Londres. La conversación se para justo a tiempo, y entras tú.",
  minutes: 10,
  segments: [
    say("s01", "guide", "es", "Hoy solo escuchas a escondidas. Ana y Diego charlan en Londres. En el momento clave, paro la conversación y entras tú."),
    { id: "sx1", kind: "sfx", sound: "espresso" },
    say("d1a", "a", "en", "Morning! You alright? You look shattered."),
    say("d1b", "b", "en", "Yeah, I'm knackered. I was up till two finishing my essay."),
    say("d1c", "a", "en", "Oh no. Right, I've gotta run, I'm meeting my sister at ten."),
    say("g1", "guide", "es", "¿Has oído lo que dijo Ana? «I've gotta run»: me tengo que ir corriendo. Ahora ponte en su lugar."),
    { id: "p01", kind: "prompt", es: "Dile a Diego que te tienes que ir corriendo porque llegas tarde.", answers: [{ text: "I've got to go I'm late" }, { text: "I've gotta run I'm running late", street: true }, { text: "I have to go because I'm late" }], think: 4, tags: ["glottal-t", "linking"] },
    say("d1d", "b", "en", "No worries. Catch you later!"),
    say("s02", "guide", "es", "Segunda escena: en el piso. Diego ha dejado la cocina hecha un desastre."),
    say("d2a", "a", "en", "Diego, have you seen the kitchen?"),
    say("d2b", "b", "en", "Oh no. Sorry, I'll sort it out after dinner."),
    say("d2c", "a", "en", "Would you mind doing it now? My mum's coming round at seven."),
    say("g2", "guide", "es", "Ana no le dice «limpia ya». Le pregunta «Would you mind doing it now?». Muy británico. Ahora tú: pídele a Diego, con esa educación, que saque la basura."),
    { id: "p02", kind: "prompt", es: "¿Te importaría sacar la basura?", answers: [{ text: "Would you mind taking the bins out" }, { text: "Would you mind taking the rubbish out" }, { text: "Could you take the bins out please" }], think: 4.5, tags: ["polite", "linking"], tune: "fall-rise" },
    say("d2d", "b", "en", "Course. Sorry, Ana. I'll do it now."),
    { id: "sx2", kind: "sfx", sound: "pub" },
    say("s03", "guide", "es", "Última escena: después del trabajo, en el pub. Diego cuenta su día."),
    say("d3a", "b", "en", "So I was in the meeting, right, and then my boss goes, that's quite interesting."),
    say("d3b", "a", "en", "Uh-oh. 'Quite interesting'? That's not good, mate."),
    say("g3", "guide", "es", "¿Has oído? Diego cuenta con «So I was…» y «and then…». Y Ana sabe que «quite interesting» es malo. Ahora cuenta tú: estabas en el autobús y entonces empezó a llover."),
    { id: "p03", kind: "prompt", es: "Cuenta: pues yo estaba en el autobús, y entonces empezó a llover.", answers: [{ text: "So I was on the bus and then it started raining" }, { text: "So I was on the bus and then it started to rain" }], think: 5, tags: ["tense", "linking"] },
    say("d3c", "a", "en", "Typical London! Anyway, same again?"),
    { id: "p04", kind: "prompt", es: "Ana te pregunta si quieres lo mismo otra vez. Di que sí, que esta ronda la pagas tú.", answers: [{ text: "Yeah go on it's my round" }, { text: "Yes please this one's on me" }, { text: "Go on then my round" }], think: 4, tags: ["linking", "polite"] },
    say("s04", "guide", "es", "Muy bien. Escuchar conversaciones reales y entrar en el momento justo: así se aprende de verdad. Repítelo cuando quieras."),
  ],
};
