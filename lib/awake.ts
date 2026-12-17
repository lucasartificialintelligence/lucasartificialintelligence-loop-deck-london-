"use client";
/**
 * Keep the screen on while a lesson plays (the owner, 17 Dec). On Android a locked screen pauses the page, and the
 * microphone with it, so "you can lock the phone" was wrong there. Re-asked when the page comes back into view, since
 * the browser drops the lock when you switch away. Does nothing where the browser can't (no error).
 */
type Lock = { release: () => Promise<void> };
export function keepAwake(): () => void {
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
  const vis = () => void (document.visibilityState === "visible" && ask());
  void ask();
  document.addEventListener("visibilitychange", vis);
  return () => {
    on = false;
    document.removeEventListener("visibilitychange", vis);
    void lock?.release().catch(() => {});
    lock = null;
  };
}
