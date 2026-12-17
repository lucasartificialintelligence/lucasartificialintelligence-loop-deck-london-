/**
 * The course: twelve modules, each one track of 15 to 20 minutes, built on what came before. Every fourth is a street
 * simulation (a branching, spoken conversation). All twelve are written in full (content/lesson-01.ts to lesson-12.ts) and
 * recorded in /studio; these outlines are what the studio's AI drafts from.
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
  { n: 1, title: "Can I get a tea with milk?", titleEs: "¿Me pones un té con leche?", canSay: ["I want…", "I want to…", "Can I get…?", "I'm 25", "-tion words"], london: ["wanna", "glottal t in get a / with milk", "schwa in -tion"], habit: "Adding e- before s (espeak); “I have 25 years”", scene: "A café in Soho" },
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

/**
 * Track B, sentence architecture by ear (modules 13–24): how English sentences snap together, so learners aren't stuck
 * with set phrases. No grammar words in the audio: every structure is heard, contrasted and grown out loud. Drafted with
 * the studio's AI button from these outlines, then checked and recorded.
 */
export const GRAMMAR_TRACK: ModuleOutline[] = [
  { n: 13, title: "Because, so, but", titleEs: "Porque, así que, pero", canSay: ["…because…", "…so…", "…but…", "Three ideas in one breath"], london: ["'cos", "so → s'", "linking across the connector"], habit: "Four-word sentences with long gaps between them", scene: "Explaining why you're late" },
  { n: 14, title: "Although, even though, unless", titleEs: "Aunque, a menos que", canSay: ["although…", "even though…", "unless…", "while…"], london: ["though → tho", "stress on the surprise", "falling tune on the main idea"], habit: "Using 'but' for everything", scene: "Choosing a flat" },
  { n: 15, title: "So that, in case, as long as", titleEs: "Para que, por si, mientras", canSay: ["…so that…", "…in case…", "…as long as…"], london: ["in case → incase", "as long as → slongas", "weak 'that'"], habit: "Translating 'para que' word for word", scene: "Packing for a weekend" },
  { n: 16, title: "Do you…? Did you…? Have you…?", titleEs: "Preguntas que dan la vuelta", canSay: ["Do you…?", "Did you…?", "Have you…?", "Where did you…?"], london: ["d'you", "didja", "'ave you"], habit: "Asking with statement order and a rising voice", scene: "Meeting a flatmate's friends" },
  { n: 17, title: "Aren't you coming?", titleEs: "¿No vienes?", canSay: ["Aren't you…?", "Didn't you…?", "Don't you…?"], london: ["aren'tcha", "didn'tcha", "surprised rise"], habit: "Answering 'yes' when you mean 'no'", scene: "Friday plans falling apart" },
  { n: 18, title: "Isn't it? Don't they? Innit?", titleEs: "¿Verdad?", canSay: ["…isn't it?", "…don't they?", "…haven't you?", "…innit"], london: ["falling tag (agreeing)", "rising tag (checking)", "innit"], habit: "Saying 'no?' or 'right?' after everything", scene: "Small talk about the weather" },
  { n: 19, title: "I work / I'm working", titleEs: "Siempre o ahora mismo", canSay: ["I work…", "I'm working…", "I'm meeting her at six (a plan)"], london: ["'m working", "-ing linking", "stress on the time word"], habit: "Present simple for right now", scene: "Shift work and weekend plans" },
  { n: 20, title: "I went / I've been", titleEs: "Terminado o todavía importa", canSay: ["I went… (when)", "I've been… (no when)", "I've just…", "I haven't… yet"], london: ["I've → Iv", "just", "yet at the end"], habit: "Past simple with no time, perfect with a time", scene: "Catching up after a holiday" },
  { n: 21, title: "I used to… / I'm used to…", titleEs: "Antes sí… / Estoy acostumbrado", canSay: ["I used to…", "I didn't use to…", "I'm used to…", "I'm getting used to…"], london: ["used to → yoosta", "getting → ge'in", "schwa in 'to'"], habit: "'I'm used to' for past habits", scene: "Life before and after moving" },
  { n: 22, title: "Pick up, drop off, turn up", titleEs: "Verbos con partícula en movimiento", canSay: ["pick up", "drop off", "turn up", "get on / get off"], london: ["pick it up → pickitup", "stress on the particle", "glottal t in 'get off'"], habit: "Looking for one long verb instead", scene: "Lifts, parcels and buses" },
  { n: 23, title: "Sort out, catch up, get on with", titleEs: "Arreglar, ponerse al día, seguir con", canSay: ["sort it out", "catch up", "get on with", "hold on"], london: ["sorted", "hold on → 'old on", "linking consonant to vowel"], habit: "Putting the object in the wrong place", scene: "A busy day at work" },
  { n: 24, title: "Street simulation: the flat viewing", titleEs: "Simulación: visitando un piso", canSay: ["Everything from 13–23, in a real viewing"], london: ["estate-agent speed", "polite pushing back", "fall-rise"], habit: "Agreeing to everything to avoid a gap", scene: "A flat in Peckham, branching", street: true },
];

/** Every module the studio can draft: the core twelve and Track B. */
export const ALL_OUTLINES: ModuleOutline[] = [...CURRICULUM, ...GRAMMAR_TRACK];
