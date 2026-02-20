import { Alert, AlertDescription, AlertTitle } from '../../../../ui/alert'
import { Button } from '../../../../ui/button'
import { Check } from 'lucide-react'
import { useSubmitConfirmUserEmailOrPhone } from '../hooks/useSubmitConfirmUserEmailOrPhone'
import { useSubmitResendOnBoardingVerificationCode } from '../hooks/useSubmitResendOnBoardingVerificationCode'

type VerificationStatus = {
  isVerified: boolean | null | undefined
  username?: string
}

type VerificationAlertProps = VerificationStatus & {
  type: 'EMAIL' | 'PHONE'
  texts?: {
    title?: string
    description?: string
    pendingTitle?: string
    pendingDescription?: string
    errorTitle?: string
    errorDescription?: string
    verifiedTitle?: string
    verifiedDescription?: string
    resendText?: string
  }
}

export const SignUpVerificationAlerts = ({
  type,
  isVerified,
  username,
  texts
}: VerificationAlertProps) => {
  const handleResend = useSubmitResendOnBoardingVerificationCode({
    username: username ?? '',
    deliveryMedium: type
  })

  const {
    isError: isConfirmError,
    error: confirmError,
    isPending: isConfirmPending
  } = useSubmitConfirmUserEmailOrPhone(isVerified, type)

  const defaultTexts = {
    EMAIL: {
      title: 'Confirm your email',
      description: "Please click on the link in the message we've sent to your email.",
      pendingTitle: 'Verifying your email...',
      pendingDescription: 'Please wait while we verify your email address.',
      errorTitle: 'Email verification failed',
      errorDescription: 'Something went wrong during email verification. Please try again.',
      verifiedTitle: 'Email confirmed',
      resendText: "Didn't receive an email?"
    },
    PHONE: {
      title: 'Confirm your phone number',
      description: "Please click on the link in the message we've sent to your phone.",
      pendingTitle: 'Verifying your phone number...',
      pendingDescription: 'Please wait while we verify your phone number.',
      errorTitle: 'Phone verification failed',
      errorDescription: 'Something went wrong during phone verification. Please try again.',
      verifiedTitle: 'Phone number confirmed',
      verifiedDescription: 'Thank you for confirming your phone number.',
      resendText: "Didn't receive a message?"
    }
  }

  const currentTexts = {
    ...defaultTexts[type],
    ...texts
  }

  if (isConfirmPending) {
    return (
      <Alert>
        <AlertTitle className="text-sm text-gray-900 font-semibold">
          {currentTexts.pendingTitle}
        </AlertTitle>
        <AlertDescription className="text-xs text-gray-900">
          {currentTexts.pendingDescription}
        </AlertDescription>
      </Alert>
    )
  }

  if (isConfirmError) {
    return (
      <Alert variant="destructive">
        <AlertTitle className="text-sm text-gray-900 font-semibold">
          {currentTexts.errorTitle}
        </AlertTitle>
        <AlertDescription className="text-xs text-gray-900">
          {confirmError?.message || currentTexts.errorDescription}
          {handleResend && (
            <div className="mt-2">
              <Button variant="link" className="p-0" onClick={handleResend}>
                Resend the link
              </Button>
            </div>
          )}
        </AlertDescription>
      </Alert>
    )
  }

  if (isVerified) {
    return (
      <Alert variant="success" className="bg-white border-gray-200">
        <div className="flex items-center gap-3">
          <div className="bg-[#D75D5D] w-5 h-5 rounded flex items-center justify-center">
            <Check className="h-4 w-4 text-white" />
          </div>
          <AlertTitle className="text-sm text-gray-900 font-semibold">
            {currentTexts.verifiedTitle}
          </AlertTitle>
        </div>
        <AlertDescription className="text-xs text-gray-900 ml-8">
          {currentTexts.verifiedDescription}
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Alert variant="destructive">
      <AlertTitle className="text-sm text-gray-900 font-semibold">{currentTexts.title}</AlertTitle>
      <AlertDescription className="text-xs text-gray-900">
        {currentTexts.description}
        {handleResend && (
          <div className="mt-2">
            {currentTexts.resendText}{' '}
            <Button variant="link" className="p-0" onClick={handleResend}>
              Resend the link
            </Button>
          </div>
        )}
      </AlertDescription>
    </Alert>
  )
}
