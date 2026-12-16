/**
 * Every lesson written into the app, safe to import on the phone (no server code): the twelve-module core, the
 * placement check and checkpoints, the labs, and Track B lessons. lib/lessons.ts serves them; the studio and the
 * Práctica page list them.
 */
import { LESSON_01 } from "@/content/lesson-01";
import { LESSON_02 } from "@/content/lesson-02";
import { LESSON_03 } from "@/content/lesson-03";
import { LESSON_04 } from "@/content/lesson-04";
import { LESSON_05 } from "@/content/lesson-05";
import { LESSON_06 } from "@/content/lesson-06";
import { LESSON_07 } from "@/content/lesson-07";
import { LESSON_08 } from "@/content/lesson-08";
import { LESSON_13 } from "@/content/lesson-13";
import { CHECKPOINT_1, CHECKPOINT_2, PLACEMENT } from "@/content/checks";
import { LABS } from "@/content/labs";
import type { Lesson } from "./types";

export const CORE_LESSONS: Lesson[] = [LESSON_01, LESSON_02, LESSON_03, LESSON_04, LESSON_05, LESSON_06, LESSON_07, LESSON_08];
export const CHECKS: Lesson[] = [PLACEMENT, CHECKPOINT_1, CHECKPOINT_2];
export const GRAMMAR_LESSONS: Lesson[] = [LESSON_13];
export { LABS };

/** Outside the twelve core modules: what the studio lists after them. */
export const EXTRA_LESSONS: Lesson[] = [...GRAMMAR_LESSONS, ...CHECKS, ...LABS];
export const ALL_LESSONS: Lesson[] = [...CORE_LESSONS, ...EXTRA_LESSONS];
