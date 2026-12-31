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
