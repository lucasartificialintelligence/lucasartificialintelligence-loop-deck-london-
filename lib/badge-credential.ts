/**
 * Verifiable completion badges (31 Dec): the Open Badges 3.0 credential Loop Deck signs. Pure, for the server route
 * and the tests. What it claims, and no more: that this learner's own device recorded completing something in Loop
 * Deck. Loop Deck didn't supervise it, so the badge says so. It says "completed", never "certified", and carries a name
 * only if the adult learner types one. Nothing is stored: the server signs and forgets.
 */
import { PACKS, inName } from "@/content/countries";
import { BOSS_PASS } from "@/content/pack-tools";
import { COURSE_MAP } from "@/content/course-map";
import { SITE_URL } from "@/lib/site";

type C = "en" | "es";
/** Kept in step with milestones() in components/More3 (a test checks they match). */
export const MILESTONE_NAMES: Record<string, { en: string; es: string }> = {
  first: { en: "First line spoken", es: "Primera frase dicha" },
  "100": { en: "100 lines spoken", es: "100 frases dichas" },
  "500": { en: "500 lines spoken", es: "500 frases dichas" },
  "10min": { en: "10 minutes spoken out loud", es: "10 minutos hablados en voz alta" },
  "60min": { en: "An hour spoken out loud", es: "Una hora hablada en voz alta" },
  boss: { en: "First boss level beaten", es: "Primer nivel final superado" },
  phrases: { en: "10 phrases saved", es: "10 frases guardadas" },
  diary: { en: "Can-do diary kept for 3 weeks", es: "Diario de logros 3 semanas" },
};

export const NOT_SUPERVISED = {
  en: "Recorded on the learner's own device while practising with Loop Deck. Loop Deck did not supervise it. This shows something completed in Loop Deck; it is not a certificate, a qualification or an official CEFR level.",
  es: "Registrado en el propio dispositivo del alumno mientras practicaba con Loop Deck. Loop Deck no lo supervisó. Muestra algo completado en Loop Deck; no es un certificado, ni un título, ni un nivel oficial del MCER.",
};

export type BadgeRequest = { course: C; badge: string; at: string; name?: string; adult: boolean };
export type Achievement = { key: string; title: { en: string; es: string }; criteria: { en: string; es: string } };

/** Only badges Loop Deck actually has; the title comes from here, never from the request. */
export function achievementFor(course: C, badge: string): Achievement | null {
  const lang = course === "es" ? "Spanish (Spain)" : "English (London)";
  const langEs = course === "es" ? "español de España" : "inglés de Londres";
  const pk = /^pack-([a-z]+)$/.exec(badge);
  if (pk) {
    const p = course === "es" ? PACKS.find((x) => x.id === pk[1]) : undefined;
    return p ? { key: `es-pack-${p.id}`, title: { en: `Completed: Spanish from ${inName(p)} pack (pilot)`, es: `Completado: paquete de español de ${p.nameEs} (piloto)` }, criteria: { en: `Averaged ${BOSS_PASS}% or more, by the phone's speech estimate, on the boss level of the Loop Deck pack "Spanish from ${inName(p)}": one line from each of its scenes.`, es: `Obtuvo una media del ${BOSS_PASS} % o más, según la estimación de voz del móvil, en el nivel final del paquete «El español de ${p.nameEs}» de Loop Deck: una frase de cada escena.` } } : null;
  }
  const m = /^(stage|boss|ms)-([a-z0-9]+)$/.exec(badge);
  if (!m) return null;
  const [, kind, id] = m;
  if (kind === "ms") {
    const n = MILESTONE_NAMES[id!];
    return n ? { key: `${course}-ms-${id}`, title: { en: `Completed: ${n.en} (${lang})`, es: `Completado: ${n.es} (${langEs})` }, criteria: { en: `Reached the milestone "${n.en}" in the Loop Deck ${lang} course.`, es: `Alcanzó el hito «${n.es}» en el curso de ${langEs} de Loop Deck.` } } : null;
  }
  const st = COURSE_MAP[course].find((s) => s.id === id);
  if (!st) return null;
  if (kind === "stage")
    return { key: `${course}-stage-${id}`, title: { en: `Completed: stage ${st.cefr} · ${st.title.en} (${lang})`, es: `Completado: etapa ${st.cefr} · ${st.title.es} (${langEs})` }, criteria: { en: `Completed at least 80% of the activities of the Loop Deck stage "${st.title.en}". The ${st.cefr} label is Loop Deck's estimate of the stage's level.`, es: `Completó al menos el 80 % de las actividades de la etapa «${st.title.es}» de Loop Deck. La etiqueta ${st.cefr} es la estimación de Loop Deck del nivel de la etapa.` } };
  return { key: `${course}-boss-${id}`, title: { en: `Completed: boss level ${st.cefr} (${lang})`, es: `Completado: nivel final ${st.cefr} (${langEs})` }, criteria: { en: `Averaged 75% or more, by the phone's speech estimate, over at least six mixed spoken lines from the stage "${st.title.en}", in three minutes.`, es: `Obtuvo una media del 75 % o más, según la estimación de voz del móvil, en al menos seis frases mezcladas de la etapa «${st.title.es}», en tres minutos.` } };
}

export const cleanName = (s: unknown): string | undefined => {
  const t = String(s ?? "").normalize("NFC").replace(/\s+/g, " ").trim();
  return t && /^[\p{L}][\p{L}\p{M} .'-]{0,59}$/u.test(t) ? t : undefined;
};

export function checkRequest(b: unknown, now = Date.now()): { ok: true; req: BadgeRequest; a: Achievement } | { ok: false; error: string } {
  const r = (b ?? {}) as Record<string, unknown>;
  if (r.adult !== true) return { ok: false, error: "adult" };
  if (r.course !== "es" && r.course !== "en") return { ok: false, error: "course" };
  const a = achievementFor(r.course, String(r.badge ?? ""));
  if (!a) return { ok: false, error: "badge" };
  const at = Date.parse(String(r.at ?? ""));
  if (!Number.isFinite(at) || at > now + 60_000 || at < Date.parse("2025-01-01")) return { ok: false, error: "date" };
  if (r.name !== undefined && r.name !== "" && !cleanName(r.name)) return { ok: false, error: "name" };
  return { ok: true, req: { course: r.course, badge: String(r.badge), at: new Date(at).toISOString(), name: cleanName(r.name), adult: true }, a };
}

export const ISSUER_ID = `${SITE_URL}/api/badges/issuer`;
export const KEY_ID = `${ISSUER_ID}#key-1`;

/** The unsigned Open Badges 3.0 credential. `id` is random per issue; nothing about it is kept. */
export function buildCredential(req: BadgeRequest, a: Achievement, id: string, issuedAt = new Date()) {
  const ui = req.course === "es" ? "en" : "es";
  return {
    "@context": ["https://www.w3.org/ns/credentials/v2", "https://purl.imsglobal.org/spec/ob/v3p0/context-3.0.3.json"],
    id: `urn:uuid:${id}`,
    type: ["VerifiableCredential", "OpenBadgeCredential"],
    issuer: { id: ISSUER_ID, type: ["Profile"], name: "Loop Deck", url: SITE_URL },
    validFrom: issuedAt.toISOString(),
    name: a.title[ui],
    credentialSubject: {
      type: ["AchievementSubject"],
      ...(req.name ? { identifier: [{ type: "IdentityObject", identityHash: req.name, identityType: "name", hashed: false }] } : {}),
      activityEndDate: req.at,
      achievement: {
        id: `${SITE_URL}/badges#${a.key}`,
        type: ["Achievement"],
        achievementType: "Achievement",
        name: a.title[ui],
        description: NOT_SUPERVISED[ui],
        criteria: { narrative: `${a.criteria[ui]} ${NOT_SUPERVISED[ui]}` },
        inLanguage: ui === "en" ? "en-GB" : "es-ES",
      },
    },
  };
}
