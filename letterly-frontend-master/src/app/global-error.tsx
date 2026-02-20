'use client'

import * as Sentry from '@sentry/nextjs'
import { useEffect } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { AlertCircle } from 'lucide-react'
import { Routes } from '@/data/routes'
import Link from 'next/link'
import { useIsAdmin } from '@/hooks/useIsAdmin'

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const isAdmin = useIsAdmin()

  useEffect(() => {
    Sentry.captureException(error)
  }, [error])

  const getErrorMessage = (error: Error & { digest?: string }) => {
    if (error.name === 'TypeError') {
      return 'A type error occurred'
    } else if (error.message && error.message.includes('fetch')) {
      return 'Error while fetching data'
    } else if (error.message && error.message.includes('timeout')) {
      return 'The request timed out'
    }

    return 'An error occurred while performing action'
  }

  return (
    <html>
      <body>
        <div className="flex flex-col items-center justify-center min-h-screen p-6 space-y-6">
          <Alert variant="destructive" className="max-w-md">
            <AlertCircle className="h-4 w-4 mb-2" />
            <AlertTitle className="cursor-pointer hover:underline">
              {getErrorMessage(error)}
            </AlertTitle>
            <AlertDescription>
              <div className="mt-2">
                <p>{error.message || 'An unexpected error occurred'}</p>
                {error.digest && <p className="text-xs mt-1">Error ID: {error.digest}</p>}
                {isAdmin && error.stack && (
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-medium text-red-700 hover:text-red-900">
                      Stack Trace (Admin Only)
                    </summary>
                    <pre className="mt-2 text-xs text-red-600 whitespace-pre-wrap overflow-auto max-h-40 p-2 bg-red-50 border border-red-200 rounded">
                      {error.stack}
                    </pre>
                  </details>
                )}
              </div>
            </AlertDescription>
          </Alert>

          <div className="flex gap-3">
            <Button variant="default" onClick={() => reset()}>
              Try again
            </Button>

            <Button variant="outlined">
              <Link href={Routes.ROOT}>Go to Dashboard</Link>
            </Button>
          </div>
        </div>
      </body>
    </html>
  )
}
