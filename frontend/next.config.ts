import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  compress: true,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
