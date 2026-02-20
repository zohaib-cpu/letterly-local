import React from 'react'
import { Button } from '@/components/ui/button'
import { DialogClose } from '@/components/ui/dialog'
import { useDialogContext } from '../dialog-provider'

interface CloseConfirmationPromptProps {
  onBack: () => void
  onSaveComplete?: () => void
}

export const CloseConfirmationPrompt: React.FC<CloseConfirmationPromptProps> = ({
  onBack,
  onSaveComplete
}) => {
  const { shouldCloseDialogRef } = useDialogContext()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSaveChanges = async () => {
    setIsSubmitting(true)

    // Set flag to close dialog after successful save using ref for immediate access
    shouldCloseDialogRef.current = true

    // Trigger form submission immediately (no delay needed with ref)
    try {
      // Find the form element - try specific IDs first, then fallback to any form
      const form =
        (document.querySelector('form[id*="draft-form"]') as HTMLFormElement) ||
        (document.querySelector('form') as HTMLFormElement | null)

      if (form) {
        // Create a submit button with id='update' to trigger update (not submit)
        const updateButton = document.createElement('button')
        updateButton.type = 'submit'
        updateButton.id = 'update'
        updateButton.style.display = 'none'
        form.appendChild(updateButton)

        // Click the button to trigger form submission
        updateButton.click()

        // Clean up the button after a short delay
        setTimeout(() => {
          if (updateButton.parentNode) {
            updateButton.parentNode.removeChild(updateButton)
          }
          setIsSubmitting(false)
          // Call onSaveComplete after form submission is triggered
          if (onSaveComplete) {
            onSaveComplete()
          }
        }, 100)
      } else {
        console.error('❌ Form not found for save operation')
        setIsSubmitting(false)
        shouldCloseDialogRef.current = false
      }
    } catch (error) {
      console.error('Save changes error:', error)
      setIsSubmitting(false)
      shouldCloseDialogRef.current = false
    }
  }

  return (
    <div className="w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-lg space-y-4">
      <p className="text-lg font-bold text-secondary-950">Are you sure you want to cancel?</p>
      <p className="text-sm text-muted-foreground">
        You&apos;ve made some progress in your work, do you want to keep your changes?
      </p>
      <div className="flex items-center justify-between gap-4">
        <Button
          variant="outlined"
          type="button"
          onClick={onBack}
          className="px-4"
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <div className="flex gap-3">
          <DialogClose asChild>
            <Button variant="outlined" type="button" disabled={isSubmitting}>
              Discard Changes
            </Button>
          </DialogClose>
          <Button
            variant="default"
            onClick={handleSaveChanges}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            {isSubmitting && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            )}
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  )
}
