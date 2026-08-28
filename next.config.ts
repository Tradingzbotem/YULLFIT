import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // package.json w C:\Users\akade sprawia, że Next zgaduje zły root workspace
  outputFileTracingRoot: path.resolve(__dirname),
  turbopack: {
    // Wymusza właściwy root dla Turbopack (bez zgadywania po lockfile)
    root: path.resolve(__dirname),
  },
  experimental: {},
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
