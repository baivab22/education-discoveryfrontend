import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const nextConfig = {
  outputFileTracingRoot: projectRoot,
  env: {
    baseUrl:
      (process.env.NEXT_APP_API_BASE_URL || '') +
      (process.env.NEXT_APP_API_VERSION_URL_PREFIX || ''),
    mediaUrl: process.env.NEXT_APP_MEDIA_BASE_URL,
    version: process.env.NEXT_APP_API_VERSION_URL_PREFIX
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  },
  redirects: async () => [
    {
      source: '/:universitySlug/programs/:programSlug',
      destination: '/programs/:programSlug',
      permanent: true
    },
    {
      source: '/membership/apply',
      destination: '/membership',
      permanent: true
    }
  ]
}

export default nextConfig
