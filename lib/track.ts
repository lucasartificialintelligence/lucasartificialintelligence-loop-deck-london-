/** Is this page part of the Spanish track (lessons, the Spanish sounds and alphabet, or /start for Spanish)? */
export const spanishTrack = (path: string, learn: string | null) => path.startsWith("/spanish") || /^\/(sounds|alphabet)\/es(\/|$)/.test(path) || (path === "/start" && learn === "es");
