/**
 * The app hearing itself (18 Dec, the owner's Mac screenshot: the English cue "The thing is…" came back as «This is
 * where»). Without earphones, the speakers' tail reaches the mic. A reading made mostly of the words just spoken by the
 * app is treated as an echo: never scored, the mic simply listens again.
 */
const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zñ' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Everyday English words that aren't Spanish words: a "Spanish answer" made of these is the English guide's echo. */
const ENGLISH = new Set("the this that is are was where what when who why how it its i you he she we they my your his her our their of to in on at for with and but or not don't do does did have has had be been will would can could should there here then than just so very really yes yeah well thing things time".split(" "));

/** Everyday Spanish words that aren't English words: an "English answer" made of these is the Spanish guide's echo. */
const SPANISH = new Set("el la los las un una de del que y en es está estoy no sí por para con me te se lo le mi tu su muy pero como cuando dónde qué quién porque bien bueno vale hola gracias ahora aquí eso esto yo tú él ella nosotros dice di".split(" "));

export function isEcho(heard: string, spoken: string, answer: string, answerLang?: "es" | "en"): boolean {
  const h = words(heard);
  if (h.length < 2) return false;
  // Expecting Spanish, heard mostly English: the guide's voice coming back (the screenshot's «This is where»).
  if (answerLang === "es" && h.filter((w) => ENGLISH.has(w)).length / h.length >= 0.67) return true;
  // Expecting English, heard mostly Spanish: the Spanish guide's voice coming back.
  if (answerLang === "en" && h.filter((w) => SPANISH.has(w)).length / h.length >= 0.67) return true;
  const s = new Set(words(spoken));
  const a = new Set(words(answer));
  const fromSpoken = h.filter((w) => s.has(w)).length / h.length;
  const fromAnswer = h.filter((w) => a.has(w)).length / h.length;
  // Mostly the app's own last line, and clearly not the answer.
  return fromSpoken >= 0.6 && fromAnswer < 0.5;
}
