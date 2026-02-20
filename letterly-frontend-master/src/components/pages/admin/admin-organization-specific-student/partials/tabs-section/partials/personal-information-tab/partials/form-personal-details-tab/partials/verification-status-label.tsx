import React from 'react'
import { cn } from '@/utils/cn'

interface VerificationStatusLabelProps {
  isPendingVerification: boolean | undefined | null
  pendingText?: string
  verifiedText?: string
  className?: string
}

const VerificationStatusLabel: React.FC<VerificationStatusLabelProps> = ({
  isPendingVerification,
  pendingText = 'Waiting for verification',
  verifiedText = 'Verified',
  className = ''
}) => {
  return (
    <div className={cn('lg:col-span-2 w-full flex justify-end', className)}>
      {isPendingVerification !== undefined && isPendingVerification !== null && (
        <p
          className={cn('p-0 h-auto text-sm', {
            'text-others-green': !isPendingVerification
          })}
        >
          {isPendingVerification ? pendingText : verifiedText}
        </p>
      )}
    </div>
  )
}

export default VerificationStatusLabel
