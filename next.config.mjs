import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const apiBaseUrl = (process.env.NEXT_APP_API_BASE_URL || '').replace(/\/+$/, '')
const versionPrefix = process.env.NEXT_APP_API_VERSION_URL_PREFIX || ''

const nextConfig = {
  outputFileTracingRoot: projectRoot,
  env: {
    // API calls, including /media/*, always go to the backend origin.
    baseUrl: apiBaseUrl + versionPrefix,
    // Uploaded files are served by the same backend origin at /uploads/<file>.
    // Kept for older records that stored only a bare filename.
    mediaUrl: apiBaseUrl ? `${apiBaseUrl}/uploads` : '',
    version: versionPrefix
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
