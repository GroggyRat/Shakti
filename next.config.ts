import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /about was dropped until the owner's story arrives; its room photo and
  // lines now sit on /contact.
  async redirects() {
    return [{ source: "/about", destination: "/contact", permanent: false }];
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
};

export default nextConfig;
