import { useState, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useToasts } from '@/context/toast-provider'
import { useUserUnlinkGoogleAccount } from '@/services/mutation/useUserUnlinkGoogleAccount'
import { QUERY_KEY } from '@/data/tanstack-key'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useOrganization } from '@/hooks/useOrganization'
import { useGoogleRevoke } from './useGoogleRevoke'

export const useSubmitUnlinkGoogleAccount = () => {
  const queryClient = useQueryClient()
  const { addErrorToast, addSuccessToast } = useToasts()
  const unlinkGoogleAccount = useUserUnlinkGoogleAccount()
  const { organization } = useOrganization()

  const [isRevoking, setIsRevoking] = useState(false)
  const [showRevokeModal, setShowRevokeModal] = useState(false)
  const [revokeStep, setRevokeStep] = useState<'idle' | 'attempting' | 'modal' | 'finalizing'>(
    'idle'
  )

  const abortControllerRef = useRef<AbortController | null>(null)

  const googleRevoke = useGoogleRevoke({
    clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
    isOpen: showRevokeModal,
    onSuccess: async (accessToken) => {
      await handleRevokeSuccess(accessToken)
    },
    onError: (error) => {
      console.error('Google revoke error:', error)
    }
  })

  const revokeGoogleAccess = async (accessToken: string, signal: AbortSignal): Promise<void> => {
    if (signal.aborted) {
      throw new DOMException('Operation aborted', 'AbortError')
    }

    const response = await fetch(`https://oauth2.googleapis.com/revoke?token=${accessToken}`, {
      method: 'POST',
      signal
    })

    if (signal.aborted) {
      throw new DOMException('Operation aborted', 'AbortError')
    }

    if (!response.ok) {
      throw new Error(`Revoke failed with status: ${response.status}`)
    }
  }

  const unlinkFromDatabase = async (signal: AbortSignal): Promise<void> => {
    if (signal.aborted) {
      throw new DOMException('Operation aborted', 'AbortError')
    }

    await unlinkGoogleAccount.mutateAsync([organization], {
      onSuccess: () => {
        if (signal.aborted) return

        queryClient.invalidateQueries({
          queryKey: [QUERY_KEY.USER_PROFILE]
        })
      },
      onError: (error) => {
        if (signal.aborted) return
        addErrorToast(catchAxiosError(error))
      }
    })
  }

  const handleSubmit = async () => {
    if (isRevoking) {
      return
    }

    abortControllerRef.current = new AbortController()
    const { signal } = abortControllerRef.current

    setIsRevoking(true)
    setRevokeStep('attempting')

    try {
      const accessToken = await googleRevoke.requestSilentRevoke()

      if (signal.aborted) {
        return
      }

      if (accessToken) {
        await revokeGoogleAccess(accessToken, signal)
        if (signal.aborted) return

        setRevokeStep('finalizing')
        await unlinkFromDatabase(signal)

        if (!signal.aborted) {
          addSuccessToast('Google account unlinked and permissions revoked!')
          setIsRevoking(false)
          setRevokeStep('idle')
          abortControllerRef.current = null
        }
      } else {
        setRevokeStep('modal')
        setShowRevokeModal(true)
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return
      }

      console.warn('❌ Silent revoke failed with error:', error)
      setRevokeStep('modal')
      setShowRevokeModal(true)
    }
  }

  const handleRevokeSuccess = async (accessToken: string) => {
    setRevokeStep('finalizing')

    try {
      await revokeGoogleAccess(accessToken, new AbortController().signal)

      await unlinkFromDatabase(new AbortController().signal)

      addSuccessToast('Google account unlinked and permissions revoked!')
    } catch (error) {
      console.warn('⚠️ Manual revoke: Google revoke failed, trying database only...', error)
      try {
        await unlinkFromDatabase(new AbortController().signal)
        addSuccessToast('Google account unlinked.')
      } catch (unlinkError) {
        console.error('❌ Manual revoke: Database unlink also failed:', unlinkError)
        addErrorToast('Failed to unlink account')
      }
    } finally {
      setShowRevokeModal(false)
      setIsRevoking(false)
      setRevokeStep('idle')
      abortControllerRef.current = null
    }
  }

  const handleRevokeCancel = () => {
    // Simple cancel - no backend calls, just cleanup
    abortControllerRef.current?.abort()

    setShowRevokeModal(false)
    setIsRevoking(false)
    setRevokeStep('idle')
    abortControllerRef.current = null
  }

  const getLoadingMessage = () => {
    switch (revokeStep) {
      case 'attempting':
        return 'Checking permissions...'
      case 'modal':
        return 'Waiting for authorization...'
      case 'finalizing':
        return 'Finalizing...'
      default:
        return 'Processing...'
    }
  }

  return {
    handleSubmit,
    isPending: unlinkGoogleAccount.isPending,
    isRevoking,
    isProcessing: isRevoking || unlinkGoogleAccount.isPending,
    loadingMessage: getLoadingMessage(),

    showRevokeModal,
    handleRevokeSuccess,
    handleRevokeCancel,
    revokeStep,

    googleRevoke
  }
}
