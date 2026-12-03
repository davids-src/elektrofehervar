/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: '/referenciak',
        destination: '/szolgaltatasok',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
