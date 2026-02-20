import * as Sentry from '@sentry/nextjs'

export async function register() {
  // Completely disable instrumentation in development to prevent OpenTelemetry vendor chunk errors
  if (process.env.NODE_ENV === 'development') {
    return
  }

  // Only run instrumentation in production
  if (process.env.NODE_ENV === 'production') {
    if (process.env.NEXT_RUNTIME === 'nodejs') {
      await import('../sentry.server.config')
    }

    if (process.env.NEXT_RUNTIME === 'edge') {
      await import('../sentry.edge.config')
    }
  }
}

export const onRequestError = Sentry.captureRequestError
