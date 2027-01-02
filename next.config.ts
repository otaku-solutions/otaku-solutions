import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'https', hostname: 'www.vectorlogo.zone' },
      { protocol: 'https', hostname: 'tally.so' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' }, // Google profile images
    ],
  },
  // Mastra and AI SDK packages need to run as server-side modules
  serverExternalPackages: [
    '@mastra/core',
    '@ai-sdk/openai',
    '@ai-sdk/anthropic',
  ],
  // Private pages: keep them out of search results.
  async headers() {
    const headers = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];
    return [
      '/playground/:path*',
      '/admin/:path*',
      '/demo/:path*',
      '/testimonial/:path*',
    ].map(
      (source) => ({ source, headers })
    );
  },
  async redirects() {
    return [
      // The Learning Hub is dropped; its only live part was the tutorials
      { source: '/resources', destination: '/resources/tutorials', permanent: true },
      // The old dashboard is removed
      { source: '/dashboard', destination: '/', permanent: true },
      // Free courses moved to the personal site
      { source: '/free', destination: 'https://chowderr.dev/#courses', permanent: true },
      // Membership and the live cohort moved to the personal site's community
      { source: '/membership', destination: 'https://chowderr.dev/community', permanent: true },
      { source: '/cohort', destination: 'https://chowderr.dev/community', permanent: true },
    ];
  },
  // Enable experimental features for server actions
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
    // One 404 page for every URL, across both root layouts ((app) and (site))
    globalNotFound: true,
  },
};

export default nextConfig;
