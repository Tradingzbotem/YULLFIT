import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {
    // Wymusza właściwy root dla Turbopack (bez zgadywania po lockfile)
    root: path.resolve(__dirname),
  },
  experimental: {},
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
