/**
 * Result codes (1 Jan, the seventh set #18): a pupil's device shows a short code (seat, lesson, best estimate and a
 * check letter) that the teacher types in. No camera, no server, no names. The check letter catches most typos.
 */
const A = "0123456789abcdefghijklmnopqrstuvwxyz";
const check = (s: string) => A[[...s].reduce((n, ch, i) => n + (A.indexOf(ch) + 1) * (i + 1), 0) % 36]!;
export function encodeResult(seat: number, lesson: string, score: number): string {
  const body = `${Math.max(1, Math.min(99, Math.round(seat)))}-${lesson.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8)}-${Math.max(0, Math.min(95, Math.round(score)))}`;
  return `${body}-${check(body.replace(/-/g, ""))}`;
}
export function decodeResult(code: string): { seat: number; lesson: string; score: number } | null {
  const m = /^(\d{1,2})-([a-z0-9]{1,8})-(\d{1,2})-([a-z0-9])$/.exec(code.trim().toLowerCase());
  if (!m) return null;
  if (check(`${m[1]}${m[2]}${m[3]}`) !== m[4]) return null;
  return { seat: Number(m[1]), lesson: m[2]!, score: Number(m[3]) };
}
