import React from 'react'
import { AlertCircle } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface ErrorDisplayProps {
  error: Error
  title?: string
  message?: string
  isAdmin?: boolean
  showRetry?: boolean
  onRetry?: () => void
  variant?: 'alert' | 'card'
  className?: string
}

/**
 * Utility component for displaying errors with admin-specific details
 * Shows stack traces and technical details only to admin users
 */
export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  error,
  title = 'Something went wrong',
  message,
  isAdmin = false,
  showRetry = false,
  onRetry,
  variant = 'alert',
  className = ''
}) => {
  const shouldShowDetails = process.env.NODE_ENV === 'development' || isAdmin

  const errorContent = (
    <>
      <div className="space-y-2">
        <p className="text-sm">
          {message ||
            'An unexpected error occurred. Please try again or contact support if the problem persists.'}
        </p>

        {shouldShowDetails && (
          <div className="p-3 bg-red-50 border border-red-200 rounded text-left">
            <p className="font-mono text-xs text-red-800 mb-2">
              <strong>Error:</strong> {error.message}
            </p>

            {isAdmin && error.stack && (
              <details className="mt-2">
                <summary className="cursor-pointer text-red-600 hover:text-red-800 text-sm font-medium">
                  Stack Trace (Admin Only)
                </summary>
                <pre className="mt-2 text-xs text-red-700 whitespace-pre-wrap overflow-auto max-h-40 p-2 bg-white border border-red-300 rounded">
                  {error.stack}
                </pre>
              </details>
            )}

            {'cause' in error && error.cause ? (
              <div className="mt-2">
                <p className="text-xs text-red-600">
                  <strong>Cause:</strong> {String(error.cause)}
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {showRetry && onRetry && (
        <div className="mt-4 flex justify-center">
          <Button onClick={onRetry} variant="outlined">
            Try Again
          </Button>
        </div>
      )}
    </>
  )

  if (variant === 'card') {
    return (
      <Card className={className}>
        <CardHeader className="text-center">
          <div className="flex justify-center mb-2">
            <AlertCircle className="h-8 w-8 text-red-500" />
          </div>
          <CardTitle className="text-red-600">{title}</CardTitle>
        </CardHeader>
        <CardContent>{errorContent}</CardContent>
      </Card>
    )
  }

  return (
    <Alert variant="destructive" className={className}>
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{errorContent}</AlertDescription>
    </Alert>
  )
}

/**
 * Hook for consistent error handling with admin details
 */
export const useErrorDisplay = (isAdmin?: boolean) => {
  const displayError = React.useCallback(
    (error: Error, options?: Omit<ErrorDisplayProps, 'error' | 'isAdmin'>) => {
      return <ErrorDisplay error={error} isAdmin={isAdmin} {...options} />
    },
    [isAdmin]
  )

  return { displayError }
}

/**
 * Utility function to format error messages for admin users
 */
export const formatErrorForAdmin = (error: Error, isAdmin: boolean = false): string => {
  if (!isAdmin && process.env.NODE_ENV !== 'development') {
    return 'An unexpected error occurred. Please try again or contact support.'
  }

  let message = `Error: ${error.message}`

  if (error.name !== 'Error') {
    message = `${error.name}: ${error.message}`
  }

  if ('cause' in error && error.cause) {
    message += `\nCause: ${String(error.cause)}`
  }

  return message
}
