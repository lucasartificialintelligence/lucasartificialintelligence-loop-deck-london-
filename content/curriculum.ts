/**
 * The course: twelve modules, each one track of 15 to 20 minutes, built on what came before. Every fourth is a street
 * simulation (a branching, spoken conversation). Lesson 1 is written in full (content/lesson-01.ts); the others are
 * drafted and recorded in /studio from these outlines.
 */
export type ModuleOutline = {
  n: number;
  title: string;
  titleEs: string;
  /** What the learner can say by the end. */
  canSay: string[];
  /** The London speech it trains. */
  london: string[];
  /** The Spanish-speaker habit it fixes. */
  habit: string;
  scene: string;
  street?: boolean;
};

export const CURRICULUM: ModuleOutline[] = [
  { n: 1, title: "Can I get a flat white?", titleEs: "¿Me das un flat white?", canSay: ["I want…", "I want to…", "Can I get…?", "I'm 25", "-tion words"], london: ["wanna", "glottal t in get a / flat white", "schwa in -tion"], habit: "Adding e- before s (espeak); “I have 25 years”", scene: "A café in Soho" },
  { n: 2, title: "I'm gonna…", titleEs: "Voy a…", canSay: ["I'm going to…", "I'm not going to…", "Are you going to…?", "-dad → -ty words"], london: ["gonna", "linking consonant to vowel", "weak 'to'"], habit: "Pronouncing every syllable the same length", scene: "Planning a Saturday" },
  { n: 3, title: "I need to… / I have to…", titleEs: "Necesito… / Tengo que…", canSay: ["I need to…", "I have to → I've got to", "Do I need to…?", "-mente → -ly words"], london: ["hafta / gotta", "dropped h in fast speech", "dark l in 'really'"], habit: "Silent h said strongly, or real h dropped", scene: "The doctor's and the chemist" },
  { n: 4, title: "Street simulation: the café rush", titleEs: "Simulación: el café a tope", canSay: ["Everything from 1–3, at street speed"], london: ["You alright?", "Eat in or take away?", "Card's fine"], habit: "Freezing at full speed", scene: "A busy café, branching", street: true },
  { n: 5, title: "It's worth it", titleEs: "Vale la pena", canSay: ["It's worth…", "It's not worth…", "Is it worth…?", "-ible / -able words"], london: ["final t glottal: wor'th", "it's → 's", "stress on the content word"], habit: "Missing final -s and -t", scene: "Flatsharing in Zone 2" },
  { n: 6, title: "Have you ever…?", titleEs: "¿Alguna vez has…?", canSay: ["I've been…", "Have you ever…?", "I've never…"], london: ["'ve contraction", "schwa in 'been'", "rising questions"], habit: "Using the past instead of 'have done'", scene: "A gig in Camden" },
  { n: 7, title: "Could you…? Would you mind…?", titleEs: "¿Podrías…? ¿Te importaría…?", canSay: ["Could you…?", "Would you mind…?", "Do you mind if I…?"], london: ["couldja / wouldja", "softening with 'just'", "polite fall-rise"], habit: "Sounding too direct for British ears", scene: "Letting agent and deposit" },
  { n: 8, title: "Street simulation: the Tube is delayed", titleEs: "Simulación: el metro va con retraso", canSay: ["Everything from 5–7, under pressure"], london: ["announcements", "Mind the gap", "Is this the right way for…?"], habit: "Understanding fast, clipped phrases", scene: "King's Cross, branching", street: true },
  { n: 9, title: "British understatement", titleEs: "La ironía británica", canSay: ["Not bad", "Quite good", "I'll bear that in mind", "Fair enough"], london: ["flat intonation that means a lot", "innit", "cheers"], habit: "Taking British politeness at face value", scene: "Work feedback" },
  { n: 10, title: "What I mean is…", titleEs: "Lo que quiero decir es…", canSay: ["What I mean is…", "The thing is…", "To be honest…"], london: ["wotcha / what are you", "tbh speed", "the thing is → th'thing is"], habit: "th said as t or d", scene: "Job interview" },
  { n: 11, title: "Telling a story", titleEs: "Contar una historia", canSay: ["So I was…", "and then…", "anyway…"], london: ["'I was like'", "linking chains", "story stress"], habit: "Even rhythm in long sentences", scene: "After the match" },
  { n: 12, title: "Street simulation: a night out", titleEs: "Simulación: una noche por Londres", canSay: ["The whole course, in a real conversation"], london: ["pub round etiquette", "banter", "goodbyes"], habit: "All of it, at street speed", scene: "A pub in Brixton, branching", street: true },
];
