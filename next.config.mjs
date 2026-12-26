import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** @type {import('next').NextConfig} */
const projectRoot = path.dirname(fileURLToPath(import.meta.url))

// Production backend (defaults ensure production hits the correct API even if env vars are missing).
const DEFAULT_API_BASE_URL = 'https://api.abhushangallery.com'
const DEFAULT_API_VERSION_PREFIX = '/api/v1'

const apiBaseUrl = (
  process.env.NEXT_APP_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, '')
const versionPrefix =
  process.env.NEXT_APP_API_VERSION_URL_PREFIX || DEFAULT_API_VERSION_PREFIX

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
  poweredByHeader: false,
  eslint: {
    ignoreDuringBuilds: true
  },
  images: {
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**'
      }
    ]
  },
  experimental: {
    optimizePackageImports: [
      'lucide-react',
      'react-icons',
      'lodash',
      'date-fns',
      'framer-motion'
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
    },
    {
      source: '/vacancy/:slug',
      destination: '/vacancies/:slug',
      permanent: true
    }
  ]
}

export default nextConfig
