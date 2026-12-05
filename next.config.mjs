/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
    ]
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        { source: '/learn', destination: '/en/learn' },
        { source: '/resources', destination: '/en/resources' },
        { source: '/dictionary/:path*', destination: '/en/dictionary/:path*' },
      ],
    }
  },
}

export default nextConfig
