import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'YULLFIT',
    short_name: 'YULLFIT',
    description: 'Trening, odżywianie i wsparcie bez skrajności.',
    start_url: '/',
    display: 'standalone',
    background_color: '#12061f',
    theme_color: '#7e3ff2',
    icons: [
      { src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' },
    ],
  };
}


