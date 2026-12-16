import { NextResponse } from "next/server";
import { getLesson, listLessons } from "@/lib/lessons";

/** GET ?id=l01: one lesson and its stems (for the studio and the offline cache); no id: the list. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ lessons: await listLessons() });
  const found = await getLesson(id);
  return found ? NextResponse.json(found) : NextResponse.json({ error: "No such lesson" }, { status: 404 });
}
