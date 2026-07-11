/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.bongo.app', 'images.bongo.app', 'avatars.bongo.app'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.bongo.app',
      },
    ],
  },
  env: {
    API_URL: process.env.API_URL || 'http://localhost:8080',
    WS_URL: process.env.WS_URL || 'ws://localhost:8081',
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
