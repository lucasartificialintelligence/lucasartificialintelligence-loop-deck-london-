import { phraseIndex } from "@/lib/phrase-index";

/** The phrase finder's index for this course, built once at deploy. */
export const dynamic = "force-static";
export function GET() {
  return Response.json(phraseIndex("es"), { headers: { "Cache-Control": "public, max-age=3600" } });
}
