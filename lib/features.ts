/**
 * Feature flags (the owner, 17 Dec): music is hidden on Loop Deck by default, without deleting anything, and comes back
 * by setting LOOP_DECK_ENABLE_MUSIC_TOOLS=true in Vercel (then redeploy). Loop Deck's only music item is the Music
 * side of the switch at the top, which points to Lucas Deck; with music hidden, the whole switch strip goes, since a
 * switch with one side would do nothing.
 */
export function envBool(raw: string | undefined, fallback: boolean): boolean {
  if (raw === undefined || raw.trim() === "") return fallback;
  return ["1", "true", "yes", "on"].includes(raw.trim().toLowerCase());
}

/**
 * hearYourself (26 Dec, #12): play your own take straight after the model's, held in the page's memory only, never
 * saved or sent, gone when you leave. OFF until the owner says yes: set NEXT_PUBLIC_LOOP_DECK_HEAR_YOURSELF=true in
 * Vercel and redeploy. Even then it never appears for pupil seat codes (no pupil audio recordings).
 */
export type Features = { musicTools: boolean; hearYourself: boolean };

export function features(env: Record<string, string | undefined> = process.env): Features {
  return { musicTools: envBool(env.LOOP_DECK_ENABLE_MUSIC_TOOLS, false), hearYourself: envBool(env.NEXT_PUBLIC_LOOP_DECK_HEAR_YOURSELF, false) };
}
