import type { MetadataRoute } from "next";

/** Everything public may be indexed; the studio, previews, guest links and the API may not. */
export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_ENGLISH_URL || "https://lucasartificialintelligence-loop-de.vercel.app").replace(/\/$/, "");
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/studio", "/preview", "/api", "/embed"] }], sitemap: `${base}/sitemap.xml` };
}
