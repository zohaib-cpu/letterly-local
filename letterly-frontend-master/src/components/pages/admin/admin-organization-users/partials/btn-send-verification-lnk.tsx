import { useSubmitResendOnBoardingVerificationCode } from '@/components/pages/root/root-confirm-account/hooks/useSubmitResendOnBoardingVerificationCode'
import { Button } from '@/components/ui/button'
import React from 'react'

export const BtnSendVerificationLnk: React.FC<{
  username: string
  deliveryMedium: 'PHONE' | 'EMAIL'
}> = (props) => {
  const { deliveryMedium, username } = props

  const handleSubmit = useSubmitResendOnBoardingVerificationCode({
    username: username ?? '',
    deliveryMedium
  })

  return (
    <Button onClick={handleSubmit} className="w-fit p-0 h-fit" variant="link">
      Send verification link
    </Button>
  )
}
