import type { NextConfig } from "next";
import { allowIndexing } from "./src/lib/indexing";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  images: {
    // 85 is the Trajetória portrait. 90 keeps the full-bleed founder photo sharp.
    qualities: [75, 85, 90],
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
