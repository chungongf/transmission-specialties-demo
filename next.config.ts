import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/transmission-specialties-demo",
  assetPrefix: "/transmission-specialties-demo/",
  images: { unoptimized: true },
  trailingSlash: true,
  cacheComponents: false,
  partialPrefetching: false,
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
