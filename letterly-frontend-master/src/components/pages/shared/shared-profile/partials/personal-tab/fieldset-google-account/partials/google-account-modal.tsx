import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '../../../../../../../ui/dialog'
import { Button } from '../../../../../../../ui/button'
import { LoaderIcon } from 'lucide-react'
import { useSubmitLinkGoogleAccount } from '../hooks/useSubmitLinkGoogleAccount'
import { useGoogleSignIn } from '../hooks/useGoogleSignIn'

interface GoogleAccountModalProps {
  isOpen: boolean
  onClose: () => void
}

export const GoogleAccountModal: React.FC<GoogleAccountModalProps> = ({ isOpen, onClose }) => {
  const { handleSubmit: linkGoogleAccount, isPending } = useSubmitLinkGoogleAccount()

  const googleSignIn = useGoogleSignIn({
    clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!,
    isOpen,
    onSuccess: async (credential) => {
      await linkGoogleAccount(credential)
      onClose()
    },
    onError: (error) => {
      console.error('Google Sign-In error:', error)
    }
  })

  const handleClose = () => {
    if (isPending) return
    googleSignIn.reset()
    onClose()
  }

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={(open) => {
          if (!open && isPending) return
          if (!open) handleClose()
        }}
      >
        <DialogContent
          className="sm:max-w-md"
          onPointerDownOutside={(e) => {
            if (isPending) e.preventDefault()
          }}
          onEscapeKeyDown={(e) => {
            if (isPending) e.preventDefault()
          }}
        >
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">Link Google Account</DialogTitle>
            <DialogDescription>
              Connect your Google account to enable easier access.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-4">
            {googleSignIn.error && (
              <div className="p-3 text-sm text-others-red-light rounded-md">
                {googleSignIn.error}
              </div>
            )}

            {!googleSignIn.isLoaded && !googleSignIn.error && (
              <div className="p-3 text-sm text-gray-600 bg-gray-50 rounded-md flex items-center gap-2">
                <LoaderIcon className="h-4 w-4 animate-spin" />
                Loading Google services...
              </div>
            )}

            {isPending && (
              <div className="p-3 text-sm rounded-md flex items-center gap-2">
                <LoaderIcon className="h-4 w-4 animate-spin" />
                Connecting your Google account...
              </div>
            )}

            {googleSignIn.isReady && !isPending && (
              <div
                key={googleSignIn.buttonKey}
                ref={googleSignIn.buttonRef}
                className="w-full"
                style={{ minHeight: '40px' }}
              />
            )}

            {googleSignIn.isLoaded && !googleSignIn.isReady && !isPending && (
              <div className="p-3 text-sm rounded-md">
                Google Sign-In temporarily unavailable. Please try refreshing the page.
              </div>
            )}

            <Button variant="outlined" onClick={handleClose} disabled={isPending}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
