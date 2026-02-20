import { useUpdateUserPassword } from '@/services/mutation/useUpdateUserPassword'
import { SubmitHandler } from 'react-hook-form'
import { PasswordExpiredFormData } from '@/components/common/dialogs/dialog-password-expired/types'

export const useSubmitChangePassword = () => {
  const updateUserPassword = useUpdateUserPassword()

  const handleSubmit: SubmitHandler<PasswordExpiredFormData> = async (formData) => {
    if (!formData.new_password) {
      throw new Error('Missing new password')
    }

    await updateUserPassword.mutateAsync(
      [
        {
          newPassword: formData.new_password,
          oldPassword: formData.old_password
        }
      ],
      {
        onSuccess: () => {
          window.location.reload()
        }
      }
    )
  }

  return handleSubmit
}
