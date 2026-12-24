import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: false,
  },
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;

// Enable local Cloudflare bindings during `next dev` without affecting Vercel builds
if (process.env.NODE_ENV === 'development' && !process.env.VERCEL) {
  void import('@opennextjs/cloudflare').then((m) => m.initOpenNextCloudflareForDev());
}
