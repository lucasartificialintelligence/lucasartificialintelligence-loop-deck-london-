/**
 * The course names, in one place (26 Dec, #46: "Settle the names"). The English course is "London English" until the
 * owner decides; "London Flow" waits on a trademark search and a domain check, which a person has to do. To rename it,
 * change ENGLISH_COURSE here (or set NEXT_PUBLIC_ENGLISH_COURSE_NAME in Vercel) and redeploy: every shown name follows.
 */
export const ENGLISH_COURSE = process.env.NEXT_PUBLIC_ENGLISH_COURSE_NAME || "London English";
export const SPANISH_COURSE = "Spanish";
export const BRAND = "Loop Deck";
export const englishTitle = `${BRAND} · ${ENGLISH_COURSE}`;
