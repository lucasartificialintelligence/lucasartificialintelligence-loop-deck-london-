"use client";
/**
 * Keep the screen on while a lesson plays (the owner, 17 Dec). On Android a locked screen pauses the page, and the
 * microphone with it, so "you can lock the phone" was wrong there. Re-asked when the page comes back into view, since
 * the browser drops the lock when you switch away. Does nothing where the browser can't (no error).
 */
type Lock = { release: () => Promise<void> };
/**
 * `onLeave`: called when the learner switches away from the page on Android (the owner, 17 Dec: "it keeps on beeping
 * when I come out of the app"). There the page can't listen in the background, so the lesson kept starting the mic
 * for nothing, and Android beeps every time the mic starts. iPhone and computers keep playing, as before.
 */
export function keepAwake(onLeave?: () => void): () => void {
  let lock: Lock | null = null;
  let on = true;
  const ask = async () => {
    try {
      const wl = (navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<Lock> } }).wakeLock;
      if (on && wl && document.visibilityState === "visible") lock = await wl.request("screen");
    } catch {
      /* not allowed here */
    }
  };
  const vis = () => {
    if (document.visibilityState === "visible") void ask();
    else if (onLeave && /Android/i.test(navigator.userAgent || "")) onLeave();
  };
  void ask();
  document.addEventListener("visibilitychange", vis);
  return () => {
    on = false;
    document.removeEventListener("visibilitychange", vis);
    void lock?.release().catch(() => {});
    lock = null;
  };
}
