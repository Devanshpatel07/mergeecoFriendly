const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');
const redirects = require('./src/data/redirects');

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    distDir: process.env.NEXT_DIST_DIR || (isDev ? '.next-dev' : '.next'),
    ...(process.env.VERCEL || isDev ? {} : { output: 'standalone' }),
    reactStrictMode: true,
    webpack: (config, { dev }) => {
      if (dev) {
        // Avoid stale webpack pack files on Windows paths containing "#".
        config.cache = { type: 'memory' };
      }
      return config;
    },
    images: {
      formats: ['image/avif', 'image/webp'],
      remotePatterns: [
        { protocol: 'https', hostname: 'images.unsplash.com' },
        { protocol: 'https', hostname: 'instagram.com' },
      ],
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'DENY' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
            {
              key: 'Content-Security-Policy',
              value:
                "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob: https:; frame-src 'self' https://www.google.com https://maps.google.com https://www.youtube.com https://www.youtube-nocookie.com; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://api.resend.com https://api.web3forms.com; form-action 'self' https://api.web3forms.com;",
            },
          ],
        },
      ];
    },
    async redirects() {
      return redirects;
    },
  };
};

module.exports = nextConfig;
