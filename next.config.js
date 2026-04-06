/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable React Compiler for better performance
  reactCompiler: true,
  
  // Image optimization for SEO and performance
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Optimize images automatically
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers for SEO and security
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          // Cache control for static assets
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ],
      },
      // Cache HTML pages but with a lower TTL for revalidation
      {
        source: '/:path*',
        has: [
          {
            type: 'filetype',
            value: ['html'],
          }
        ],
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800'
          }
        ],
      }
    ]
  },

  // Redirects for SEO
  redirects: async () => {
    return [
      // Redirect non-www to www (or vice versa - choose one)
      // Uncomment if you prefer www version
      // {
      //   source: '/:path*',
      //   destination: 'https://www.zerovolabs.in/:path*',
      //   permanent: true,
      // }
    ]
  },

  // Rewrites for clean URLs
  rewrites: async () => {
    return []
  },

  // Webpack configuration for optimization
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: false,
            vendors: false,
            // Vendor chunk
            vendor: {
              name: 'vendors',
              chunks: 'all',
              test: /node_modules/,
              priority: 10
            },
            // Common code used in at least 2 chunks
            common: {
              minChunks: 2,
              priority: 5,
              reuseExistingChunk: true,
              name: 'commons'
            }
          }
        }
      }
    }
    return config
  },

  // Compression and minification
  swcMinify: true,
  compress: true,
  productionBrowserSourceMaps: false,

  // PWA manifest
  // Handled by app/manifest.ts

  // Internationalization (if needed)
  // i18n: {
  //   locales: ['en'],
  //   defaultLocale: 'en',
  // },
}

module.exports = nextConfig
