/**
 * Reading usage counts (31 Dec, the sixth set #20): where people drop out between lessons in order, and visits from
 * ambassador codes. Pure, so it's tested. Counts only.
 */
export type Count = { page: string; views: number };

/** Lesson pages in course order, each with the share of the previous lesson's views it kept. */
export function dropOff(rows: Count[], order: string[]): { page: string; views: number; kept: number | null }[] {
  const by = new Map(rows.map((r) => [r.page, r.views]));
  return order.map((page, i) => {
    const views = by.get(page) ?? 0;
    const prev = i ? (by.get(order[i - 1]!) ?? 0) : 0;
    return { page, views, kept: i && prev ? Math.round((views / prev) * 100) : null };
  });
}
export const refCounts = (rows: Count[]) => rows.filter((r) => /^\/ref\/[a-z2-9]{4}$/.test(r.page)).map((r) => ({ code: r.page.slice(5), views: r.views }));

/** Recognition problems by browser: how many, of what kind, on how many devices (1 Jan). */
export function byBrowser(rows: { browser: string; code: string; device_id: string }[]) {
  const m = new Map<string, { total: number; devices: Set<string>; codes: Map<string, number> }>();
  for (const r of rows) {
    const e = m.get(r.browser) ?? { total: 0, devices: new Set(), codes: new Map() };
    e.total++;
    e.devices.add(r.device_id);
    e.codes.set(r.code, (e.codes.get(r.code) ?? 0) + 1);
    m.set(r.browser, e);
  }
  return [...m]
    .map(([browser, e]) => ({ browser, total: e.total, devices: e.devices.size, perDevice: Math.round((e.total / e.devices.size) * 10) / 10, codes: [...e.codes].sort((a, b) => b[1] - a[1]).map(([code, n]) => ({ code, n })) }))
    .sort((a, b) => b.perDevice - a.perDevice);
}

/** Phrase requests grouped (1 Jan, review #13): the same ask, however it's typed, with how many learners asked. */
export function groupRequests(rows: { text: string }[]) {
  const norm = (t: string) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9 ]+/g, "").replace(/\s+/g, " ").trim();
  const m = new Map<string, { text: string; n: number }>();
  for (const r of rows) {
    const k = norm(r.text);
    if (!k) continue;
    const e = m.get(k);
    if (e) e.n++;
    else m.set(k, { text: r.text.trim(), n: 1 });
  }
  return [...m.values()].sort((a, b) => b.n - a.n);
}
