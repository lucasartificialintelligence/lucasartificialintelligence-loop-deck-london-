/**
 * How many times Loop Deck has been opened on this phone (27 Dec, growth #8): one per browser session, kept on the
 * phone only. Used to offer "add to home screen" after the third visit, never on the first.
 */
export const SESSIONS_KEY = "loopdeck.sessions";
export const NUDGE_KEY = "loopdeck.install-nudge";
export const NUDGE_AFTER = 3;
const LATER_DAYS = 7;

/** Count this visit once per browser session; returns the total. */
export function countSession(store: Storage = localStorage, tab: Storage = sessionStorage): number {
  let n = Number(store.getItem(SESSIONS_KEY)) || 0;
  if (!tab.getItem(SESSIONS_KEY)) {
    n += 1;
    store.setItem(SESSIONS_KEY, String(n));
    tab.setItem(SESSIONS_KEY, "1");
  }
  return n;
}

/** Show the nudge? Not before the 3rd visit, never after "no thanks", and not again for a week after "later". */
export function shouldNudge(sessions: number, choice: string | null, now = Date.now()): boolean {
  if (sessions < NUDGE_AFTER) return false;
  if (choice === "never" || choice === "installed") return false;
  if (choice?.startsWith("later:")) return now - Number(choice.slice(6)) > LATER_DAYS * 86400000;
  return true;
}
