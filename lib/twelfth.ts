/**
 * The twelfth set (2 Jan 2027), studio checks, pure: lines too long to say in one breath (#26), lines translated
 * differently across packs (#27), and sets that differ in size between the two courses (#28).
 */
import { reviewItems } from "@/lib/tenth";
import * as T from "@/content/tenth";
import * as E from "@/content/eleventh";
import * as W from "@/content/twelfth";
import * as N from "@/content/ninth";
import { MORE_BRANCHES } from "@/content/conversations-more";

const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

export function lineLengths(max = 14) {
  return reviewItems()
    .map((i) => ({ ...i, words: words(i.say) }))
    .filter((i) => i.words > max)
    .sort((a, b) => b.words - a.words);
}

export function translationClashes() {
  const m = new Map<string, Set<string>>();
  for (const i of reviewItems()) {
    const k = i.say.trim().toLowerCase();
    m.set(k, (m.get(k) ?? new Set()).add(i.means.trim()));
  }
  return [...m].filter(([, v]) => v.size > 1).map(([say, v]) => ({ say, means: [...v] }));
}

type Both = { es: unknown[]; en: unknown[] };
export function missingTwins() {
  const sets: Record<string, Both> = {
    "Conversations (more)": MORE_BRANCHES,
    Cognates: { es: N.COGNATES.es.rules, en: N.COGNATES.en.rules },
    "Quick-fire": N.QUICKFIRE,
    "Wishes / if": N.WISH_IF,
    Signs: N.SIGNS,
    "Names and places": N.NAMES,
    "Casual ladder": N.SLANG_LADDER,
    Missions: N.MISSIONS,
    "Jump in": T.INTERRUPT,
    "My day": T.MY_DAY,
    "Ask back": T.ASK_BACK,
    Emails: T.EMAILS,
    "Small talk": T.SMALL_TALK,
    Complaints: T.COMPLAINTS,
    Overheard: T.OVERHEARD,
    Announcements: T.ANNOUNCEMENTS,
    "Can I do it?": T.CAN_DO,
    Twists: E.TWISTS,
    Instructions: E.INSTRUCTIONS,
    "Tongue twisters": E.TWISTERS,
    "Say it kinder": E.KINDER,
    News: E.NEWS,
    Feelings: E.FEELINGS,
    "Where is it?": W.WHERE,
    "Shopping lists": W.LISTS,
    Services: W.SERVICES,
    "Official calls": W.OFFICIAL,
    "Asking the teacher": W.TEACHER_HELP,
    Voicemails: W.VOICEMAILS,
    Overlap: W.OVERLAP,
    Sports: W.SPORTS,
    Routes: W.ROUTES,
  };
  return Object.entries(sets)
    .map(([set, v]) => ({ set, es: v.es.length, en: v.en.length }))
    .filter((r) => r.es !== r.en);
}
