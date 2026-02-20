import { SubmitHandler } from 'react-hook-form'
import { useToasts } from '@/context/toast-provider'
import { useDialogContext } from '@/components/common/form/dialog-form/dialog-provider'
import { queryClient } from '@/lib/query-client'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { QUERY_KEY } from '@/data/tanstack-key'
import { UserFormData } from '../types'
import { AdminUserDto } from '@/services/LetterlyApi'
import { useResetAccessCodeLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useResetAccessCodeLetterlyAdministratorUser'

export const useSubmitChangeAccessCode = () => {
  const { addErrorToast, addSuccessToast } = useToasts()
  const { handleClose, dialogData } = useDialogContext<AdminUserDto>()
  const changeAccessCode = useResetAccessCodeLetterlyAdministratorUser()

  const handleSubmit: SubmitHandler<UserFormData> = async (formData) => {
    const { access_code } = formData
    const userId = dialogData.id

    await changeAccessCode.mutateAsync(
      [
        Number(userId),
        {
          accessCode: access_code
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          addSuccessToast(`Access code has been successfully updated to`)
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
