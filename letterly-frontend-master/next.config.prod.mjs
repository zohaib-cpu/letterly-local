import { withSentryConfig } from '@sentry/nextjs'
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance optimizations
  experimental: {
    // Optimize server actions and components
    serverComponentsExternalPackages: ['sharp', 'onnxruntime-node'],
    // Enable optimizations for production
    optimizePackageImports: ['react-icons', 'lucide-react', '@radix-ui/react-icons'],
    // Enable instrumentation hook
    instrumentationHook: true
  },

  // Compiler optimizations
  compiler: {
    // Remove console.log in production
    removeConsole: true
  },

  // Enable SWC minification (faster than Terser)
  swcMinify: true,
  reactStrictMode: true,
  output: 'standalone',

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
  generateEtags: false,
  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots'
      }
    ]
  },
  typescript: {
    ignoreBuildErrors: true
  },
  eslint: {
    ignoreDuringBuilds: true
  },
  webpack: (config, { _dev, _isServer }) => {
    // SVG loader configuration
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    })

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
  }
}

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: 'letterly-io',
  project: 'letterly-frontend',

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  reactComponentAnnotation: {
    enabled: true
  },

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",
  tunnelRoute: '/error-monitoring',

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  // Hides source maps from generated client bundles
  hideSourceMaps: true,

  // Disable sourcemaps entirely for production builds
  sourcemaps: {
    disable: true // No source maps in production for security and build performance
  },

  // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
  // See the following for more information:
  // https://docs.sentry.io/product/crons/
  // https://vercel.com/docs/cron-jobs
  automaticVercelMonitors: false,
  enabled: process.env.NODE_ENV !== 'development' && process.env.NEXT_PUBLIC_SENTRY_DSN
})
