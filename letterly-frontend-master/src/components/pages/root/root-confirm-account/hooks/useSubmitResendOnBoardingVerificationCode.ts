import { useToasts } from '../../../../../context/toast-provider'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { ResendConfirmationCodeDto } from '../../../../../services/LetterlyApi'
import { useResendOnboardingEmailConfirmationCode } from '../../../../../services/mutation/useResendOnboardingEmailConfirmationCode'
import { useResendOnboardingPhoneConfirmationCode } from '../../../../../services/mutation/useResendOnboardingPhoneConfirmationCode'
import { catchAxiosError } from '../../../../../utils/catch-axios-error'

export const useSubmitResendOnBoardingVerificationCode = (
  params: ResendConfirmationCodeDto & { deliveryMedium: 'PHONE' | 'EMAIL' }
) => {
  const { deliveryMedium, username } = params

  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const resendEmailConfirmationCodeMutation = useResendOnboardingEmailConfirmationCode()
  const resendPhoneConfirmationCodeMutation = useResendOnboardingPhoneConfirmationCode()

  const handleSubmit = async () => {
    try {
      if (deliveryMedium === 'EMAIL') {
        await resendEmailConfirmationCodeMutation.mutateAsync(
          [
            organization,
            {
              username
            }
          ],
          {
            onSuccess: () => {
              addSuccessToast('Email confirmation link has been resent')
            },
            onError: () => {
              addErrorToast('Error occurred while resending confirmation link. Please try again.')
            }
          }
        )
      }
      if (deliveryMedium === 'PHONE') {
        await resendPhoneConfirmationCodeMutation.mutateAsync(
          [
            organization,
            {
              username
            }
          ],
          {
            onSuccess: () => {
              addSuccessToast('Phone confirmation link has been resent')
            },
            onError: () => {
              addErrorToast('Error occurred while resending confirmation link. Please try again.')
            }
          }
        )
      }
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return handleSubmit
}
