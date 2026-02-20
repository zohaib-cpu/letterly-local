'use client'

import React, { Component, ErrorInfo, ReactNode } from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface Props {
  children: ReactNode
  fallback?: ReactNode
  isAdmin?: boolean
}

interface State {
  hasError: boolean
  error?: Error
  errorInfo?: ErrorInfo
}

export class AdminAssignmentOverviewErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log the error to the console for development
    console.error('AdminAssignmentOverview Error Boundary caught an error:', error, errorInfo)

    // Update state with error details
    this.setState({
      hasError: true,
      error,
      errorInfo
    })

    // Report error to monitoring service (Sentry, LogRocket, etc.)
    this.reportError(error, errorInfo)
  }

  private reportError = (error: Error, errorInfo: ErrorInfo) => {
    // In a real application, you would send this to your error reporting service
    // For now, we'll structure the error data for future integration
    const errorReport = {
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      context: 'AdminAssignmentOverview'
    }

    // Example: Send to Sentry, LogRocket, or custom error service
    // Sentry.captureException(error, { contexts: { react: errorInfo } })

    // For development, log the structured error report
    if (process.env.NODE_ENV === 'development') {
      console.group('🚨 Error Boundary Report')
      console.error('Error:', error)
      console.error('Error Info:', errorInfo)
      console.table(errorReport)
      console.groupEnd()
    }
  }

  private handleRetry = () => {
    // Reset the error state to retry rendering
    this.setState({ hasError: false, error: undefined, errorInfo: undefined })
  }

  private handleReload = () => {
    // Reload the page as a last resort
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback
      }

      // Default error UI
      return (
        <div className="flex items-center justify-center p-8">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <AlertCircle className="h-12 w-12 text-red-500" />
              </div>
              <CardTitle className="text-red-600">Something went wrong</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground text-center">
                {process.env.NODE_ENV === 'development' || this.props.isAdmin ? (
                  <div className="space-y-2">
                    <p>An error occurred while loading the assignment overview:</p>
                    <div className="p-3 bg-red-50 border border-red-200 rounded text-left">
                      <p className="font-mono text-xs text-red-800">{this.state.error?.message}</p>
                      {this.props.isAdmin && this.state.error?.stack && (
                        <details className="mt-2">
                          <summary className="cursor-pointer text-red-600 hover:text-red-800">
                            Stack Trace (Admin Only)
                          </summary>
                          <pre className="mt-2 text-xs text-red-700 whitespace-pre-wrap overflow-auto max-h-40">
                            {this.state.error.stack}
                          </pre>
                        </details>
                      )}
                    </div>
                  </div>
                ) : (
                  <p>
                    We encountered an unexpected error while loading the assignment overview. Please
                    try again or contact support if the problem persists.
                  </p>
                )}
              </div>

              <div className="flex gap-2 justify-center">
                <Button
                  onClick={this.handleRetry}
                  variant="outlined"
                  className="flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Again
                </Button>

                <Button onClick={this.handleReload} variant="default">
                  Reload Page
                </Button>
              </div>

              {(process.env.NODE_ENV === 'development' || this.props.isAdmin) &&
                this.state.errorInfo && (
                  <details className="mt-4">
                    <summary className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">
                      Show Error Details {this.props.isAdmin ? '(Admin Only)' : '(Development)'}
                    </summary>
                    <div className="mt-2 p-3 bg-gray-50 border rounded text-xs font-mono text-gray-700 max-h-40 overflow-auto">
                      <pre>{this.state.errorInfo.componentStack}</pre>
                    </div>
                  </details>
                )}
            </CardContent>
          </Card>
        </div>
      )
    }

    return this.props.children
  }
}

// Hook version for functional components that need error boundary functionality
export const useErrorHandler = () => {
  const [error, setError] = React.useState<Error | null>(null)

  const resetError = React.useCallback(() => {
    setError(null)
  }, [])

  const captureError = React.useCallback((error: Error, errorInfo?: any) => {
    console.error('useErrorHandler caught error:', error, errorInfo)
    setError(error)

    // Report to error service
    const errorReport = {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href,
      context: 'useErrorHandler'
    }

    if (process.env.NODE_ENV === 'development') {
      console.group('🚨 useErrorHandler Report')
      console.error('Error:', error)
      console.table(errorReport)
      console.groupEnd()
    }
  }, [])

  // Throw error to be caught by nearest error boundary
  if (error) {
    throw error
  }

  return { captureError, resetError }
}
