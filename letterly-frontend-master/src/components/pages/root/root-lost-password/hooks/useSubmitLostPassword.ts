import { useToasts } from '../../../../../context/toast-provider'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { LostPasswordFormData } from '../types'
import { useResetPassword } from '../../../../../services/mutation/useResetPassword'
import { catchAxiosError } from '@/utils/catch-axios-error'

export const useSubmitLostPassword = () => {
  const { organization } = useOrganization()
  const resetPassword = useResetPassword()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit: SubmitHandler<LostPasswordFormData> = async (formData) => {
    const { email } = formData
    try {
      await resetPassword.mutateAsync(
        [
          organization,
          {
            username: email
          }
        ],
        {
          onSuccess: () => {
            addSuccessToast('Password reset link has been sent to your email.')
          },
          onError: (error) => {
            addErrorToast(catchAxiosError(error))
          }
        }
      )
    } catch (error) {
      console.error(error)
    }
  }

  return { handleSubmit, isResetSuccess: resetPassword.isSuccess }
}
