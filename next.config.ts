import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    qualities: [75, 90]
  },
  trailingSlash: true,
};

export default nextConfig;
