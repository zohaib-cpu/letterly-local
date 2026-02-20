import { useToasts } from '../../../../../context/toast-provider'
import { SubmitHandler } from 'react-hook-form'
import { NewPasswordFormData } from '../types'
import { signIn } from 'next-auth/react'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { useState } from 'react'
import { useOrganization } from '@/hooks/useOrganization'

export const useSubmitNewPassword = (userEmail: string) => {
  const { organization } = useOrganization()
  const [isPasswordChangeSuccess, setIsPasswordChangeSuccess] = useState(false)
  const { addErrorToast } = useToasts()

  const handleSubmit: SubmitHandler<NewPasswordFormData> = async (formData) => {
    try {
      const response = await signIn('new-password', {
        email: userEmail,
        temporaryPassword: formData.temporary_password,
        newPassword: formData.new_password,
        organization: organization,
        redirect: false
      })

      if (response?.ok) {
        setIsPasswordChangeSuccess(true)
      }

      if (!response?.ok) {
        addErrorToast(response?.error)
        setIsPasswordChangeSuccess(false)
      }
    } catch (error) {
      console.log(`Error: ${catchAxiosError(error)}`)
    }
  }

  return { handleSubmit, isSuccess: isPasswordChangeSuccess }
}
