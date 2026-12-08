import type { NextConfig } from "next";
import { allowIndexing } from "./src/lib/indexing";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // 85 is used by the Trajetória portrait; 75 is the Next.js default.
    qualities: [75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "editorathoth.com.br" },
      { protocol: "https", hostname: "escola.mpu.mp.br" },
      { protocol: "https", hostname: "lumenjuris.com.br" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    if (allowIndexing()) return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
