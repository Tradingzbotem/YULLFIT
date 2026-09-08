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
  async redirects() {
    return [
      { source: '/o-mnie', destination: '/#o-mnie', permanent: true },
      { source: '/sklep', destination: '/', permanent: true },
      { source: '/przepisy', destination: '/', permanent: true },
      { source: '/motywacja', destination: '/', permanent: true },
      { source: '/treningi-dieta', destination: '/', permanent: true },
      { source: '/program/indywidualny-trening', destination: '/', permanent: true },
      { source: '/program/swiadome-odzywianie', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
