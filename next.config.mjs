/**
 * Security headers. The content security policy lets the app load only from itself, plus recorded lines from the
 * Supabase storage it uses: no third-party scripts, trackers or ads can run. Inline scripts are allowed because Next.js
 * needs them for its own page data. The microphone is only for this site, and only on request.
 */
const supabase = "https://*.supabase.co";
const csp = (frames) =>
  [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${supabase}`,
    `media-src 'self' data: blob: ${supabase}`,
    `connect-src 'self' data: blob: ${supabase}`,
    "font-src 'self' data:",
    "worker-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    `frame-ancestors ${frames}`,
  ].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    const common = [
      { key: "Permissions-Policy", value: "microphone=(self), camera=(), geolocation=()" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    ];
    return [
      // Everything except the embeddable ear quiz: never inside someone else's page.
      { source: "/((?!embed/).*)", headers: [...common, { key: "Content-Security-Policy", value: csp("'self'") }] },
      // The ear quiz (/embed/oido) is made to go in blogs and newsletters.
      { source: "/embed/:path*", headers: [...common, { key: "Content-Security-Policy", value: csp("*") }] },
    ];
  },
};
export default nextConfig;
