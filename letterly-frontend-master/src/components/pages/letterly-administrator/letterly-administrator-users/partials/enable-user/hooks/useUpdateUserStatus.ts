import { useToasts } from '@/context/toast-provider'
import { catchAxiosError } from '@/utils/catch-axios-error'
import { queryClient } from '@/lib/query-client'
import { QUERY_KEY } from '@/data/tanstack-key'
import { useSetEnabledLetterlyAdministratorUser } from '@/services/mutation/letterly-administrator/useSetEnabledLetterlyAdministratorUser'

export const useUpdateUserStatus = (
  isActive: boolean,
  userId: string | number,
  userName: string
) => {
  const updateUserStatus = useSetEnabledLetterlyAdministratorUser()
  const { addErrorToast, addSuccessToast } = useToasts()

  const handleSubmit = async () => {
    await updateUserStatus.mutateAsync(
      [
        Number(userId),
        {
          enabled: !isActive
        }
      ],
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEY.LETTERLY_ADMINISTRATOR_USERS] })
          addSuccessToast(
            `User ${userName} status has been changed to ${isActive ? 'inactive' : 'active'}`
          )
        },
        onError: (error) => {
          console.log(error)

          addErrorToast(catchAxiosError(error))
        }
      }
    )
  }

  return handleSubmit
}
