import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  transpilePackages: ["three"],
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default nextConfig;
