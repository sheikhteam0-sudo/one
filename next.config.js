/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    domains: ['localhost'],
  },
  reactStrictMode: true,
  experimental: {
    appDir: true,
  },
  // Ensure proper file resolution for deployment
  webpack: (config, { isServer }) => {
    // Avoid optional logger deps breaking builds on platforms without them
    config.resolve = config.resolve || {}
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      'pino-pretty': false,
      pino: false,
    }
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      }
    }
    return config
  },
}

module.exports = nextConfig

