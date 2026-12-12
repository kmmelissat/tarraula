import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Optimización desactivada por ahora (sin cuota en Vercel). Quitar para reactivarla.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "tarraula.us" }],
  },
  /* config options here */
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
};

export default nextConfig;
