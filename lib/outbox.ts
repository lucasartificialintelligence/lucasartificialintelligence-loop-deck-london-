"use client";
/**
 * Shared scores (and lost points, error codes) sent when there's signal: after a Tube ride with none, they wait here on
 * the phone and go out the next time it's online. At most 200 waiting; the oldest go first if it fills.
 */
const KEY = "loopdeck.outbox";
type Item = { url: string; body: unknown };

const read = (): Item[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]") as Item[];
  } catch {
    return [];
  }
};
const write = (q: Item[]) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(q.slice(-200)));
  } catch {
    /* full or private */
  }
};

async function post(i: Item): Promise<boolean> {
  try {
    const r = await fetch(i.url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(i.body), keepalive: true });
    return r.ok || r.status === 400;
  } catch {
    return false;
  }
}

/** Send now, or keep it for later. */
export async function send(url: string, body: unknown): Promise<void> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return write([...read(), { url, body }]);
  if (!(await post({ url, body }))) write([...read(), { url, body }]);
}

/** Send whatever is waiting (on load and when the phone comes back online). */
let flushing = false;
export async function flushOutbox(): Promise<void> {
  if (flushing) return;
  flushing = true;
  try {
    const q = read();
    const left: Item[] = [];
    for (const i of q) if (!(await post(i))) left.push(i);
    write(left);
  } finally {
    flushing = false;
  }
}
