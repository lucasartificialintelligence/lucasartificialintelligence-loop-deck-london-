/**
 * Levels of the reading stories and podcast episodes (generated from content/readings.ts and content/podcasts/*.json by
 * a script; tests/activity-level.test.ts checks it still matches). Kept small so every page can carry it.
 * "beginner+intermediate:A2–B1" = a span, with the CEFR to show.
 */
export const LEVEL_MAP: Record<string, string> = {
  "/leer/cafe-plaza": "beginner",
  "/leer/piso-nuevo": "beginner",
  "/leer/domingo-parque": "beginner",
  "/leer/tren-perdido": "intermediate",
  "/leer/cena-sorpresa": "intermediate",
  "/leer/vecino-cuarto": "intermediate",
  "/leer/otra-ciudad": "advanced",
  "/leer/entrevista": "advanced",
  "/leer/fiesta-perdon": "advanced",
  "/leer/mercado-sabado": "beginner",
  "/leer/cumple-abuela": "beginner",
  "/leer/clase-baile": "beginner",
  "/leer/dia-lluvia": "beginner",
  "/leer/bici-prestada": "intermediate",
  "/leer/finde-playa": "intermediate",
  "/leer/sin-llaves": "intermediate",
  "/leer/receta-abuela": "intermediate",
  "/leer/noche-aeropuerto": "advanced",
  "/leer/carta-sin-enviar": "advanced",
  "/leer/trabajar-casa": "advanced",
  "/leer/huerto-barrio": "advanced",
  "/podcasts/es_pod_001_finanzas": "intermediate",
  "/podcasts/es_pod_002_roles": "intermediate",
  "/podcasts/es_pod_003_familia": "beginner+intermediate:A2–B1",
  "/podcasts/en_pod_001_money": "intermediate",
  "/podcasts/en_pod_002_roles": "intermediate",
  "/podcasts/en_pod_003_family": "beginner+intermediate:A2–B1",
};
