import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // cacheComponents is off: creating the per-request Redux store calls
  // Math.random() during render, which Cache Components rejects.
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
