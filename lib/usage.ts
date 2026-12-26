/**
 * Privacy-respecting usage counts (26 Dec, #49). OFF until the owner says yes: NEXT_PUBLIC_USAGE_COUNTS=on (the page
 * sends) and USAGE_COUNTS=on (the server keeps). When on, a page view sends only the page and the day: no id, no
 * cookie, no IP address, nothing about the learner. Never from a pupil's seat code.
 */
export const usageOn = (env: Record<string, string | undefined> = { NEXT_PUBLIC_USAGE_COUNTS: process.env.NEXT_PUBLIC_USAGE_COUNTS }) => env.NEXT_PUBLIC_USAGE_COUNTS === "on";

/** "/cine/es_cine_001_perdido?c=es&x=1" → "/cine/es_cine_001_perdido?c=es": the page and the course, nothing else. */
export function pageOf(pathname: string, search: string): string {
  const path = pathname.replace(/[^a-z0-9/_-]/gi, "").slice(0, 80) || "/";
  return /[?&]c=es\b/.test(search) ? `${path}?c=es` : path;
}
