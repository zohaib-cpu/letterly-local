import React from 'react'
import { Button } from '@/components/ui/button'

interface SubmitConfirmationPromptProps {
  onBack: () => void
  onConfirm: () => void
  isSubmitting?: boolean
}

export const SubmitConfirmationPrompt: React.FC<SubmitConfirmationPromptProps> = (props) => {
  const { onBack, onConfirm, isSubmitting = false } = props

  return (
    <div className="space-y-4 bg-gray-50 p-6 rounded-md">
      <p className="text-lg font-bold text-secondary-950">Are you sure you want to submit?</p>
      <p className="text-sm">Action cannot be undone. Need to edit more? Click the Back button.</p>
      <div className="flex space-x-3">
        <Button variant="outlined" onClick={onBack} type="button" disabled={isSubmitting}>
          Back
        </Button>
        <Button
          variant="default"
          onClick={onConfirm}
          type="button"
          disabled={isSubmitting}
          className="flex items-center gap-2"
        >
          {isSubmitting && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          )}
          {isSubmitting ? 'Uploading...' : 'Submit'}
        </Button>
      </div>
    </div>
  )
}
