import { useState, useEffect } from 'react'
import { useGoogleScriptManager } from './useGoogleScriptManager'

interface UseGoogleRevokeOptions {
  clientId: string
  onSuccess: (accessToken: string) => void | Promise<void>
  onError?: (error: string) => void
  isOpen?: boolean
}

interface UseGoogleRevokeReturn {
  isLoaded: boolean
  isReady: boolean
  error: string | null
  isAuthorizing: boolean
  requestRevoke: () => void
  requestSilentRevoke: () => Promise<string | null>
  reset: () => void
}

export const useGoogleRevoke = ({
  clientId,
  onSuccess,
  onError,
  isOpen = true
}: UseGoogleRevokeOptions): UseGoogleRevokeReturn => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isAuthorizing, setIsAuthorizing] = useState(false)

  const { subscribeToScript, isGoogleReady } = useGoogleScriptManager()

  // Subscribe do script events
  useEffect(() => {
    const cleanup = subscribeToScript({
      onLoad: () => {
        setIsLoaded(true)
        setError(null)
      },
      onError: (error) => {
        setIsLoaded(false)
        setError(error)
        onError?.(error)
      }
    })

    if (isGoogleReady()) {
      setIsLoaded(true)
      setError(null)
    }

    return cleanup
  }, [subscribeToScript, isGoogleReady, onError])

  const initialize = () => {
    try {
      setIsReady(true)
      setError(null)
    } catch (err) {
      const errorMessage = 'Failed to initialize Google OAuth2'
      setError(errorMessage)
      setIsReady(false)
      onError?.(errorMessage)
    }
  }

  const requestSilentRevoke = (): Promise<string | null> => {
    return new Promise((resolve) => {
      if (!window.google?.accounts?.oauth2) {
        resolve(null)
        return
      }

      try {
        const tokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: 'email',
          prompt: 'none', // SILENT
          callback: (response: any) => {
            const token = response.access_token || null
            resolve(token)
          },
          error_callback: (error: any) => {
            console.warn('❌ Silent revoke: error callback', error)
            resolve(null)
          }
        })

        tokenClient.requestAccessToken()
      } catch (err) {
        resolve(null)
      }
    })
  }

  const requestRevoke = () => {
    if (!window.google?.accounts?.oauth2) {
      setError('Google OAuth2 services not available')
      return
    }

    if (isAuthorizing) return

    setIsAuthorizing(true)
    setError(null)

    try {
      const tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'email',
        prompt: 'consent', // MANUAL
        include_granted_scopes: true,
        state: 'revoke_flow',
        hosted_domain: undefined,
        callback: async (response: any) => {
          setIsAuthorizing(false)

          try {
            if (response.access_token) {
              await onSuccess(response.access_token)
            } else {
              const errorMessage = 'Failed to get access token'
              setError(errorMessage)
              onError?.(errorMessage)
            }
          } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Revoke process failed'
            setError(errorMessage)
            onError?.(errorMessage)
          }
        },
        error_callback: (error: any) => {
          setIsAuthorizing(false)

          const errorMessage = 'Authorization cancelled or failed'
          setError(errorMessage)
          onError?.(errorMessage)
          console.error('Google OAuth error:', error)
        }
      })

      tokenClient.requestAccessToken()
    } catch (err) {
      setIsAuthorizing(false)

      const errorMessage = 'Failed to initialize Google authorization'
      setError(errorMessage)
      onError?.(errorMessage)
      console.error('Token client error:', err)
    }
  }

  const reset = () => {
    setIsReady(false)
    setError(null)
    setIsAuthorizing(false)
  }

  useEffect(() => {
    if (isOpen && isLoaded) {
      initialize()
    }
  }, [isOpen, isLoaded])

  useEffect(() => {
    if (!isOpen) {
      reset()
    }
  }, [isOpen])

  return {
    isLoaded,
    isReady,
    error,
    isAuthorizing,
    requestRevoke,
    requestSilentRevoke,
    reset
  }
}
