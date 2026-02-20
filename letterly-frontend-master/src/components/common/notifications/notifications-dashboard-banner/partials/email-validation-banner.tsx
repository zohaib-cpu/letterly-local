import { Mail } from 'lucide-react'
import React from 'react'
import { useSubmitResendOnBoardingVerificationCode } from '../../../../pages/root/root-confirm-account/hooks/useSubmitResendOnBoardingVerificationCode'
import { Button } from '../../../../ui/button'
import { ActionRequiredBanner } from './action-required-banner'

export const EmailValidationBanner: React.FC<{ email?: string }> = (props) => {
  const { email } = props

  const handleResend = useSubmitResendOnBoardingVerificationCode({
    username: email ?? '',
    deliveryMedium: 'EMAIL'
  })

  return (
    <ActionRequiredBanner
      icon={Mail}
      title="Email validation"
      content={
        <>
          <div>
            Please click on the link that has been sent to your email <b>{email}</b> to validate
            your email. Note, this continues to get displayed until the email is validated.
          </div>
          <Button
            variant="link"
            className="text-md p-0 text-secondary-100 hover:text-white"
            onClick={handleResend}
          >
            Click here to resend the link
          </Button>
        </>
      }
    />
  )
}
