const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    distDir: process.env.NEXT_DIST_DIR || (isDev ? '.next-dev' : '.next'),
    reactStrictMode: true,
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid stale .next/cache/webpack pack files on Windows paths with "#",
      // which can trigger "Cannot find module" / "missing required error components".
      config.cache = { type: 'memory' };
    }
    return config;
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'instagram.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https:; frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://www.youtube-nocookie.com; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://api.resend.com;",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/our-product',
        destination: '/en/products',
        statusCode: 301,
      },
      {
        source: '/about-us',
        destination: '/en/about',
        statusCode: 301,
      },
      {
        source: '/contact-us',
        destination: '/en/contact',
        statusCode: 301,
      },
      {
        source: '/contact',
        destination: '/en/contact',
        statusCode: 301,
      },
      {
        source: '/shop',
        destination: '/en/products',
        statusCode: 301,
      },
      {
        source: '/shop-2',
        destination: '/en/products',
        statusCode: 301,
      },
      {
        source: '/my-account',
        destination: '/en/contact',
        statusCode: 301,
      },
      {
        source: '/blog',
        destination: '/en',
        statusCode: 301,
      },
      // Removed Glass Products route redirects
      {
        source: '/glass',
        destination: '/en/products',
        statusCode: 301,
      },
      {
        source: '/en/glass',
        destination: '/en/products',
        statusCode: 301,
      },
      {
        source: '/hi/glass',
        destination: '/hi/products',
        statusCode: 301,
      },
      // Parent / Child Rosette restructure redirects
      {
        source: '/candles',
        destination: '/en/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/en/candles',
        destination: '/en/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/hi/candles',
        destination: '/hi/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/soaps',
        destination: '/en/products/rosette/soaps',
        statusCode: 301,
      },
      {
        source: '/en/soaps',
        destination: '/en/products/rosette/soaps',
        statusCode: 301,
      },
      {
        source: '/hi/soaps',
        destination: '/hi/products/rosette/soaps',
        statusCode: 301,
      },
      // Legacy query-based category filter redirects
      {
        source: '/products',
        has: [{ type: 'query', key: 'category', value: 'decor' }],
        destination: '/en/products/rosette/home-decor',
        statusCode: 301,
      },
      {
        source: '/products',
        has: [{ type: 'query', key: 'category', value: 'cups' }],
        destination: '/en/products/paper-cups',
        statusCode: 301,
      },
      {
        source: '/products',
        has: [{ type: 'query', key: 'category', value: 'candles' }],
        destination: '/en/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'decor' }],
        destination: '/en/products/rosette/home-decor',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'decor' }],
        destination: '/hi/products/rosette/home-decor',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'cups' }],
        destination: '/en/products/paper-cups',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'cups' }],
        destination: '/hi/products/paper-cups',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'candles' }],
        destination: '/en/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'candles' }],
        destination: '/hi/products/rosette/candles',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'soaps' }],
        destination: '/en/products/rosette/soaps',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'soaps' }],
        destination: '/hi/products/rosette/soaps',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'home-decor' }],
        destination: '/en/products/rosette/home-decor',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'home-decor' }],
        destination: '/hi/products/rosette/home-decor',
        statusCode: 301,
      },
      {
        source: '/en/products',
        has: [{ type: 'query', key: 'category', value: 'paper-cups' }],
        destination: '/en/products/paper-cups',
        statusCode: 301,
      },
      {
        source: '/hi/products',
        has: [{ type: 'query', key: 'category', value: 'paper-cups' }],
        destination: '/hi/products/paper-cups',
        statusCode: 301,
      },
    ];
  },
  };
};

module.exports = nextConfig;
