import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The docs-kit engine ships TS/TSX source; Next compiles it (incl. its 'use client' boundaries).
  transpilePackages: ['docs-kit'],
};

export default nextConfig;
