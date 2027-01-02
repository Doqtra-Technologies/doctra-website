import type { NextConfig } from "next";

const securityHeaders = [
  { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  // Put title and description in the initial <head> for every visitor instead of streaming them in.
  htmlLimitedBots: /.*/,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [50, 75],
    deviceSizes: [640, 828, 1080, 1200, 1440, 1920, 2400],
  },
  /* The old Netlify address keeps its visitors and search ranking by sending both to the real domain. */
  async redirects() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: "doqtratechnology.netlify.app" }],
      destination: "https://www.doqtra.com/:path*",
      permanent: true,
    }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
