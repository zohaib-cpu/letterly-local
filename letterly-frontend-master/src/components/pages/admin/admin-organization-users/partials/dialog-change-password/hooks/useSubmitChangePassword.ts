import { useOrganization } from '@/hooks/useOrganization'
import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { ChangePasswordData } from '../types'
import { AdminUserDto } from '@/services/LetterlyApi'
import { useUpdateAdminUserPassword } from '@/services/mutation/useUpdateAdminUserPassword'

export const useSubmitChangePassword = () => {
  const { organization } = useOrganization()
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AdminUserDto>()
  const updateAdminUserPassword = useUpdateAdminUserPassword()

  const handleSubmit: SubmitHandler<ChangePasswordData> = async (formData) => {
    const { confirm_password } = formData
    const userId = dialogData.id

    if (!confirm_password) {
      throw new Error('Confirm password is missing!')
    }

    await updateAdminUserPassword.mutateAsync(
      [
        Number(userId),
        organization,
        {
          password: confirm_password
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.ADMIN_ORGANIZATION_USERS] })
          addSuccessToast(`Password has been successfully updated`)
          handleClose()
        },
        onError: (error) => {
          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
