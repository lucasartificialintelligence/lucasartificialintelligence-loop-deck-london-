/** Two dots under an item: ● ○ one clean hit, ● ● locked in (two clean hits, one from memory). No words needed. */
import { locked, type Mastery } from "@/lib/drill";

export default function Pips({ m, label }: { m?: Mastery; label?: string }) {
  const one = (m?.hits ?? 0) >= 1;
  const two = !!m && locked(m);
  return (
    <span className="pips" role="img" aria-label={label ?? `${two ? 2 : one ? 1 : 0} / 2`}>
      <i className={one ? "on" : ""} />
      <i className={two ? "on" : ""} />
    </span>
  );
}
