import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  // 静态导出不需要 experimental.appDir，Next.js 15 默认启用 App Router
};

export default nextConfig;
