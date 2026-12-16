import { NextResponse } from "next/server";
import { getLesson, listLessons } from "@/lib/lessons";

/** GET ?id=l01: one lesson and its stems (for the studio and the offline cache); no id: the list. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  // Published lessons change rarely: cached at the edge for five minutes, served stale for an hour while it refreshes.
  const cache = { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600" };
  if (!id) return NextResponse.json({ lessons: await listLessons() }, { headers: cache });
  const found = await getLesson(id);
  return found ? NextResponse.json(found, { headers: cache }) : NextResponse.json({ error: "No such lesson" }, { status: 404 });
}
