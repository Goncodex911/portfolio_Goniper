import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Workspace package ships raw TypeScript.
  transpilePackages: ["@portfolio/shared"],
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
