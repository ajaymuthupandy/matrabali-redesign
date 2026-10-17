import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  images: {
    // Photos are pre-enhanced; serve them at high quality (Next's default of 75 softens them).
    qualities: [90],
    // Keep Vercel image transformations and cache usage low: one modern format, fewer
    // width variants, and a long cache since the photos rarely change.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1200, 1920, 2400],
    imageSizes: [64, 128, 256, 384],
    minimumCacheTTL: 2678400, // 31 days
  },
  partialPrefetching: true,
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
