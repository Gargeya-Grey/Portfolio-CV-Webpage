import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
    agentUpgrade: "security",
  },
  serverExternalPackages: ["@opennextjs/cloudflare"],
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/logo/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/og-image.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/site.webmanifest",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/Gargeya-Sharma-CV.pdf",
        headers: [
          { key: "Link", value: '<https://cv.sgargeya.com>; rel="canonical"' },
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    // Google crawled a false /$ URL and reports it as a 404. It was never a real page.
    return [{ source: "/$", destination: "/", permanent: true }];
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
// Not in a build: it starts the Cloudflare runtime, which the build machines of Vercel cannot run.
if (process.env.NODE_ENV === "development") initOpenNextCloudflareForDev();
