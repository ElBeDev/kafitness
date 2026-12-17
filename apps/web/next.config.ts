import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  // Las fotos ya se guardan achicadas (src/collections/Media.ts).
  images: { unoptimized: true },
  reactStrictMode: true,
  // La bio de Instagram apunta a /links: esa página ahora es el inicio.
  redirects: () => [{ source: '/links', destination: '/', permanent: false }],
  turbopack: { root: dirname },
}

export default withPayload(nextConfig)
