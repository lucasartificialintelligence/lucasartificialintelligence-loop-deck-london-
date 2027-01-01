import { admin, STEMS_BUCKET } from "@/lib/supabase";

/**
 * The podcast feed (1 Jan, the ninth set #24): RSS 2.0 from recorded lines of published lessons. Until the owner has
 * recorded lines (stems) and published their lessons, the feed is valid but empty, with a note in its description.
 */
export const revalidate = 3600;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(req: Request) {
  const base = new URL(req.url).origin;
  const db = admin();
  let items: { title: string; url: string; guid: string; type: string }[] = [];
  if (db) {
    const pub = await db.from("lessons").select("id,script").eq("published", true).limit(500);
    const lessons = new Map(((pub.data ?? []) as { id: string; script: { title?: string } }[]).map((l) => [l.id, l.script?.title ?? l.id]));
    if (lessons.size) {
      const st = await db.from("stems").select("lesson_id,segment_id,path").in("lesson_id", [...lessons.keys()]).limit(300);
      items = ((st.data ?? []) as { lesson_id: string; segment_id: string; path: string }[]).map((s) => ({
        title: `${lessons.get(s.lesson_id)} · ${s.segment_id}`,
        url: db.storage.from(STEMS_BUCKET).getPublicUrl(s.path).data.publicUrl,
        guid: `${s.lesson_id}/${s.segment_id}`,
        type: /\.mp3$/i.test(s.path) ? "audio/mpeg" : /\.m4a$/i.test(s.path) ? "audio/mp4" : /\.ogg$/i.test(s.path) ? "audio/ogg" : "audio/webm",
      }));
    }
  }
  const note = items.length ? "Recorded lines from Loop Deck lessons. Listen, pause, say it back." : "No episodes yet: episodes appear here once lesson lines have been recorded by real voices and published.";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>Loop Deck · recorded lines</title>
<link>${base}/podcast</link>
<description>${esc(note)}</description>
<language>en-gb</language>
${items.map((i) => `<item><title>${esc(i.title)}</title><guid isPermaLink="false">${esc(i.guid)}</guid><enclosure url="${esc(i.url)}" length="0" type="${i.type}"/></item>`).join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
