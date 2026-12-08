/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

export default {
  reactStrictMode: true,
  poweredByHeader: false,
  // Pages the old Member Threads site had (/quote, /custom, /work): keep their links working. /about and /catalog still exist.
  async redirects() {
    return [
      { source: '/quote', destination: '/order', permanent: true },
      { source: '/custom', destination: '/order', permanent: true },
      { source: '/work', destination: '/inspiration', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    // Catalog photos are fetched from the dashboard once, server-side, and served from
    // this site (see src/lib/catalog/fast.ts). An asset URL is per file, so a month is safe.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://app.gostitched.com').hostname,
        pathname: '/api/embed/v1/catalog/**',
      },
    ],
    minimumCacheTTL: 2678400,
  },
};
