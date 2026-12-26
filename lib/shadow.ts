/**
 * Shadow mode (26 Dec, #17): one switch, remembered on this phone, that films, podcasts and Read along all follow.
 * After each line the player waits long enough for you to say it back. The phone doesn't listen: the pause is yours.
 */
export const SHADOW_KEY = "loopdeck.shadow";
export const readShadow = (): boolean => {
  try {
    return localStorage.getItem(SHADOW_KEY) === "1";
  } catch {
    return false;
  }
};
export const writeShadow = (on: boolean) => {
  try {
    localStorage.setItem(SHADOW_KEY, on ? "1" : "0");
    window.dispatchEvent(new Event("loopdeck-shadow"));
  } catch {
    /* private mode */
  }
};
/** How long to leave for saying a line back: about the time it took to hear, slower speech gets more. */
export const shadowGap = (text: string, rate = 1) => Math.round(Math.min(9000, 1200 + text.split(/\s+/).filter(Boolean).length * 480) / Math.max(0.6, rate));
