import { AlertBox } from '../../../../../../../common/alert-box/alert-box'
import { Loader2 } from 'lucide-react'
import { useSubmitResendVerificationCode } from '../hooks/useSubmitResendVerificationCode'
import { Button } from '../../../../../../../ui/button'

export interface VerificationBoxProps {
  title: string
  description: string
  type: 'EMAIL' | 'PHONE'
}

export const VerificationBanner = (props: VerificationBoxProps) => {
  const { type, description, title } = props

  const { handleSubmit, isPending } = useSubmitResendVerificationCode(type)

  return (
    <AlertBox
      className="mb-6"
      title={title}
      description={
        <>
          <p className="text-sm">{description}</p>
          <div className="text-sm text-gray-500">
            Didn’t receive a message?{' '}
            <div className="inline-flex items-center gap-1">
              <Button variant="link" className="p-0 h-auto" onClick={handleSubmit}>
                Resend the link
              </Button>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            </div>
          </div>
        </>
      }
    />
  )
}
