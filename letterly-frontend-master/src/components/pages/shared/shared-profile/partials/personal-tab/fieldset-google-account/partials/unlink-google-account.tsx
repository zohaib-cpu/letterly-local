'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { UnlinkIcon, LoaderIcon } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { useSubmitUnlinkGoogleAccount } from '../hooks/useSubmitUnlinkGoogleAccount'
import { useGoogleRevoke } from '../hooks/useGoogleRevoke'

interface UnlinkGoogleAccountProps {
  disabled?: boolean
  onLoadingChange?: (isLoading: boolean) => void
}

export const UnlinkGoogleAccount: React.FC<UnlinkGoogleAccountProps> = ({
  disabled = false,
  onLoadingChange
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const {
    handleSubmit,
    isProcessing,
    loadingMessage,
    showRevokeModal,
    handleRevokeSuccess,
    handleRevokeCancel,
    revokeStep
  } = useSubmitUnlinkGoogleAccount()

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

  useEffect(() => {
    onLoadingChange?.(isProcessing)
  }, [isProcessing, onLoadingChange])

  // Modal management
  useEffect(() => {
    if (showRevokeModal && revokeStep === 'modal') {
      setIsModalOpen(true)
    }

    // Close modal when silent revoke succeeds
    if (!showRevokeModal && isModalOpen && revokeStep !== 'idle') {
      setIsModalOpen(false)
    }
  }, [showRevokeModal, revokeStep, isModalOpen])

  const handleOpenModal = () => {
    setIsModalOpen(true)
  }

  const handleClose = () => {
    if (googleRevoke.isAuthorizing) return

    setIsModalOpen(false)
    googleRevoke.reset()
    handleRevokeCancel()
  }

  const handleConfirmUnlink = () => {
    handleSubmit()
  }

  const getButtonText = () => {
    if (isProcessing) {
      return loadingMessage
    }
    return 'Unlink Account'
  }

  const getButtonIcon = () => {
    if (isProcessing) {
      return <LoaderIcon className="h-4 w-4 animate-spin" />
    }
    return <UnlinkIcon className="h-4 w-4" />
  }

  // Modal content based on state
  const getModalContent = () => {
    // Initial confirmation
    if (revokeStep === 'idle') {
      return {
        title: 'Unlink Google Account?',
        description:
          "This will disconnect your Google account from this application and revoke all permissions. We'll attempt to automatically revoke Google permissions. If needed, you may be asked to authorize this action.",
        content: null,
        footer: (
          <DialogFooter>
            <Button variant="outlined" onClick={handleClose} disabled={isProcessing}>
              Cancel
            </Button>
            <Button onClick={handleConfirmUnlink} disabled={isProcessing}>
              {isProcessing ? (
                <>
                  <LoaderIcon className="h-4 w-4 animate-spin mr-2" />
                  {loadingMessage}
                </>
              ) : (
                <>
                  <UnlinkIcon className="h-4 w-4 mr-2" />
                  Unlink Account
                </>
              )}
            </Button>
          </DialogFooter>
        )
      }
    }

    // Processing state
    if (revokeStep === 'attempting') {
      return {
        title: 'Unlinking Account...',
        description:
          "We're checking your Google permissions and attempting to unlink your account.",
        content: (
          <div className="flex flex-col gap-4 py-4">
            <div className="p-3 text-sm rounded-md flex items-center gap-2">
              <LoaderIcon className="h-4 w-4 animate-spin" />
              Checking permissions...
            </div>
          </div>
        ),
        footer: (
          <DialogFooter>
            <Button variant="outlined" onClick={handleClose} disabled={true}>
              Cancel
            </Button>
          </DialogFooter>
        )
      }
    }

    // Manual authorization required
    return {
      title: 'Complete Google Disconnect',
      description:
        'To completely revoke Google access permissions, we need your authorization one final time.',
      content: (
        <div className="flex flex-col gap-4 py-4">
          {googleRevoke.error && <div className="p-3 text-sm rounded-md">{googleRevoke.error}</div>}

          {!googleRevoke.isLoaded && !googleRevoke.error && (
            <div className="p-3 text-sm text-gray-600 bg-gray-50 rounded-md flex items-center gap-2">
              <LoaderIcon className="h-4 w-4 animate-spin" />
              Loading Google services...
            </div>
          )}

          {googleRevoke.isAuthorizing && (
            <div className="p-3 text-sm rounded-md flex items-center gap-2">
              <LoaderIcon className="h-4 w-4 animate-spin" />
              Please complete authorization in the Google popup...
            </div>
          )}

          {googleRevoke.isLoaded && !googleRevoke.isAuthorizing && !googleRevoke.error && (
            <div className="p-3 text-sm rounded-md">Ready to complete the unlink process.</div>
          )}
        </div>
      ),
      footer: (
        <DialogFooter>
          <Button variant="outlined" onClick={handleClose} disabled={googleRevoke.isAuthorizing}>
            Cancel
          </Button>
          <Button
            onClick={googleRevoke.requestRevoke}
            disabled={!googleRevoke.isLoaded || googleRevoke.isAuthorizing || !!googleRevoke.error}
          >
            {googleRevoke.isAuthorizing ? (
              <>
                <LoaderIcon className="h-4 w-4 animate-spin mr-2" />
                Authorizing...
              </>
            ) : (
              'Complete Unlink'
            )}
          </Button>
        </DialogFooter>
      )
    }
  }

  const modalContent = getModalContent()

  return (
    <>
      <Button
        variant="outlined"
        disabled={disabled || isProcessing}
        className="flex items-center gap-2"
        onClick={handleOpenModal}
      >
        {getButtonIcon()}
        {getButtonText()}
      </Button>

      <Dialog
        open={isModalOpen}
        onOpenChange={(open) => {
          if (!open && googleRevoke.isAuthorizing) return
          if (!open) {
            handleClose()
          }
        }}
      >
        <DialogContent
          className="sm:max-w-md"
          onPointerDownOutside={(e) => {
            if (googleRevoke.isAuthorizing) e.preventDefault()
          }}
          onEscapeKeyDown={(e) => {
            if (googleRevoke.isAuthorizing) e.preventDefault()
          }}
        >
          <DialogHeader>
            <DialogTitle>{modalContent.title}</DialogTitle>
            <DialogDescription>{modalContent.description}</DialogDescription>
          </DialogHeader>

          {modalContent.content}
          {modalContent.footer}
        </DialogContent>
      </Dialog>
    </>
  )
}
