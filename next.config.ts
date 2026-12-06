import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Tailwind CSS inlined in <head>: no render-blocking stylesheet request for first-time visitors.
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 70, 75, 80],
    deviceSizes: [375, 640, 750, 828, 1080, 1280, 1920],
    imageSizes: [96, 160, 240, 320, 420, 560],
    minimumCacheTTL: 2678400, // 31 days: the photos are content-hashed static imports
  },
  async headers() {
    return [
      {
        // Production deployments are also served on their *.vercel.app alias. Keep that copy out of search,
        // whatever the page's own robots meta says. Previews are vercel.app hosts too.
        source: "/:path*",
        has: [{ type: "host", value: "(?<host>.*\\.vercel\\.app)" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
