import { useToasts } from '../../../../../../../../context/toast-provider'
import { catchAxiosError } from '../../../../../../../../utils/catch-axios-error'
import { VerificationBoxProps } from '../partials/verification-banner'
import { useResendEmailConfirmationCode } from '@/services/mutation/useResendEmailConfirmationCode'
import { useResendPhoneConfirmationCode } from '@/services/mutation/useResendPhoneConfirmationCode'

export const useSubmitResendVerificationCode = (type: VerificationBoxProps['type']) => {
  const resendEmailConfirmationCode = useResendEmailConfirmationCode()
  const resendPhoneConfirmationCode = useResendPhoneConfirmationCode()
  const { addErrorToast, addSuccessToast } = useToasts()
  const isPending = resendEmailConfirmationCode.isPending || resendPhoneConfirmationCode.isPending

  const handleSubmit = async () => {
    try {
      if (type === 'PHONE') {
        await resendPhoneConfirmationCode.mutateAsync([], {
          onSuccess: () => {
            addSuccessToast('Phone verification link has been sent.')
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }

      if (type === 'EMAIL') {
        await resendEmailConfirmationCode.mutateAsync([], {
          onSuccess: () => {
            addSuccessToast('Email verification link has been sent.')
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        })
      }
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return {
    handleSubmit,
    isPending
  }
}
