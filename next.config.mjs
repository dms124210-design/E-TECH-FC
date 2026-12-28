/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  images: { unoptimized: true },
  // The pre-rendered frontend lives in ./public and is read by the file route.
  // Include these files in Vercel's serverless function trace.
  outputFileTracingIncludes: {
    '/api/site/**': ['./public/**/*'],
    '/api/action/**': ['./public/**/*'],
  },
  async headers() {
    return [
      {
        source: '/api/action',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
    ];
  },
};

export default nextConfig;
