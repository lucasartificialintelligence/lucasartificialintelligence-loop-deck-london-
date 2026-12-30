/**
 * What the research says (30 Dec, second 30 #27). Each claim names its study, says what the study tested, how Loop
 * Deck uses the idea, and the limit. Sources checked on 30 Dec 2026. Loop Deck itself has not been tested in a trial:
 * these studies back the design, not a promise about results.
 */
export type Claim = { id: string; idea: { en: string; es: string }; study: string; url: string; found: { en: string; es: string }; use: { en: string; es: string }; limit: { en: string; es: string } };

export const CLAIMS: Claim[] = [
  {
    id: "testing",
    idea: { en: "Remembering beats re-reading", es: "Recordar funciona mejor que releer" },
    study: "Roediger & Karpicke (2006), Psychological Science 17(3), 249–255",
    url: "https://pubmed.ncbi.nlm.nih.gov/16507066/",
    found: { en: "Students who recalled a passage did better a week later than students who re-read it, though re-reading made them feel more confident.", es: "Los estudiantes que recordaban un texto lo hacían mejor una semana después que los que lo releían, aunque releer les daba más confianza." },
    use: { en: "Every lesson asks you to say the line from memory before you hear it again.", es: "Cada lección te pide decir la frase de memoria antes de volver a oírla." },
    limit: { en: "The study used written prose and free recall, not speaking a new language.", es: "El estudio usó textos escritos y recuerdo libre, no hablar un idioma nuevo." },
  },
  {
    id: "spacing",
    idea: { en: "Little and often", es: "Poco y a menudo" },
    study: "Cepeda, Pashler, Vul, Wixted & Rohrer (2006), Psychological Bulletin 132(3), 354–380",
    url: "https://pubmed.ncbi.nlm.nih.gov/16719566/",
    found: { en: "A review of 317 experiments: spreading practice out helps memory, and the best gap grows the longer you need to remember.", es: "Una revisión de 317 experimentos: repartir la práctica ayuda a la memoria, y el mejor intervalo crece cuanto más tiempo necesitas recordar." },
    use: { en: "Reviews bring lines back after a gap, and My week spreads short sessions across the week.", es: "Los repasos traen frases de vuelta tras un tiempo, y Mi semana reparte sesiones cortas." },
    limit: { en: "Mostly verbal memory tasks in experiments; the best gaps for a whole course aren't settled.", es: "Sobre todo tareas de memoria verbal en experimentos; los intervalos ideales para un curso entero no están claros." },
  },
  {
    id: "production",
    idea: { en: "Saying it out loud helps you remember it", es: "Decirlo en voz alta ayuda a recordarlo" },
    study: "MacLeod, Gopie, Hourihan, Neary & Ozubko (2010), Journal of Experimental Psychology: Learning, Memory, and Cognition 36, 671–685",
    url: "https://doi.org/10.1037/a0018785",
    found: { en: "Words read aloud were remembered better than words read silently, when both were mixed in the same list.", es: "Las palabras leídas en voz alta se recordaban mejor que las leídas en silencio, cuando ambas iban mezcladas en la misma lista." },
    use: { en: "You speak every line; nothing in a lesson is silent reading.", es: "Dices cada frase; nada en una lección es lectura en silencio." },
    limit: { en: "Single words in memory tests; the benefit is clearest when some items are said and others aren't.", es: "Palabras sueltas en pruebas de memoria; el efecto es más claro cuando unas se dicen y otras no." },
  },
  {
    id: "output",
    idea: { en: "Speaking shows you what you don't know yet", es: "Hablar te muestra lo que aún no sabes" },
    study: "Swain (1985), in Gass & Madden (eds.), Input in Second Language Acquisition",
    url: "https://en.wikipedia.org/wiki/Comprehensible_output",
    found: { en: "Swain argued that listening alone isn't enough: trying to speak makes learners notice gaps and fix them.", es: "Swain defendió que escuchar no basta: intentar hablar hace que notes tus lagunas y las corrijas." },
    use: { en: "Hints and the slip map point at the gap you just hit, then you say it again.", es: "Las pistas y el mapa de tropiezos señalan la laguna que acabas de encontrar, y lo vuelves a decir." },
    limit: { en: "A theory, and debated: Krashen argued input matters more. Swain herself didn't claim output does most of the work.", es: "Es una teoría, y discutida: Krashen sostuvo que lo que oyes importa más. La propia Swain no dijo que hablar lo haga todo." },
  },
];
