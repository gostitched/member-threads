/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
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
