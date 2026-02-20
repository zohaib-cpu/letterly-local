import { withSentryConfig } from '@sentry/nextjs'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Separate build directories to avoid conflicts between dev and build
  distDir: process.env.NODE_ENV === 'production' ? '.next-build' : '.next',

  // Performance optimizations
  experimental: {
    // Optimize server actions and components
    serverComponentsExternalPackages: ['sharp', 'onnxruntime-node'],
    // Enable optimizations for both dev and prod
    optimizePackageImports: ['react-icons', 'lucide-react', '@radix-ui/react-icons'],
    // Enable instrumentation hook only in production
    ...(process.env.NODE_ENV === 'production' && {
      instrumentationHook: true
    })
  },

  // Compiler optimizations
  ...(process.env.NODE_ENV === 'production' && {
    compiler: {
      removeConsole: true
    }
  }),

  logging: {
    fetches: {
      fullUrl: true
    }
  },

  // Enable SWC minification (faster than Terser)
  swcMinify: true,
  reactStrictMode: true,

  // Optimize images
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Add image optimization
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60
  },

  // Optimize output
  outputFileTracing: true,
  generateEtags: false, // Disable ETags for development

  // Webpack configuration
  webpack: (config, { _dev, _isServer }) => {
    // SVG loader configuration
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    })

    // Note: Removed fingerprintjs externalization as it's handled via dynamic import

    // Suppress critical dependency warnings for monitoring packages
    config.module = {
      ...config.module,
      exprContextCritical: false,
      unknownContextCritical: false
    }

    // Ignore specific critical dependency warnings
    config.ignoreWarnings = [
      // Ignore warnings from require-in-the-middle used by OpenTelemetry
      {
        module: /require-in-the-middle/,
        message:
          /Critical dependency: require function is used in a way in which dependencies cannot be statically extracted/
      },
      // Ignore warnings from Sentry packages
      {
        module: /@sentry/,
        message: /Critical dependency/
      },
      // Ignore warnings from OpenTelemetry packages
      {
        module: /@opentelemetry/,
        message: /Critical dependency/
      }
    ]

    return config
  },

  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots'
      }
    ]
  }
}

export default process.env.NODE_ENV === 'production'
  ? withSentryConfig(nextConfig, {
      silent: !process.env.CI,
      telemetry: false,
      hideSourceMaps: true,
      disableLogger: true,
      automaticVercelMonitors: false,
      // Explicitly configure sourcemap handling
      sourcemaps: {
        disable: false, // Keep sourcemap generation enabled for better error tracking
        deleteSourcemapsAfterUpload: true // Clean up sourcemaps after uploading to Sentry
      }
    })
  : nextConfig
