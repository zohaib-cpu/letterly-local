import { useCallback } from 'react'

const googleScriptState = {
  isLoaded: false,
  error: null as string | null,
  callbacks: [] as Array<{ onLoad: () => void; onError: (error: string) => void }>
}

export const useGoogleScriptManager = () => {
  const handleScriptLoad = useCallback(() => {
    googleScriptState.isLoaded = true
    googleScriptState.error = null

    googleScriptState.callbacks.forEach((cb) => cb.onLoad())
  }, [])

  const handleScriptError = useCallback(() => {
    const error = 'Failed to load Google services'
    googleScriptState.isLoaded = false
    googleScriptState.error = error

    googleScriptState.callbacks.forEach((cb) => cb.onError(error))
  }, [])

  const subscribeToScript = useCallback(
    (callbacks: { onLoad: () => void; onError: (error: string) => void }) => {
      if (googleScriptState.isLoaded) {
        callbacks.onLoad()
        return () => {}
      }

      if (googleScriptState.error) {
        callbacks.onError(googleScriptState.error)
        return () => {}
      }

      googleScriptState.callbacks.push(callbacks)

      return () => {
        googleScriptState.callbacks = googleScriptState.callbacks.filter((cb) => cb !== callbacks)
      }
    },
    []
  )

  const isGoogleReady = useCallback(() => {
    return googleScriptState.isLoaded && !!window.google?.accounts
  }, [])

  return {
    handleScriptLoad,
    handleScriptError,
    subscribeToScript,
    isGoogleReady
  }
}
