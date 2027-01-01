// next.config.ts
import type { NextConfig } from "next";
import path from 'node:path';

const nextConfig: NextConfig = {
  cacheComponents: true,
  htmlLimitedBots: /.*/,
  partialPrefetching: true,
  webpack(config) {
    config.resolve.alias["next-intl/config"] = path.resolve(process.cwd(), "src/i18n/request.ts");
    return config;
  },
  turbopack: {
    resolveAlias: { "next-intl/config": "./src/i18n/request.ts" },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;