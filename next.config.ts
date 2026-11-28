import type { NextConfig } from "next";

const devHostname = process.env.DEVHUB_DEV_HOSTNAME?.trim();

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: devHostname ? [devHostname] : undefined,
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
