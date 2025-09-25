import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    cacheComponents: true,
    cacheLife: {
      default: {
        // Revalidation should happeon on demand
        revalidate: 60 * 60 * 24 * 90, // 90 days
      },
    },
  },
};

export default nextConfig;
