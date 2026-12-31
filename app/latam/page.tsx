/** The Latin American pilot (30 Dec) became the Mexico pack in "Spanish around the world" (31 Dec). */
import { redirect } from "next/navigation";

export default function Page() {
  redirect("/spanish-world/mx");
}
