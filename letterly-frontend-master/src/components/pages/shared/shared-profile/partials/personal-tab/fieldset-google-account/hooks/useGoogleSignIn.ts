import { useState, useEffect, useRef } from 'react'
import { useGoogleScriptManager } from './useGoogleScriptManager'

interface UseGoogleSignInOptions {
  clientId: string
  onSuccess: (credential: string) => void | Promise<void>
  onError?: (error: string) => void
  isOpen?: boolean
}

interface UseGoogleSignInReturn {
  isLoaded: boolean
  isReady: boolean
  error: string | null
  buttonRef: React.RefObject<HTMLDivElement>
  initialize: () => void
  reset: () => void
  buttonKey: number
}

export const useGoogleSignIn = ({
  clientId,
  onSuccess,
  onError,
  isOpen = true
}: UseGoogleSignInOptions): UseGoogleSignInReturn => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [buttonKey, setButtonKey] = useState(0)

  const buttonRef = useRef<HTMLDivElement>(null)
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
    if (!window.google?.accounts?.id) {
      setError('Google services not available')
      return
    }

    try {
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: async (response: { credential: string }) => {
          setError(null)
          try {
            await onSuccess(response.credential)
          } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'Authentication failed'
            setError(errorMessage)
            onError?.(errorMessage)
          }
        }
      })

      setIsReady(true)
      setError(null)
    } catch (err) {
      const errorMessage = 'Failed to initialize Google Sign-In'
      setError(errorMessage)
      onError?.(errorMessage)
    }
  }

  const reset = () => {
    setIsReady(false)
    setError(null)
    setButtonKey((prev) => prev + 1)
  }

  useEffect(() => {
    if (isOpen && isLoaded && window.google?.accounts?.id && !isReady) {
      initialize()
    }
  }, [isOpen, isLoaded, isReady])

  useEffect(() => {
    if (isReady && isOpen && window.google?.accounts?.id) {
      const rafId = requestAnimationFrame(() => {
        if (buttonRef.current) {
          window.google?.accounts?.id?.renderButton(buttonRef.current, {
            theme: 'outline',
            size: 'large',
            type: 'standard'
          })
        }
      })

      return () => cancelAnimationFrame(rafId)
    }

    return undefined
  }, [isReady, isOpen, buttonKey])

  useEffect(() => {
    if (!isOpen) {
      setIsReady(false)
      setError(null)
    }
  }, [isOpen])

  return {
    isLoaded,
    isReady,
    error,
    buttonRef,
    initialize,
    reset,
    buttonKey
  }
}
