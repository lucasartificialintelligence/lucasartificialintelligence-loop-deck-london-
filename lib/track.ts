/**
 * Is this page part of the Spanish track? Lessons, the Spanish sounds and alphabet, /start for Spanish, and (18 Dec,
 * the owner's screenshot: a Spanish scene showed the English course's menu) the Spanish scenes, calls, maps and
 * summaries, plus the shared pages opened with ?c=es.
 */
export const spanishTrack = (path: string, learn: string | null, c: string | null = null) =>
  path.startsWith("/spanish") ||
  /^\/(sounds|alphabet)\/es(\/|$)/.test(path) ||
  (path === "/start" && learn === "es") ||
  /^\/roleplay\/(scene-esh\d+|dinner-es|gauntlet-es)$/.test(path) ||
  /^\/(llamada|mapa|resumen|dictado)\/esh\d+/.test(path) ||
  path.startsWith("/podcasts/es_") ||
  path.startsWith("/cine/es_") ||
  path.startsWith("/classroom/es_") ||
  path.startsWith("/chapters/es_") ||
  path.startsWith("/karaoke/es_") ||
  path.startsWith("/gcse") ||
  // 27 Dec: the Spanish phrasebook ("How to say … in Spanish") belongs to the Spanish course.
  path.startsWith("/how-to-say") ||
  // 28 Dec: the Spanish course's cut-and-make pieces.
  path.startsWith("/make/es-") ||
  // 30 Dec: the Spanish course's real-life scenes.
  path.startsWith("/real-life/es-") ||
  c === "es";
