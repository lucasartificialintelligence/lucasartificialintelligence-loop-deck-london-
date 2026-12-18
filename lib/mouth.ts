/**
 * Where the mouth goes (18 Dec, Gemini on the sounds hub: "the illustrations read as a very similar open-mouth face…
 * side-profile tongue/airflow cues make 'See where your mouth goes' earn its name"). One kind per sound, drawn by
 * components/MouthCue.tsx, with a plain caption in the learner's own language: no phonetics terms.
 */
export type MouthKind =
  | "open"
  | "spread"
  | "round"
  | "schwa"
  | "tap"
  | "trill"
  | "throat"
  | "silent"
  | "palatal"
  | "teeth"
  | "teethVoiced"
  | "lipTeeth"
  | "lipsSoft"
  | "softD"
  | "back"
  | "s"
  | "stop"
  | "breath"
  | "glide"
  | "tipRidge"
  | "lipsClosed";

export const MOUTH_KINDS: MouthKind[] = ["open", "spread", "round", "schwa", "tap", "trill", "throat", "silent", "palatal", "teeth", "teethVoiced", "lipTeeth", "lipsSoft", "softD", "back", "s", "stop", "breath", "glide", "tipRidge", "lipsClosed"];

export const MOUTH_TEXT: Record<"en" | "es", Record<MouthKind, string>> = {
  en: {
    open: "Jaw down, tongue low and flat.",
    spread: "Lips a little wide, tongue high and forward.",
    round: "Lips round and pushed forward, tongue back.",
    schwa: "Everything relaxed: a lazy, short sound.",
    tap: "The tip of the tongue flicks the ridge behind your top teeth, once.",
    trill: "Tongue tip loose on the ridge: let the air make it flutter.",
    throat: "Back of the tongue up near the soft roof: push rough air through.",
    silent: "Nothing at all: go straight to the vowel.",
    palatal: "The middle of the tongue presses the roof of your mouth.",
    teeth: "Tongue tip between your teeth, and blow.",
    teethVoiced: "Tongue tip between your teeth, and hum.",
    lipTeeth: "Top teeth rest on your bottom lip.",
    lipsSoft: "Lips almost touch, but air keeps flowing: never bite the lip.",
    softD: "Tongue tip just touches the back of your top teeth, lightly.",
    back: "Back of the tongue closes against the roof, then lets go.",
    s: "Tongue tip near the ridge: a thin hiss of air.",
    stop: "Tongue tip closes on the ridge, then lets go.",
    breath: "Mouth open: a puff of air, like fogging a mirror.",
    glide: "The tongue slides from one vowel to the next, in one beat.",
    tipRidge: "Tongue tip rests on the ridge behind your top teeth.",
    lipsClosed: "Lips close fully, then pop open: no hum.",
  },
  es: {
    open: "Mandíbula abajo, lengua baja y plana.",
    spread: "Labios un poco estirados, lengua alta y adelante.",
    round: "Labios redondos y hacia fuera, lengua atrás.",
    schwa: "Todo relajado: un sonido corto y perezoso.",
    tap: "La punta de la lengua toca una vez detrás de los dientes de arriba.",
    trill: "Punta de la lengua suelta arriba: deja que el aire la haga vibrar.",
    throat: "La parte de atrás de la lengua sube: el aire sale áspero.",
    silent: "Nada: pasa directamente a la vocal.",
    palatal: "El centro de la lengua aprieta el paladar.",
    teeth: "La punta de la lengua entre los dientes, y sopla.",
    teethVoiced: "La punta de la lengua entre los dientes, y que vibre.",
    lipTeeth: "Los dientes de arriba sobre el labio de abajo.",
    lipsSoft: "Los labios casi se tocan, pero el aire sigue saliendo.",
    softD: "La punta de la lengua roza los dientes de arriba, suave.",
    back: "La parte de atrás de la lengua cierra contra el paladar y suelta.",
    s: "Punta de la lengua cerca de los dientes: un silbido fino.",
    stop: "La punta de la lengua cierra arriba y suelta.",
    breath: "Boca abierta: un soplo de aire, como para empañar un espejo.",
    glide: "La lengua se desliza de una vocal a otra, en un solo golpe.",
    tipRidge: "La punta de la lengua apoyada detrás de los dientes de arriba.",
    lipsClosed: "Los labios se cierran del todo y se abren de golpe.",
  },
};
