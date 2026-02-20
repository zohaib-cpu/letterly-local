import { useToasts } from '../../../../../context/toast-provider'
import { useOrganization } from '../../../../../hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { ResetPasswordFormData } from '../types'
import { useConfirmResetPassword } from '../../../../../services/mutation/useConfirmResetPassword'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { URL_PARAMS } from '@/data/url-params'

export const useSubmitResetPassword = () => {
  const { organization } = useOrganization()
  const confirmResetPassword = useConfirmResetPassword()
  const { addSuccessToast, addErrorToast } = useToasts()
  const searchParams = useSearchParams()
  const confirmationCode = searchParams.get(URL_PARAMS.CONFIRMATION_CODE)
  const username = searchParams.get(URL_PARAMS.USER)
  const [isResetSuccess, setIsResetSuccess] = useState(false)

  const handleSubmit: SubmitHandler<ResetPasswordFormData> = async (formData) => {
    const { new_password } = formData
    try {
      if (!new_password) {
        throw new Error('Password has not been provided')
      }

      if (!username) {
        throw new Error('Password has not been provided')
      }

      if (!confirmationCode) {
        throw new Error('Password has not been provided')
      }

      await confirmResetPassword.mutateAsync(
        [
          organization,
          {
            username: username,
            password: new_password,
            code: confirmationCode
          }
        ],
        {
          onSuccess: () => {
            addSuccessToast('Password has been reset successfully.')
            setIsResetSuccess(true)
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

  return { handleSubmit, isResetSuccess }
}
