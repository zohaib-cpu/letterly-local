import { Phone } from 'lucide-react'
import React from 'react'
import { useSubmitResendOnBoardingVerificationCode } from '../../../../pages/root/root-confirm-account/hooks/useSubmitResendOnBoardingVerificationCode'
import { Button } from '../../../../ui/button'
import { ActionRequiredBanner } from './action-required-banner'

export const PhoneValidationBanner: React.FC<{ phone?: string; username?: string }> = (props) => {
  const { phone, username } = props

  const handleResend = useSubmitResendOnBoardingVerificationCode({
    username: username ?? '',
    deliveryMedium: 'PHONE'
  })

  return (
    <ActionRequiredBanner
      icon={Phone}
      title="Phone validation"
      content={
        <>
          <div>
            Please click on the link that has been sent to your email <b>{phone}</b> to validate
            your email. Note, this continues to get displayed until the phone is validated.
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
