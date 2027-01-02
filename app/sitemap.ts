import { PRINTABLES, TOPICS } from "@/content/printables";
import { SCENES } from "@/content/real-life";
import { GYM_PAGES } from "@/content/gym";
import { BRANCHES } from "@/content/more-2";
import { LONG } from "@/content/more-4";
import { READINGS } from "@/content/readings";
import { EXTENSIONS, ROLEPLAYS } from "@/content/roleplays";
import type { MetadataRoute } from "next";
import { ALL_LESSONS } from "@/lib/lessons-list";
import { phrasesFor } from "@/lib/phrase-pages";
import { ES_ALL } from "@/content/spanish";

const PAISES = ["mexico", "colombia", "argentina", "uruguay", "peru", "chile", "venezuela", "ecuador", "bolivia", "republica-dominicana", "cuba", "espana"];

/** Public pages for search engines: home, practice, the country pages and every lesson. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_ENGLISH_URL || "https://lucasartificialintelligence-loop-de.vercel.app").replace(/\/$/, "");
  return [
    { url: `${base}/` },
    { url: `${base}/practice` },
    { url: `${base}/spanish` },
    { url: `${base}/start` },
    { url: `${base}/alphabet/en` },
    { url: `${base}/sounds/en` },
    { url: `${base}/sounds/es` },
    { url: `${base}/alphabet/es` },
    ...["esf4", "esf5", "esf6", "esf7", "es01", "esrs", "es10", "es02", "es11", "es03", "es12", "esh1", "esh2", "esh3", "esh4", "esh5", "esh6", "esh7", "esh8", "esh9", "esh10", "esh11", "esh12", "esh13", "esh14", "esh15", "esh16", "esh17", "esh18", "esh19", "esh20", "esh21", "esh22", "esh23", "esh24", "esh25", "esh26", "esh27", "esh28", "esh29", "esh30", "esh31", "esh32", "esh33", "esh34", "esh35", "esh36", "esh37", "esh38", "esh39", "esh40", "esh41", "esh42", "esh43", "esh44", "esh45", "esh46", "esh47", "esh48", "esh49", "esh50", "esh51", "esh52", "esh53", "esh54", "esh55", "esh56", "esh57", "esh58", "esh59", "esh60", "esh61", "esh62", "esh63", "eslife1", "eslife2", "eslife3", "eslife4"].map((id) => ({ url: `${base}/spanish/${id}` })),
    // 27 Dec: every Spanish lesson added since (closing the gap with the English course).
    ...ES_ALL.filter((l) => /^(esr|espack|esc|eslab|esboss|esx)\d/.test(l.id)).map((l) => ({ url: `${base}/spanish/${l.id}` })),
    // 27 Dec: the phrasebooks, one page per phrase, plus regional words, gifts and the weekly challenge.
    { url: `${base}/how-to-say` },
    { url: `${base}/como-se-dice` },
    ...phrasesFor("es").map((p) => ({ url: `${base}/how-to-say/${p.slug}` })),
    ...phrasesFor("en").map((p) => ({ url: `${base}/como-se-dice/${p.slug}` })),
    { url: `${base}/regional` },
    { url: `${base}/regional?c=es` },
    { url: `${base}/gift` },
    { url: `${base}/gift?c=es` },
    { url: `${base}/sesenta?semana=1` },
    { url: `${base}/sesenta?c=es&semana=1` },
    { url: `${base}/escenas` },
    { url: `${base}/escenas?c=es` },
    { url: `${base}/frases` },
    { url: `${base}/sesenta` },
    { url: `${base}/sesenta?c=es` },
    { url: `${base}/calentamiento` },
    { url: `${base}/calentamiento?c=es` },
    { url: `${base}/spanish/trayecto` },
    ...EXTENSIONS.map((r) => ({ url: `${base}/mapa/${r.hack}` })),
    ...[...ROLEPLAYS, ...EXTENSIONS].map((r) => ({ url: `${base}/roleplay/${r.id}` })),
    ...EXTENSIONS.filter((r) => r.hack).map((r) => ({ url: `${base}/llamada/${r.hack}` })),
    // 26 Dec: the course map, placement, pattern index, review and weekly check, both courses.
    ...[...PRINTABLES.es, ...PRINTABLES.en].map((p) => ({ url: `${base}/make/${p.id}` })),
    ...TOPICS.map((t) => ({ url: `${base}/make/topic/${t.id}` })),
    ...["real-life", "day", "gym", "tour", "accessibility", "whiteboard", "teach/term", "teach/cover", "teach/cpd"].map((p) => ({ url: `${base}/${p}` })),
    ...GYM_PAGES.map((g) => ({ url: `${base}/gym/${g}` })),
    // The second 30 (30 Dec).
    ...["/branch", "/boss", "/culture", "/series", "/chants", "/taboo", "/tracks", "/my-week", "/together", "/voices", "/research", "/teach/pack", "/teach/rubric", "/teach/builder", "/teach/exchange", "/stress", "/swap", "/fix-it", "/retell", "/spell", "/messages", "/why", "/phrasebook", "/diary", "/club", "/work/hospitality", "/work/reception", "/teach/homework", "/teach/playlist", "/teach/letter", "/teach/mock", "/next", "/c1", "/long", "/interpret", "/words", "/debate", "/decks", "/newcomer", "/teen", "/primary", "/audio-lesson", "/slides", "/card", "/tv", "/teach/ks3", "/teach/department", "/teach/cover/run", "/teach/language-week", "/credits", "/for/adults", "/for/teachers", "/for/schools", "/for/workplaces", "/exams", "/verify", "/pattern-ladder", "/open-answers", "/decode", "/phone-menus", "/journal", "/fillers", "/partners", "/families", "/pair", "/trip", "/find", "/mix", "/wallet-card", "/my-data", "/mic-help", "/offices", "/parents-abroad", "/teach/standards", "/teach/cross", "/teach/passport", "/teach/parents-evening", "/grammar", "/verbs", "/write", "/dictation", "/accents", "/stories", "/daily", "/weak-spots", "/plan", "/reminders", "/phrase-of-the-day", "/lesson-text", "/work/care", "/work/building", "/work/retail", "/work/delivery", "/teach/heatmap", "/teach/assign", "/spanish-world/which", "/numbers", "/ask", "/swap-roles", "/opinion", "/another-way", "/polite", "/describe", "/bad-line", "/life", "/life/london", "/crash-course", "/share-phrase", "/from-lucas-deck", "/teach/assess", "/teach/starters", "/teach/mats", "/conversations", "/countdown", "/work", "/work/nurse", "/work/chef", "/work/developer", "/cognates", "/build-longer", "/quickfire", "/wish-if", "/signs", "/names-places", "/slang-ladder", "/missions", "/confidence", "/bedtime", "/reset", "/time-to-lock", "/coach", "/tutor-handover", "/story-choice", "/requested", "/podcast", "/teach/challenge", "/teach/department/overview", "/teach/term-report", "/subjects", "/subjects/maths", "/subjects/science", "/subjects/history", "/subjects/geography", "/subjects/art", "/subjects/music", "/subjects/pe", "/subjects/computing", "/subjects/re", "/shadow-talk", "/jump-in", "/phone-call", "/picture-story", "/my-day", "/ask-back", "/speed-ladder", "/accent-switch", "/interview", "/email-reply", "/small-talk", "/complaint-ladder", "/overheard", "/announcements", "/numbers-noise", "/snapshot", "/can-do", "/coach-playlist", "/subjects/command-words", "/subjects/letter", "/teach/topic-card", "/teach/quiz", "/teach/starter-maker", "/teach/department/term", "/twist-talk", "/give-instructions", "/twisters", "/say-it-kinder", "/news", "/feelings", "/doctor", "/renting", "/bank", "/volunteering", "/milestones", "/confidence-map", "/homework-code", "/subjects/quiz", "/subjects/practical", "/subjects/word-problems", "/newcomer/first-week", "/teach/homework-code", "/teach/cover/subjects", "/teach/pair-cards", "/phone-lab", "/memory-chain", "/where-is-it", "/shopping-relay", "/adaptive-talk", "/clarify", "/services", "/official-calls", "/voicemails", "/overlap", "/sports", "/directions", "/subjects/glossary", "/subjects/label", "/subjects/timeline", "/subjects/compass", "/subjects/ask-teacher", "/last-month", "/my-mix", "/line-history", "/week-goals", "/subjects/word-wall", "/teach/seating", "/teach/turns", "/teach/vocab-test", "/teach/word-of-the-day", "/scenario-cards", "/negotiate", "/car-hire", "/lost-property", "/life-events", "/compliments", "/weather-plans", "/story-continue", "/graded-listening", "/phone-in", "/echo", "/stress-meaning", "/subjects/maths-aloud", "/subjects/method", "/subjects/explain", "/subjects/family", "/phrase-map", "/move-up", "/topic-reminders", "/newcomer/timetable", "/teach/observe", "/teach/moderate", "/teach/pair-levels", "/teach/soundboard"].map((p) => ({ url: `${base}${p}` })),
    ...[...BRANCHES.es, ...BRANCHES.en].map((b) => ({ url: `${base}/branch/${b.id}` })),
    ...[...LONG.es, ...LONG.en].map((b) => ({ url: `${base}/long/${b.id}` })),
    ...[...SCENES.es, ...SCENES.en].map((s) => ({ url: `${base}/real-life/${s.id}` })),
    ...["map", "placement", "patterns", "review", "weekly", "mixups", "listen", "tune", "natural", "today", "search", "teach", "make", "outandabout", "hub/learn", "hub/speak", "hub/listen", "hub/exams", "hub/progress"].flatMap((r) => [{ url: `${base}/${r}` }, { url: `${base}/${r}?c=es` }]),
    { url: `${base}/leer` },
    { url: `${base}/direcciones` },
    { url: `${base}/hotseat` },
    { url: `${base}/briefing` },
    { url: `${base}/pivot` },
    { url: `${base}/ladder` },
    { url: `${base}/repair` },
    { url: `${base}/interrupt` },
    { url: `${base}/tone` },
    { url: `${base}/blind` },
    { url: `${base}/radar` },
    { url: `${base}/audit` },
    { url: `${base}/dialects` },
    ...READINGS.map((r) => ({ url: `${base}/leer/${r.id}` })),
    { url: `${base}/como-puntuamos` },
    { url: `${base}/privacidad` },
    ...PAISES.map((p) => ({ url: `${base}/para/${p}` })),
    ...ALL_LESSONS.map((l) => ({ url: `${base}/lesson/${l.id}` })),
  ];
}
