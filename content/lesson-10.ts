import type { Lesson } from "@/lib/types";

/**
 * Lesson 10: "What I mean is…". A job interview: buying time out loud (let me think, the thing is), steering
 * (what I mean is, to be honest), and th, which Spanish speakers say as t or d.
 */
export const LESSON_10: Lesson = {
  id: "l10",
  module: 10,
  title: "What I mean is…",
  titleEs: "Lo que quiero decir es…",
  goalEs: "Ganar tiempo sin silencios incómodos, explicarte mejor y decir la th, en una entrevista de trabajo.",
  minutes: 18,
  segments: [
    { id: "s01", kind: "say", voice: "guide", lang: "es", text: "Hoy tienes una entrevista de trabajo en una cafetería de Shoreditch. Te van a preguntar cosas que no esperas. La clave: nunca te quedes callado." },
    { id: "rc1", kind: "recall", count: 2 },
    { id: "s02", kind: "say", voice: "guide", lang: "es", text: "Los londinenses ganan tiempo en voz alta. No es un error: es fluidez. Primero, la th, porque casi todas estas frases la tienen." },
    { id: "p01", kind: "prompt", es: "Déjame pensar.", answers: [{ text: "Let me think" }], think: 2.5, tags: ["th", "glottal-t"], reset: "Antes: saca un poco la punta de la lengua entre los dientes y sopla suave. Así vive la th de «think».", mistake: { said: "Let me tink", fix: "Tink no existe. La lengua fuera, entre los dientes: th-ink." } },
    { id: "p02", kind: "prompt", es: "La cosa es que…", answers: [{ text: "The thing is" }], think: 2.5, tags: ["th", "schwa"] },
    { id: "x01", kind: "xray", fast: "th'thing is", slow: "the – thing – is", full: "The thing is…", es: "La cosa es que…", tags: ["th", "schwa", "linking"] },
    { id: "s03", kind: "say", voice: "guide", lang: "es", text: "Y si no te sale una palabra: Hold on, how do you say… Espera, ¿cómo se dice…? Te da tres segundos y nadie lo nota." },
    { id: "p03", kind: "prompt", es: "Espera, ¿cómo se dice…?", answers: [{ text: "Hold on how do you say" }, { text: "Hang on how do you say", street: true }], think: 3, tags: ["silent-h", "linking"] },
    { id: "s04", kind: "say", voice: "local", lang: "en", text: "So, tell me a bit about yourself. Why do you want to work here?" },
    {
      id: "p04",
      kind: "prompt",
      es: "Gana tiempo y contesta: déjame pensar… quiero trabajar aquí porque me encanta el café.",
      answers: [{ text: "Let me think I want to work here because I love coffee" }, { text: "Let me think I wanna work here 'cos I love coffee", street: true }],
      think: 5,
      tags: ["th", "wanna", "linking"],
      grow: [
        { es: "…porque me encanta el café y trabajar con gente.", answers: [{ text: "Let me think I want to work here because I love coffee and working with people" }] },
        { es: "…porque me encanta el café y trabajar con gente, y quiero mejorar mi inglés.", answers: [{ text: "Let me think I want to work here because I love coffee and working with people and I want to improve my English" }] },
      ],
    },
    { id: "s05", kind: "say", voice: "guide", lang: "es", text: "Para explicarte mejor: What I mean is… Lo que quiero decir es…" },
    { id: "p05", kind: "prompt", es: "Lo que quiero decir es que aprendo rápido.", answers: [{ text: "What I mean is I learn quickly" }, { text: "What I mean is I learn fast" }, { text: "What I mean is that I learn quickly" }], think: 4, tags: ["linking", "glottal-t"] },
    { id: "r01", kind: "rhythm", chunk: "what i MEAN is i LEARN QUICKly", bpm: 88, tags: ["stress", "linking"] },
    { id: "s06", kind: "say", voice: "guide", lang: "es", text: "Y para sonar sincero: To be honest… Si te soy sincero. Muy común, y suaviza lo que viene." },
    { id: "p06", kind: "prompt", es: "Si te soy sincero, no tengo mucha experiencia.", answers: [{ text: "To be honest I haven't got much experience" }, { text: "To be honest I don't have much experience" }], think: 4.5, tags: ["silent-h", "tense"], twist: { es: "Si te soy sincero, nunca he trabajado en un bar.", answers: [{ text: "To be honest I've never worked in a bar" }] } },
    { id: "s07", kind: "say", voice: "guide", lang: "es", text: "Ojo con 'honest': la h no suena. ON-ist. Es de las pocas." },
    { id: "s08", kind: "say", voice: "local", lang: "en", text: "That's fine. What would you say is your biggest strength?" },
    { id: "d01", kind: "decode", fast: "Wha' would you say is your bigges' strength?", answers: [{ text: "What would you say is your biggest strength" }], es: "¿Cuál dirías que es tu mayor punto fuerte?", tags: ["glottal-t", "th"] },
    { id: "p07", kind: "prompt", es: "La cosa es que soy muy trabajador y aprendo rápido.", answers: [{ text: "The thing is I'm really hard working and I learn quickly" }, { text: "The thing is I work really hard and I learn quickly" }, { text: "The thing is I'm very hard working and I learn fast" }], think: 5, tags: ["th", "silent-h", "linking"] },
    { id: "s09", kind: "say", voice: "b", lang: "en", text: "Tank you for dis opportunity." },
    { id: "s10", kind: "say", voice: "guide", lang: "es", text: "Diego, las dos th: thank, con la lengua y sin voz; this, con la lengua y con voz. Thank you for this opportunity." },
    { id: "p08", kind: "prompt", es: "Gracias por esta oportunidad.", answers: [{ text: "Thank you for this opportunity" }, { text: "Thanks for this opportunity" }], think: 3.5, tags: ["th", "cognate"] },
    { id: "pr1", kind: "pair", a: { en: "What I mean is", es: "lo que quiero decir es" }, b: { en: "What I meant is", es: "lo que quería decir es" }, tags: ["tense", "final-consonant"] },
    { id: "rc2", kind: "recall", count: 2 },
    { id: "s11", kind: "say", voice: "guide", lang: "es", text: "Muy bien. Ya no te quedas en blanco: ganas tiempo como un londinense. Próximo: contar una historia." },
    { id: "s12", kind: "say", voice: "local", lang: "en", text: "Lovely. We'll be in touch. Thanks for coming in!" },
  ],
};
