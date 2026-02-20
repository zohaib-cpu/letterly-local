import React from 'react'
import { Button } from '../../../../../../../ui/button'
import { cn } from '../../../../../../../../utils/cn'

interface VerificationStatusButtonProps {
  isPendingVerification: boolean | undefined | null
  editMode: boolean
  pendingText?: string
  verifiedText?: string
  className?: string
}

const VerificationStatusButton: React.FC<VerificationStatusButtonProps> = ({
  isPendingVerification,
  editMode,
  pendingText = 'Waiting for verification',
  verifiedText = 'Verified',
  className = ''
}) => {
  return (
    <div className={cn('lg:col-span-2 w-full flex justify-end', className)}>
      {isPendingVerification !== undefined && isPendingVerification !== null && (
        <Button
          className="p-0 h-auto"
          type="button"
          variant="link"
          disabled={!editMode || !isPendingVerification}
        >
          {isPendingVerification ? pendingText : verifiedText}
        </Button>
      )}
    </div>
  )
}

export default VerificationStatusButton
