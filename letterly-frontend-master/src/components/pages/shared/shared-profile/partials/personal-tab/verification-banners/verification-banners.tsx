import { useUserProfile } from '../../../../../../../services/query/useUserProfile'
import { ViewError } from '../../../../../../common/view-error/view-error'
import { ViewLoadingVerificationBox } from '../../../../../../common/view-loading/view-loading-verification-box'
import { VerificationBanner } from './partials/verification-banner'

export const VerificationBanners = () => {
  const { data, isPending, isError, error } = useUserProfile([])

  if (isPending) {
    return <ViewLoadingVerificationBox />
  }

  if (isError) {
    return <ViewError error={error} />
  }

  if (!data.rawData.emailPendingVerification && !data.rawData.phonePendingVerification) {
    return
  }

  return (
    <>
      {data.rawData.emailPendingVerification && (
        <VerificationBanner
          title="We've just sent you an email!"
          description="Please click on the link in the email to confirm your email change."
          type="EMAIL"
        />
      )}
      {data.rawData.phonePendingVerification && (
        <VerificationBanner
          title="We've just sent you a message!"
          description="Please click on the link in the message we’ve sent to your phone to confirm your phone number change."
          type="PHONE"
        />
      )}
    </>
  )
}
