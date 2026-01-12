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
  // Enable experimental features for server actions
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
