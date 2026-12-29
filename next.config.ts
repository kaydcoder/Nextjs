import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  image: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
        port: '',
        pathname: '/my-bucker/**',
        search: '',
      },
    ],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'unsplash.com',
        port: '',
        pathname: '/photos/**',
        search: '',
      }
    ]
  }
};

export default nextConfig;
