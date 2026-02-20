import React from 'react'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useStudentResendInvitation } from './hooks/useStudentResendInvitation'
import { Spinner } from '@/components/common/spinner/spinner'
import { AlertCircle, CheckCircle2 } from 'lucide-react'

export const ResendInvitation = ({ studentId }: { studentId: number }) => {
  const { handleSubmit, isPending, isSuccess, isError } = useStudentResendInvitation({ studentId })

  if (isSuccess) {
    return (
      <Alert variant="success" className="mb-6">
        <CheckCircle2 className="h-4 w-4" />
        <AlertDescription>Invitation has been resent successfully.</AlertDescription>
      </Alert>
    )
  }

  if (isError) {
    return (
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <div className="flex items-center justify-between w-full">
          <AlertDescription>Failed to resend invitation. Please try again.</AlertDescription>
          <Button
            variant="link"
            onClick={handleSubmit}
            disabled={isPending}
            className="ml-4 rounded-full text-sm"
          >
            {isPending ? (
              <>
                <Spinner />
                <span className="ml-2">Sending...</span>
              </>
            ) : (
              'Try Again'
            )}
          </Button>
        </div>
      </Alert>
    )
  }

  return (
    <Alert variant="destructive" className="mb-6">
      <AlertCircle className="h-4 w-4" />
      <div className="flex items-center justify-between w-full">
        <AlertDescription>
          The invitation hasn&apos;t been accepted yet. Would you like to send it again?
        </AlertDescription>
        <Button
          variant="link"
          onClick={handleSubmit}
          disabled={isPending}
          className="ml-4 rounded-full text-sm"
        >
          {isPending ? (
            <>
              <Spinner />
              <span className="ml-2">Sending...</span>
            </>
          ) : (
            'Resend'
          )}
        </Button>
      </div>
    </Alert>
  )
}
