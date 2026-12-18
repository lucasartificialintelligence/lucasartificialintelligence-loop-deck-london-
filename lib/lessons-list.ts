/**
 * Every lesson written into the app, safe to import on the phone (no server code): the twelve-module core, the
 * placement check and checkpoints, the London Life packs, the labs, and Track B lessons. lib/lessons.ts serves them; the studio and the
 * Práctica page list them.
 */
import { EN_ADVANCED } from "@/content/advanced";
import { LESSON_01 } from "@/content/lesson-01";
import { LESSON_02 } from "@/content/lesson-02";
import { LESSON_03 } from "@/content/lesson-03";
import { LESSON_04 } from "@/content/lesson-04";
import { LESSON_05 } from "@/content/lesson-05";
import { LESSON_06 } from "@/content/lesson-06";
import { LESSON_07 } from "@/content/lesson-07";
import { LESSON_08 } from "@/content/lesson-08";
import { LESSON_09 } from "@/content/lesson-09";
import { LESSON_10 } from "@/content/lesson-10";
import { LESSON_11 } from "@/content/lesson-11";
import { LESSON_12 } from "@/content/lesson-12";
import { LESSON_13 } from "@/content/lesson-13";
import { CHECKPOINT_1, CHECKPOINT_2, CHECKPOINT_3, PLACEMENT } from "@/content/checks";
import { LABS as LABS_1 } from "@/content/labs";
import { LAB_GROOVE, LABS_2 } from "@/content/labs2";
import { PACKS as PACKS_1 } from "@/content/packs";
import { OVERHEAR } from "@/content/dialogues";
import { EPISODES } from "@/content/story";
import { RESCUES as RESCUES_1 } from "@/content/rescue";
import { BOSSES, LABS_3 } from "@/content/labs3";
import { PACKS_2, RESCUE_EMERGENCY, WELCOME } from "@/content/packs2";
import { CHUNKS } from "@/content/chunks";
import { ENGLISH_FOUNDATION } from "@/content/english-foundation";
import { EN_TIPS } from "@/content/english-tips";
import type { Lesson } from "./types";

/** The twelve, each with its episode of the Ana and Diego story (content/story.ts). */
export const CORE_LESSONS: Lesson[] = [LESSON_01, LESSON_02, LESSON_03, LESSON_04, LESSON_05, LESSON_06, LESSON_07, LESSON_08, LESSON_09, LESSON_10, LESSON_11, LESSON_12].map((l) => (EPISODES[l.id] ? { ...l, episode: EPISODES[l.id] } : l));
export const CHECKS: Lesson[] = [PLACEMENT, CHECKPOINT_1, CHECKPOINT_2, CHECKPOINT_3];
export const GRAMMAR_LESSONS: Lesson[] = [LESSON_13];
/** The five-minute ear labs first, then the longer drills. */
export const LABS: Lesson[] = [LAB_GROOVE, ...LABS_2, ...LABS_1, ...LABS_3, ...EN_ADVANCED];
export { BOSSES, WELCOME };
export const PACKS: Lesson[] = [OVERHEAR, ...PACKS_1, ...PACKS_2];
export const RESCUES: Lesson[] = [...RESCUES_1, RESCUE_EMERGENCY];

/** Outside the twelve core modules: what the studio lists after them. */
export const EXTRA_LESSONS: Lesson[] = [WELCOME, CHUNKS, ...ENGLISH_FOUNDATION, ...EN_TIPS, ...GRAMMAR_LESSONS, ...CHECKS, ...RESCUES, ...PACKS, ...LABS, ...BOSSES];
export const ALL_LESSONS: Lesson[] = [...CORE_LESSONS, ...EXTRA_LESSONS];
