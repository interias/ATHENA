import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  devIndicators: false,
  async rewrites() {
    return [{ source: "/", destination: "/asteria/index.html" }];
  },
  turbopack: { root: process.cwd() },
};

export default config;
