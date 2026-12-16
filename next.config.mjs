/** @type {import('next').NextConfig} */
const nextConfig = {
  // The microphone is only asked for on the lesson page, never in the background.
  async headers() {
    return [{ source: "/(.*)", headers: [{ key: "Permissions-Policy", value: "microphone=(self)" }] }];
  },
};
export default nextConfig;
