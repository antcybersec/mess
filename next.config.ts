import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Avoid workspace root warning when multiple lockfiles exist
  turbopack: { root: process.cwd() },
};

export default nextConfig;
